<?php
// app/Http/Controllers/Api/DeepSeekController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Services\DeepSeekService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class DeepSeekController extends Controller
{
    public function __construct(private DeepSeekService $deepSeekService) {}

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET
    // POST /api/v1/generate-quiz
    // =========================================================
    public function generateQuiz(Request $request): JsonResponse
    {
        // ✅ Augmenter le timeout PHP pour cette requête
        set_time_limit(300);

        $validated = $request->validate([
            'game_mode'      => 'required|in:1_player,2_players,3_players,all',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'custom_topic'   => 'nullable|string|max:200',
            'title'          => 'nullable|string|max:255',
        ]);

        // Valider cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id'])
            && !empty($validated['category_id'])) {
            $sub = Category::find($validated['subcategory_id']);
            if (!$sub || $sub->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'Sous-catégorie invalide.',
                ], 422);
            }
        }

        // Vérifier clé API
        if (empty(config('deepseek.api_key'))) {
            return response()->json([
                'success'  => false,
                'message'  => 'Clé API DeepSeek non configurée.',
                'solution' => 'Ajoutez DEEPSEEK_API_KEY dans .env',
            ], 503);
        }

        try {
            $result = $this->deepSeekService->generateFullQuiz(
                userId:        $request->user()->id,
                gameMode:      $validated['game_mode'],
                categoryId:    $validated['category_id'] ?? null,
                subcategoryId: $validated['subcategory_id'] ?? null,
                language:      $validated['language'] ?? 'fr',
                difficulty:    $validated['difficulty'] ?? 'mixed',
                customTopic:   $validated['custom_topic'] ?? null,
            );

            $quiz = $result['quiz'];

            if (!empty($validated['title'])) {
                $quiz->update(['title' => $validated['title']]);
                $quiz->refresh();
            }

            return response()->json([
                'success' => true,
                'message' => 'Quiz généré avec succès !',
                'data'    => [
                    'quiz_id'         => $result['quiz_id'],
                    'title'           => $quiz->title,
                    'total_questions' => $result['total_questions'],
                    'rounds'          => $result['rounds'],
                    'errors'          => $result['errors'] ?? [],
                    'quiz'            => [
                        'id'              => $quiz->id,
                        'quiz_id'         => $quiz->quiz_id,
                        'title'           => $quiz->title,
                        'category'        => $quiz->category?->name,
                        'subcategory'     => $quiz->subcategory?->name,
                        'difficulty'      => $quiz->difficulty,
                        'game_mode'       => $quiz->game_mode,
                        'status'          => $quiz->status,
                        'source'          => $quiz->source,
                        'questions_count' => $quiz->questions()->count(),
                    ],
                ],
            ], 201);

        } catch (\Exception $e) {
            Log::error('GenerateQuiz Error', [
                'message' => $e->getMessage(),
                'line'    => $e->getLine(),
            ]);

            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // REGÉNÉRER UN ROUND
    // POST /api/v1/quizzes/{quiz}/regenerate-round
    // =========================================================
    public function regenerateRound(Request $request, Quiz $quiz): JsonResponse
    {
        set_time_limit(120);

        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'round_number' => 'required|integer|in:1,2,3,4',
            'replace'      => 'nullable|boolean',
        ]);

        $round   = $validated['round_number'];
        $replace = $validated['replace'] ?? true;

        $config = config(
            "deepseek.questions_per_round.{$quiz->game_mode}",
            config('deepseek.questions_per_round.all')
        );
        $count = $config[$round] ?? 5;

        try {
            if ($replace) {
                $quiz->questions()
                     ->where('round_number', $round)
                     ->each(function ($question) {
                         $question->answers()->delete();
                         $question->delete();
                     });
            }

            $result = $this->deepSeekService->generateSingleRound(
                quiz:        $quiz,
                roundNumber: $round,
                count:       $count,
                difficulty:  $quiz->difficulty
            );

            return response()->json([
                'success' => true,
                'message' => "Round {$round} regénéré !",
                'data'    => [
                    'round'    => $result['round'],
                    'count'    => $result['count'],
                    'questions'=> collect($result['questions'])->map(fn($q) => [
                        'id'         => $q->id,
                        'text'       => $q->question_text,
                        'difficulty' => $q->difficulty,
                        'answers'    => $q->answers->map(fn($a) => [
                            'letter'     => $a->letter,
                            'text'       => $a->answer_text,
                            'is_correct' => $a->is_correct,
                        ]),
                    ]),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // TESTER LA CONNEXION
    // GET /api/v1/deepseek/test
    // =========================================================
    public function testConnection(): JsonResponse
    {
        $result = $this->deepSeekService->testConnection();

        return response()->json($result,
            $result['success'] ? 200 : 503
        );
    }

    // =========================================================
    // PRÉVISUALISER LA CONFIG
    // POST /api/v1/deepseek/preview-prompt
    // =========================================================
    public function previewPrompt(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'game_mode'      => 'required|in:1_player,2_players,3_players,all',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'custom_topic'   => 'nullable|string|max:200',
        ]);

        $topic = $validated['custom_topic'] ?? null;
        if (!$topic) {
            if (!empty($validated['subcategory_id'])) {
                $sub   = Category::find($validated['subcategory_id']);
                $cat   = $sub?->parent;
                $topic = ($cat?->name ?? '') . ' / ' . ($sub?->name ?? '');
            } elseif (!empty($validated['category_id'])) {
                $topic = Category::find($validated['category_id'])?->name
                         ?? 'Culture Générale';
            } else {
                $topic = 'Culture Générale';
            }
        }

        $config = config(
            "deepseek.questions_per_round.{$validated['game_mode']}",
            config('deepseek.questions_per_round.all')
        );

        return response()->json([
            'success' => true,
            'data'    => [
                'topic'       => $topic,
                'game_mode'   => $validated['game_mode'],
                'total'       => array_sum($config),
                'rounds'      => collect($config)->map(fn($c, $r) => [
                    'round' => $r,
                    'name'  => config("deepseek.round_names.{$r}"),
                    'count' => $c,
                ])->values(),
            ],
        ]);
    }
}