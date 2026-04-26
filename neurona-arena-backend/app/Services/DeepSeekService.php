<?php
// app/Services/DeepSeekService.php

namespace App\Services;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class DeepSeekService
{
    private string $apiKey;
    private string $apiUrl;
    private string $model;
    private int    $maxTokens;
    private float  $temperature;
    private int    $timeout;

    public function __construct()
    {
        $this->apiKey      = config('deepseek.api_key', '');
        $this->apiUrl      = config('deepseek.api_url',
                              'https://api.deepseek.com/chat/completions');
        $this->model       = config('deepseek.model', 'deepseek-chat');
        $this->maxTokens   = (int) config('deepseek.max_tokens', 4096);
        $this->temperature = (float) config('deepseek.temperature', 0.7);
        $this->timeout     = (int) config('deepseek.timeout', 180);
    }

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET - ROUND PAR ROUND
    // =========================================================
    public function generateFullQuiz(
        int     $userId,
        string  $gameMode,
        ?int    $categoryId = null,
        ?int    $subcategoryId = null,
        string  $language = 'fr',
        string  $difficulty = 'mixed',
        ?string $customTopic = null
    ): array {
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        // Déterminer le thème
        $categoryName    = 'Culture Générale';
        $subcategoryName = null;

        if ($categoryId) {
            $category = Category::find($categoryId);
            if ($category) $categoryName = $category->name;
        }
        if ($subcategoryId) {
            $subcategory = Category::find($subcategoryId);
            if ($subcategory) $subcategoryName = $subcategory->name;
        }

        $topic = $customTopic ?? ($subcategoryName
            ? "{$categoryName} / {$subcategoryName}"
            : $categoryName);

        // Questions par round
        $questionsConfig = config(
            "deepseek.questions_per_round.{$gameMode}",
            config('deepseek.questions_per_round.all')
        );

        $totalQuestions = array_sum($questionsConfig);

        Log::info('DeepSeek: Début génération quiz', [
            'topic' => $topic,
            'total' => $totalQuestions,
            'mode'  => $gameMode,
        ]);

        // =====================================================
        // ✅ CRÉER LE QUIZ D'ABORD (vide)
        // =====================================================
        DB::beginTransaction();
        try {
            $quiz = Quiz::create([
                'title'           => "Quiz {$topic}",
                'description'     => "Généré automatiquement sur : {$topic}",
                'user_id'         => $userId,
                'category_id'     => $categoryId,
                'subcategory_id'  => $subcategoryId,
                'language'        => $language,
                'source'          => 'deepseek',
                'status'          => 'draft',
                'difficulty'      => $difficulty,
                'game_mode'       => $gameMode,
                'is_public'       => false,
                'deepseek_prompt' => "Topic: {$topic}, Mode: {$gameMode}",
            ]);

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            throw new \Exception('Erreur création quiz : ' . $e->getMessage());
        }

        // =====================================================
        // ✅ GÉNÉRER ROUND PAR ROUND (requêtes courtes)
        // =====================================================
        $totalGenerated = 0;
        $errors = [];

        foreach ($questionsConfig as $round => $count) {
            $roundName = config(
                "deepseek.round_names.{$round}",
                "Round {$round}"
            );
            $roundDiff = config(
                "deepseek.round_difficulty.{$round}",
                'moyen'
            );

            Log::info("DeepSeek: Génération Round {$round}", [
                'name'  => $roundName,
                'count' => $count,
            ]);

            try {
                $prompt = $this->buildRoundPrompt(
                    $topic,
                    $round,
                    $roundName,
                    $count,
                    $roundDiff,
                    $language
                );

                $rawResponse   = $this->callApi($prompt);
                $questionsData = $this->parseResponse($rawResponse);

                // Sauvegarder les questions du round
                $saved = $this->saveRoundQuestions(
                    $quiz,
                    $round,
                    $questionsData,
                    $count
                );

                $totalGenerated += $saved;

                Log::info("DeepSeek: Round {$round} OK", [
                    'saved' => $saved,
                ]);

            } catch (\Exception $e) {
                $errors[] = "Round {$round}: " . $e->getMessage();
                Log::error("DeepSeek: Erreur Round {$round}", [
                    'error' => $e->getMessage(),
                ]);
                // Continuer avec les autres rounds
                continue;
            }
        }

        // Vérifier qu'on a assez de questions
        if ($totalGenerated === 0) {
            $quiz->delete();
            throw new \Exception(
                "Aucune question générée. Erreurs : "
                . implode(' | ', $errors)
            );
        }

        $quiz->refresh();
        $quiz->load([
            'category:id,name,icon,color',
            'subcategory:id,name',
            'questions.answers',
        ]);

        Log::info('DeepSeek: Quiz complet', [
            'quiz_id'   => $quiz->quiz_id,
            'generated' => $totalGenerated,
            'expected'  => $totalQuestions,
            'errors'    => count($errors),
        ]);

        return [
            'quiz'            => $quiz,
            'quiz_id'         => $quiz->quiz_id,
            'total_questions' => $totalGenerated,
            'rounds'          => $questionsConfig,
            'errors'          => $errors,
        ];
    }

    // =========================================================
    // GÉNÉRER UN SEUL ROUND (pour regénération)
    // =========================================================
    public function generateSingleRound(
        Quiz   $quiz,
        int    $roundNumber,
        int    $count,
        string $difficulty = 'mixed'
    ): array {
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        $topic = $quiz->subcategory
            ? $quiz->category->name . ' / ' . $quiz->subcategory->name
            : ($quiz->category->name ?? 'Culture Générale');

        $roundName = config(
            "deepseek.round_names.{$roundNumber}",
            "Round {$roundNumber}"
        );
        $roundDiff = config(
            "deepseek.round_difficulty.{$roundNumber}",
            'moyen'
        );

        $prompt = $this->buildRoundPrompt(
            $topic,
            $roundNumber,
            $roundName,
            $count,
            $roundDiff,
            $quiz->language
        );

        $rawResponse   = $this->callApi($prompt);
        $questionsData = $this->parseResponse($rawResponse);

        // Sauvegarder
        $currentMax = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $roundNumber)
                              ->max('question_order') ?? 0;

        $savedQuestions = [];

        DB::beginTransaction();
        try {
            foreach ($questionsData as $index => $qData) {
                if ($index >= $count) break;

                $currentMax++;
                $timer = match ($roundNumber) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $roundNumber,
                    'question_order' => $currentMax,
                    'question_text'  => trim($qData['text'] ?? ''),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswers($question, $qData['answers'] ?? []);
                $savedQuestions[] = $question->fresh('answers');
            }

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }

        return [
            'round'     => $roundNumber,
            'count'     => count($savedQuestions),
            'questions' => $savedQuestions,
        ];
    }

    // =========================================================
    // PROMPT POUR UN SEUL ROUND (plus court = plus fiable)
    // =========================================================
    private function buildRoundPrompt(
        string $topic,
        int    $roundNumber,
        string $roundName,
        int    $count,
        string $difficulty,
        string $language
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        return <<<PROMPT
Génère exactement {$count} questions QCM en {$langName} sur le thème "{$topic}".
Ce sont les questions du Round {$roundNumber} "{$roundName}", niveau {$difficulty}.

Règles :
- Chaque question a exactement 4 réponses (A, B, C, D)
- Exactement 1 seule bonne réponse par question
- Questions variées et vérifiables
- Propositions fausses plausibles

Réponds UNIQUEMENT avec ce JSON (rien d'autre avant ou après) :

{"questions":[{"round":{$roundNumber},"text":"Question ?","difficulty":"medium","answers":[{"letter":"A","text":"Réponse A","is_correct":false},{"letter":"B","text":"Réponse B","is_correct":true},{"letter":"C","text":"Réponse C","is_correct":false},{"letter":"D","text":"Réponse D","is_correct":false}],"explanation":"Explication."}]}
PROMPT;
    }

    // =========================================================
    // APPEL API DEEPSEEK
    // =========================================================
    private function callApi(string $prompt): string
    {
        Log::info('DeepSeek API Call', [
            'url'     => $this->apiUrl,
            'model'   => $this->model,
            'timeout' => $this->timeout,
        ]);

        // =====================================================
        // ESSAI 1 : Http facade
        // =====================================================
        try {
            $response = Http::timeout($this->timeout)
                ->connectTimeout(30)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                    'Accept'        => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'       => $this->model,
                    'messages'    => [
                        [
                            'role'    => 'system',
                            'content' => 'Tu es un générateur de quiz. '
                                       . 'Réponds UNIQUEMENT en JSON valide.',
                        ],
                        [
                            'role'    => 'user',
                            'content' => $prompt,
                        ],
                    ],
                    'max_tokens'  => $this->maxTokens,
                    'temperature' => $this->temperature,
                    'stream'      => false,
                ]);

            if ($response->successful()) {
                $data = $response->json();

                if (isset($data['choices'][0]['message']['content'])) {
                    $content = $data['choices'][0]['message']['content'];
                    Log::info('DeepSeek: OK via Http', [
                        'length' => strlen($content),
                    ]);
                    return $content;
                }

                throw new \Exception('Format réponse invalide');
            }

            throw new \Exception(
                'HTTP ' . $response->status() . ': ' . $response->body()
            );

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::warning('DeepSeek Http failed, trying cURL', [
                'error' => $e->getMessage(),
            ]);
        } catch (\Exception $e) {
            // Si c'est une erreur API (pas connexion), propager
            if (!str_contains($e->getMessage(), 'cURL')
                && !str_contains($e->getMessage(), 'Connection')) {
                throw $e;
            }
            Log::warning('DeepSeek Http error, trying cURL', [
                'error' => $e->getMessage(),
            ]);
        }

        // =====================================================
        // ESSAI 2 : cURL direct
        // =====================================================
        return $this->callApiCurl($prompt);
    }

    // =========================================================
    // APPEL cURL DIRECT
    // =========================================================
    private function callApiCurl(string $prompt): string
    {
        Log::info('DeepSeek: cURL fallback');

        $payload = json_encode([
            'model'       => $this->model,
            'messages'    => [
                [
                    'role'    => 'system',
                    'content' => 'Tu es un générateur de quiz. '
                               . 'Réponds UNIQUEMENT en JSON valide.',
                ],
                [
                    'role'    => 'user',
                    'content' => $prompt,
                ],
            ],
            'max_tokens'  => $this->maxTokens,
            'temperature' => $this->temperature,
            'stream'      => false,
        ]);

        $ch = curl_init();
        curl_setopt_array($ch, [
            CURLOPT_URL            => $this->apiUrl,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_TIMEOUT        => $this->timeout,
            CURLOPT_CONNECTTIMEOUT => 30,
            CURLOPT_HTTPHEADER     => [
                'Authorization: Bearer ' . $this->apiKey,
                'Content-Type: application/json',
                'Accept: application/json',
            ],
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_SSL_VERIFYHOST => 0,
        ]);

        $body     = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error    = curl_error($ch);
        $errno    = curl_errno($ch);
        curl_close($ch);

        if ($errno !== 0) {
            throw new \Exception("cURL Error ({$errno}): {$error}");
        }

        if ($httpCode !== 200) {
            throw new \Exception(
                "API Error (HTTP {$httpCode}): " . substr($body, 0, 300)
            );
        }

        $data = json_decode($body, true);

        if (!isset($data['choices'][0]['message']['content'])) {
            throw new \Exception(
                'Format invalide: ' . substr($body, 0, 300)
            );
        }

        $content = $data['choices'][0]['message']['content'];
        Log::info('DeepSeek: OK via cURL', ['length' => strlen($content)]);

        return $content;
    }

    // =========================================================
    // PARSER LA RÉPONSE JSON
    // =========================================================
    private function parseResponse(string $rawContent): array
    {
        $content = trim($rawContent);

        // Supprimer markdown ```json ... ```
        $content = preg_replace('/^```json\s*/i', '', $content);
        $content = preg_replace('/^```\s*/i', '', $content);
        $content = preg_replace('/\s*```$/i', '', $content);
        $content = trim($content);

        // Essai 1 : parser directement
        $decoded = json_decode($content, true);

        if (json_last_error() === JSON_ERROR_NONE) {
            if (isset($decoded['questions'])) {
                return $decoded['questions'];
            }
        }

        // Essai 2 : extraire le JSON du texte
        if (preg_match('/\{\s*"questions"\s*:\s*\[.*\]\s*\}/s', $content, $matches)) {
            $decoded = json_decode($matches[0], true);
            if (json_last_error() === JSON_ERROR_NONE && isset($decoded['questions'])) {
                return $decoded['questions'];
            }
        }

        // Essai 3 : trouver n'importe quel JSON valide
        if (preg_match('/\{[\s\S]+\}/', $content, $matches)) {
            $decoded = json_decode($matches[0], true);
            if (json_last_error() === JSON_ERROR_NONE && isset($decoded['questions'])) {
                return $decoded['questions'];
            }
        }

        // Essai 4 : le JSON est peut-être tronqué → tenter de réparer
        $repaired = $this->repairTruncatedJson($content);
        if ($repaired) {
            $decoded = json_decode($repaired, true);
            if (json_last_error() === JSON_ERROR_NONE && isset($decoded['questions'])) {
                Log::warning('DeepSeek: JSON réparé (tronqué)');
                return $decoded['questions'];
            }
        }

        Log::error('DeepSeek Parse Error', [
            'error'   => json_last_error_msg(),
            'content' => substr($content, 0, 500),
        ]);

        throw new \Exception(
            'Impossible de parser la réponse DeepSeek. Réessayez.'
        );
    }

    // =========================================================
    // RÉPARER UN JSON TRONQUÉ
    // =========================================================
    private function repairTruncatedJson(string $json): ?string
    {
        // Trouver le dernier objet question complet
        // Chercher le dernier "}" qui ferme un objet question valide
        $lastCompletePos = 0;
        $depth = 0;
        $inString = false;
        $escape = false;

        for ($i = 0; $i < strlen($json); $i++) {
            $char = $json[$i];

            if ($escape) {
                $escape = false;
                continue;
            }

            if ($char === '\\') {
                $escape = true;
                continue;
            }

            if ($char === '"') {
                $inString = !$inString;
                continue;
            }

            if ($inString) continue;

            if ($char === '{') $depth++;
            if ($char === '}') {
                $depth--;
                if ($depth === 1) {
                    // On vient de fermer un objet question
                    $lastCompletePos = $i;
                }
            }
        }

        if ($lastCompletePos > 0) {
            // Couper après le dernier objet complet et fermer
            $repaired = substr($json, 0, $lastCompletePos + 1);
            $repaired .= ']}';
            return $repaired;
        }

        return null;
    }

    // =========================================================
    // SAUVEGARDER LES QUESTIONS D'UN ROUND
    // =========================================================
    private function saveRoundQuestions(
        Quiz  $quiz,
        int   $round,
        array $questionsData,
        int   $maxCount
    ): int {
        $saved      = 0;
        $orderStart = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $round)
                              ->max('question_order') ?? 0;

        $timer = match ($round) {
            1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
        };

        DB::beginTransaction();
        try {
            foreach ($questionsData as $index => $qData) {
                if ($index >= $maxCount) break;
                if (empty($qData['text'])) continue;

                $orderStart++;

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $round,
                    'question_order' => $orderStart,
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswers($question, $qData['answers'] ?? []);
                $saved++;
            }

            DB::commit();
            return $saved;

        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    // =========================================================
    // CRÉER LES 4 RÉPONSES
    // =========================================================
    private function createAnswers(Question $question, array $answersData): void
    {
        $letters    = ['A', 'B', 'C', 'D'];
        $hasCorrect = false;

        // Compléter si moins de 4 réponses
        while (count($answersData) < 4) {
            $idx = count($answersData);
            $answersData[] = [
                'letter'     => $letters[$idx] ?? 'D',
                'text'       => 'Réponse ' . ($letters[$idx] ?? 'D'),
                'is_correct' => false,
            ];
        }

        foreach ($answersData as $index => $aData) {
            if ($index >= 4) break;

            $letter    = strtoupper(trim($aData['letter'] ?? $letters[$index] ?? 'A'));
            $isCorrect = (bool) ($aData['is_correct'] ?? false);

            if (!in_array($letter, $letters)) {
                $letter = $letters[$index] ?? 'A';
            }

            if ($isCorrect) $hasCorrect = true;

            Answer::create([
                'question_id' => $question->id,
                'letter'      => $letter,
                'answer_text' => trim($aData['text'] ?? "Réponse {$letter}"),
                'is_correct'  => $isCorrect,
            ]);
        }

        // Auto-correction
        if (!$hasCorrect) {
            Answer::where('question_id', $question->id)
                  ->where('letter', 'A')
                  ->update(['is_correct' => true]);
        }

        $correctCount = Answer::where('question_id', $question->id)
                              ->where('is_correct', true)
                              ->count();

        if ($correctCount > 1) {
            $first = Answer::where('question_id', $question->id)
                           ->where('is_correct', true)
                           ->orderBy('letter')
                           ->first();

            Answer::where('question_id', $question->id)
                  ->where('is_correct', true)
                  ->where('id', '!=', $first->id)
                  ->update(['is_correct' => false]);
        }
    }

    // =========================================================
    // NORMALISER LA DIFFICULTÉ
    // =========================================================
    private function normalizeDifficulty(string $difficulty): string
    {
        $d = strtolower(trim($difficulty));
        return match (true) {
            in_array($d, ['easy', 'facile'])      => 'easy',
            in_array($d, ['hard', 'difficile'])    => 'hard',
            default                                => 'medium',
        };
    }

    // =========================================================
    // TESTER LA CONNEXION
    // =========================================================
    public function testConnection(): array
    {
        if (empty($this->apiKey)) {
            return [
                'success' => false,
                'message' => 'DEEPSEEK_API_KEY manquante dans .env',
            ];
        }

        try {
            $response = Http::timeout(30)
                ->connectTimeout(15)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'      => $this->model,
                    'messages'   => [
                        ['role' => 'user', 'content' => 'Dis OK'],
                    ],
                    'max_tokens' => 5,
                ]);

            return [
                'success' => $response->successful(),
                'message' => $response->successful()
                    ? 'Connexion DeepSeek OK ✅'
                    : 'HTTP ' . $response->status(),
            ];
        } catch (\Exception $e) {
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }
}