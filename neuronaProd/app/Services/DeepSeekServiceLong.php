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
        $this->model       = config('deepseek.model', 'deepseek-v4-flash');
        $this->maxTokens   = (int) config('deepseek.max_tokens', 8192);
        $this->temperature = (float) config('deepseek.temperature', 0.7);
        $this->timeout     = (int) config('deepseek.timeout', 180);
    }

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET (4 ROUNDS)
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
        // Vérifier la clé API
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        // Déterminer le thème
        $categoryName    = 'Culture Générale';
        $subcategoryName = null;

        if ($categoryId) {
            $category = Category::find($categoryId);
            if ($category) {
                $categoryName = $category->name;
            }
        }

        if ($subcategoryId) {
            $subcategory = Category::find($subcategoryId);
            if ($subcategory) {
                $subcategoryName = $subcategory->name;
            }
        }

        $topic = $customTopic ?? ($subcategoryName
            ? "{$categoryName} / {$subcategoryName}"
            : $categoryName);

        // Nombre de questions par round
        $questionsConfig = config(
            "deepseek.questions_per_round.{$gameMode}",
            config('deepseek.questions_per_round.all')
        );

        $totalQuestions = array_sum($questionsConfig);

        // Construire le prompt
        $prompt = $this->buildPrompt(
            $topic,
            $questionsConfig,
            $language,
            $difficulty
        );

        Log::info('DeepSeek: Envoi du prompt', [
            'topic'  => $topic,
            'total'  => $totalQuestions,
            'mode'   => $gameMode,
        ]);

        // Appeler l'API
        $rawResponse = $this->callApi($prompt);

        Log::info('DeepSeek: Réponse reçue', [
            'length' => strlen($rawResponse),
        ]);

        // Parser la réponse
        $questionsData = $this->parseResponse($rawResponse);

        Log::info('DeepSeek: Questions parsées', [
            'count' => count($questionsData),
        ]);

        // Valider
        $this->validateParsedData($questionsData, $totalQuestions);

        // Créer le quiz en DB
        $quiz = $this->createQuizFromData(
            $userId,
            $topic,
            $gameMode,
            $categoryId,
            $subcategoryId,
            $language,
            $difficulty,
            $questionsData,
            $questionsConfig,
            $prompt
        );

        return [
            'quiz'            => $quiz,
            'quiz_id'         => $quiz->quiz_id,
            'total_questions' => $totalQuestions,
            'rounds'          => $questionsConfig,
        ];
    }

    // =========================================================
    // GÉNÉRER UN SEUL ROUND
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

        $roundName       = config(
            "deepseek.round_names.{$roundNumber}",
            "Round {$roundNumber}"
        );
        $roundDifficulty = config(
            "deepseek.round_difficulty.{$roundNumber}",
            'moyen'
        );

        $prompt = $this->buildSingleRoundPrompt(
            $topic,
            $roundNumber,
            $roundName,
            $count,
            $roundDifficulty,
            $quiz->language
        );

        $rawResponse   = $this->callApi($prompt);
        $questionsData = $this->parseResponse($rawResponse);

        $savedQuestions = $this->saveQuestionsToQuiz(
            $quiz,
            $roundNumber,
            $questionsData
        );

        return [
            'round'     => $roundNumber,
            'count'     => count($savedQuestions),
            'questions' => $savedQuestions,
        ];
    }

    // =========================================================
    // APPELER L'API DEEPSEEK - VERSION CORRIGÉE
    // =========================================================
    private function callApi(string $prompt): string
    {
        Log::info('DeepSeek API Call', [
            'url'     => $this->apiUrl,
            'model'   => $this->model,
            'key'     => substr($this->apiKey, 0, 10) . '...',
            'timeout' => $this->timeout,
        ]);

        try {
            // =============================================
            // MÉTHODE 1 : Http facade avec SSL désactivé
            // =============================================
            $pendingRequest = Http::timeout($this->timeout)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                    'Accept'        => 'application/json',
                ]);

            $payload = [
                'model'       => $this->model,
                'messages'    => [
                    [
                        'role'    => 'system',
                        'content' => 'Tu es un assistant spécialisé dans la '
                                   . 'création de quiz. Tu réponds UNIQUEMENT '
                                   . 'en JSON valide, sans texte additionnel.',
                    ],
                    [
                        'role'    => 'user',
                        'content' => $prompt,
                    ],
                ],
                'max_tokens'  => $this->maxTokens,
                'temperature' => $this->temperature,
                'stream'      => false,
            ];

            Log::info('DeepSeek: Sending request...');

            $response = $pendingRequest->post($this->apiUrl, $payload);

            Log::info('DeepSeek: Response received', [
                'status' => $response->status(),
            ]);

            if (!$response->successful()) {
                Log::error('DeepSeek API Error', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);
                throw new \Exception(
                    "Erreur API DeepSeek (HTTP {$response->status()}): "
                    . $response->body()
                );
            }

            $data = $response->json();

            if (!isset($data['choices'][0]['message']['content'])) {
                Log::error('DeepSeek Invalid Format', [
                    'data' => json_encode($data),
                ]);
                throw new \Exception(
                    'Format de réponse DeepSeek invalide.'
                );
            }

            $content = $data['choices'][0]['message']['content'];

            Log::info('DeepSeek: Content extracted', [
                'length' => strlen($content),
            ]);

            return $content;

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::error('DeepSeek Connection Failed', [
                'error' => $e->getMessage(),
            ]);

            // =============================================
            // MÉTHODE 2 : FALLBACK avec cURL direct
            // =============================================
            Log::info('DeepSeek: Trying cURL fallback...');
            return $this->callApiWithCurl($prompt);
        }
    }

    // =========================================================
    // FALLBACK : APPEL AVEC cURL NATIF
    // =========================================================
    private function callApiWithCurl(string $prompt): string
    {
        $payload = json_encode([
            'model'       => $this->model,
            'messages'    => [
                [
                    'role'    => 'system',
                    'content' => 'Tu es un assistant spécialisé dans la '
                               . 'création de quiz. Tu réponds UNIQUEMENT '
                               . 'en JSON valide, sans texte additionnel.',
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
            // ✅ Désactiver la vérification SSL
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_SSL_VERIFYHOST => 0,
        ]);

        $responseBody = curl_exec($ch);
        $httpCode     = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlError    = curl_error($ch);
        $curlErrno    = curl_errno($ch);

        curl_close($ch);

        Log::info('DeepSeek cURL Result', [
            'http_code'  => $httpCode,
            'curl_error' => $curlError,
            'curl_errno' => $curlErrno,
            'body_len'   => strlen($responseBody ?: ''),
        ]);

        if ($curlErrno !== 0) {
            throw new \Exception(
                "cURL Error ({$curlErrno}): {$curlError}"
            );
        }

        if ($httpCode !== 200) {
            throw new \Exception(
                "DeepSeek API Error (HTTP {$httpCode}): {$responseBody}"
            );
        }

        $data = json_decode($responseBody, true);

        if (!isset($data['choices'][0]['message']['content'])) {
            throw new \Exception(
                'Format réponse DeepSeek invalide: ' . substr($responseBody, 0, 300)
            );
        }

        return $data['choices'][0]['message']['content'];
    }

    // =========================================================
    // CONSTRUIRE LE PROMPT COMPLET
    // =========================================================
    private function buildPrompt(
        string $topic,
        array  $questionsPerRound,
        string $language,
        string $difficulty
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        $roundDetails = '';
        foreach ($questionsPerRound as $round => $count) {
            $roundName = config("deepseek.round_names.{$round}");
            $roundDiff = config("deepseek.round_difficulty.{$round}");
            $roundDetails .= "  - Round {$round} \"{$roundName}\" : "
                           . "{$count} questions, difficulté {$roundDiff}\n";
        }

        $totalQ = array_sum($questionsPerRound);

        return <<<PROMPT
Tu es un générateur de quiz pour le jeu "Neurona Arena".
Génère exactement {$totalQ} questions QCM en {$langName} sur le thème : "{$topic}".

Chaque question doit avoir :
- Un texte de question clair et précis
- Exactement 4 propositions de réponse (A, B, C, D)
- Exactement 1 seule bonne réponse
- Une difficulté indiquée (easy, medium, hard)
- Une courte explication de la bonne réponse

Répartition par round :
{$roundDetails}

Les questions doivent être :
- Variées (pas de questions similaires)
- Vérifiables (informations exactes et à jour)
- Adaptées au thème demandé
- Les propositions fausses doivent être plausibles
- Les propositions ne doivent pas se répéter

Réponds UNIQUEMENT avec un JSON valide, sans aucun texte avant ou après.
Le format EXACT attendu est :

{
  "questions": [
    {
      "round": 1,
      "text": "Texte de la question ?",
      "difficulty": "easy",
      "answers": [
        {"letter": "A", "text": "Réponse A", "is_correct": false},
        {"letter": "B", "text": "Réponse B", "is_correct": true},
        {"letter": "C", "text": "Réponse C", "is_correct": false},
        {"letter": "D", "text": "Réponse D", "is_correct": false}
      ],
      "explanation": "Explication courte."
    }
  ]
}

IMPORTANT :
- Retourne UNIQUEMENT le JSON, rien d'autre
- Chaque question doit avoir exactement 4 réponses (A, B, C, D)
- Exactement 1 réponse correcte par question
- Le champ "round" doit correspondre aux rounds demandés
PROMPT;
    }

    // =========================================================
    // PROMPT POUR UN SEUL ROUND
    // =========================================================
    private function buildSingleRoundPrompt(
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
Round {$roundNumber} "{$roundName}", difficulté {$difficulty}.

Chaque question : 4 réponses (A,B,C,D), 1 seule correcte, une explication courte.

Réponds UNIQUEMENT en JSON valide :

{
  "questions": [
    {
      "round": {$roundNumber},
      "text": "Question ?",
      "difficulty": "medium",
      "answers": [
        {"letter": "A", "text": "Réponse A", "is_correct": false},
        {"letter": "B", "text": "Réponse B", "is_correct": true},
        {"letter": "C", "text": "Réponse C", "is_correct": false},
        {"letter": "D", "text": "Réponse D", "is_correct": false}
      ],
      "explanation": "Explication."
    }
  ]
}
PROMPT;
    }

    // =========================================================
    // PARSER LA RÉPONSE
    // =========================================================
    private function parseResponse(string $rawContent): array
    {
        $content = trim($rawContent);

        // Supprimer les balises markdown
        if (str_starts_with($content, '```json')) {
            $content = substr($content, 7);
        } elseif (str_starts_with($content, '```')) {
            $content = substr($content, 3);
        }

        if (str_ends_with($content, '```')) {
            $content = substr($content, 0, -3);
        }

        $content = trim($content);

        $decoded = json_decode($content, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            // Tenter extraction
            $jsonMatch = $this->extractJsonFromText($content);
            if ($jsonMatch) {
                $decoded = json_decode($jsonMatch, true);
            }

            if (json_last_error() !== JSON_ERROR_NONE) {
                Log::error('DeepSeek Parse Error', [
                    'error'   => json_last_error_msg(),
                    'content' => substr($content, 0, 500),
                ]);
                throw new \Exception(
                    'Impossible de parser la réponse. Réessayez.'
                );
            }
        }

        if (!isset($decoded['questions']) || !is_array($decoded['questions'])) {
            throw new \Exception('Pas de questions dans la réponse.');
        }

        return $decoded['questions'];
    }

    // =========================================================
    // EXTRAIRE JSON DEPUIS TEXTE MIXTE
    // =========================================================
    private function extractJsonFromText(string $text): ?string
    {
        if (preg_match('/\{[\s\S]*\}/', $text, $matches)) {
            return $matches[0];
        }
        return null;
    }

    // =========================================================
    // VALIDER LES DONNÉES
    // =========================================================
    private function validateParsedData(
        array $questions,
        int   $expectedTotal
    ): void {
        if (count($questions) < $expectedTotal * 0.7) {
            throw new \Exception(
                "Questions insuffisantes : "
                . count($questions) . " / {$expectedTotal}"
            );
        }

        foreach ($questions as $index => $q) {
            $num = $index + 1;

            if (empty($q['text'])) {
                throw new \Exception("Question #{$num} : texte manquant.");
            }

            if (!isset($q['answers']) || count($q['answers']) !== 4) {
                Log::warning("Question #{$num} : ajustement réponses");
            }
        }
    }

    // =========================================================
    // CRÉER LE QUIZ EN DB
    // =========================================================
    private function createQuizFromData(
        int     $userId,
        string  $topic,
        string  $gameMode,
        ?int    $categoryId,
        ?int    $subcategoryId,
        string  $language,
        string  $difficulty,
        array   $questionsData,
        array   $questionsConfig,
        string  $prompt
    ): Quiz {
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
                'deepseek_prompt' => $prompt,
            ]);

            $roundOrders = [1 => 0, 2 => 0, 3 => 0, 4 => 0];

            foreach ($questionsData as $qData) {
                $round = isset($qData['round'])
                    ? intval($qData['round'])
                    : $this->assignRound($roundOrders, $questionsConfig);

                if ($round < 1 || $round > 4) {
                    $round = $this->assignRound(
                        $roundOrders,
                        $questionsConfig
                    );
                }

                $maxForRound = $questionsConfig[$round] ?? 9;
                if ($roundOrders[$round] >= $maxForRound) {
                    $round = $this->assignRound(
                        $roundOrders,
                        $questionsConfig
                    );
                }

                $roundOrders[$round]++;

                $timer = match ($round) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $round,
                    'question_order' => $roundOrders[$round],
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswersFromData(
                    $question,
                    $qData['answers'] ?? []
                );
            }

            DB::commit();

            return $quiz->fresh([
                'category:id,name,icon,color',
                'subcategory:id,name',
                'questions.answers',
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            throw new \Exception(
                'Erreur création quiz : ' . $e->getMessage()
            );
        }
    }

    // =========================================================
    // SAUVEGARDER QUESTIONS DANS UN QUIZ EXISTANT
    // =========================================================
    private function saveQuestionsToQuiz(
        Quiz  $quiz,
        int   $roundNumber,
        array $questionsData
    ): array {
        $saved = [];
        $currentMax = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $roundNumber)
                              ->max('question_order') ?? 0;

        DB::beginTransaction();
        try {
            foreach ($questionsData as $qData) {
                $currentMax++;

                $timer = match ($roundNumber) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $roundNumber,
                    'question_order' => $currentMax,
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswersFromData(
                    $question,
                    $qData['answers'] ?? []
                );

                $saved[] = $question->fresh('answers');
            }

            DB::commit();
            return $saved;

        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    // =========================================================
    // CRÉER LES RÉPONSES
    // =========================================================
    private function createAnswersFromData(
        Question $question,
        array    $answersData
    ): void {
        $letters    = ['A', 'B', 'C', 'D'];
        $hasCorrect = false;

        // Si pas assez de réponses, compléter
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

            $letter    = strtoupper(
                trim($aData['letter'] ?? ($letters[$index] ?? 'A'))
            );
            $isCorrect = (bool) ($aData['is_correct'] ?? false);

            if (!in_array($letter, $letters)) {
                $letter = $letters[$index] ?? 'A';
            }

            if ($isCorrect) {
                $hasCorrect = true;
            }

            Answer::create([
                'question_id' => $question->id,
                'letter'      => $letter,
                'answer_text' => trim($aData['text'] ?? "Réponse {$letter}"),
                'is_correct'  => $isCorrect,
            ]);
        }

        // Auto-correction si aucune bonne réponse
        if (!$hasCorrect) {
            Answer::where('question_id', $question->id)
                  ->where('letter', 'A')
                  ->update(['is_correct' => true]);
        }

        // Auto-correction si plusieurs bonnes réponses
        $correctAnswers = Answer::where('question_id', $question->id)
                                ->where('is_correct', true)
                                ->orderBy('letter')
                                ->get();

        if ($correctAnswers->count() > 1) {
            Answer::where('question_id', $question->id)
                  ->where('is_correct', true)
                  ->where('id', '!=', $correctAnswers->first()->id)
                  ->update(['is_correct' => false]);
        }
    }

    // =========================================================
    // ASSIGNER UN ROUND
    // =========================================================
    private function assignRound(
        array $currentOrders,
        array $questionsConfig
    ): int {
        foreach ($questionsConfig as $round => $max) {
            if (($currentOrders[$round] ?? 0) < $max) {
                return $round;
            }
        }
        return 1;
    }

    // =========================================================
    // NORMALISER LA DIFFICULTÉ
    // =========================================================
    private function normalizeDifficulty(string $difficulty): string
    {
        $difficulty = strtolower(trim($difficulty));

        return match (true) {
            in_array($difficulty, ['easy', 'facile', 'simple'])       => 'easy',
            in_array($difficulty, ['hard', 'difficile', 'difficult']) => 'hard',
            default                                                   => 'medium',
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
            // Essayer avec Http facade
            $response = Http::timeout(30)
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
                    'max_tokens' => 10,
                ]);

            if ($response->successful()) {
                return [
                    'success' => true,
                    'message' => 'Connexion DeepSeek OK ✅',
                    'method'  => 'Http facade',
                ];
            }

            return [
                'success' => false,
                'message' => 'HTTP ' . $response->status() . ': '
                           . $response->body(),
                'method'  => 'Http facade',
            ];

        } catch (\Exception $e) {
            // Fallback cURL
            try {
                $result = $this->callApiWithCurl(
                    'Réponds uniquement "OK"'
                );
                return [
                    'success' => true,
                    'message' => 'Connexion DeepSeek OK ✅ (via cURL)',
                    'method'  => 'cURL direct',
                ];
            } catch (\Exception $e2) {
                return [
                    'success' => false,
                    'message' => 'Échec Http: ' . $e->getMessage()
                               . ' | Échec cURL: ' . $e2->getMessage(),
                ];
            }
        }
    }
}