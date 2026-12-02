<?php
// app/Http/Controllers/QuizController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Answer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class QuizController extends Controller
{
    // =========================================================
    // CONSTANTES - Nombre de questions par round et par mode
    // =========================================================
    const QUESTIONS_CONFIG = [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        'all'       => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
    ];

    // =========================================================
    // LISTE DES QUIZ DE L'UTILISATEUR CONNECTÉ
    // GET /api/v1/quizzes
    // =========================================================
    public function index(Request $request): JsonResponse
    {
        $user  = $request->user();
        $query = Quiz::where('user_id', $user->id)
                     ->with([
                         'category:id,name,icon,color',
                         'subcategory:id,name',
                     ])
                     ->withCount('questions');

        // Recherche
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('quiz_id', $request->search);
            });
        }

        // Filtres
        if ($request->status) {
            $query->where('status', $request->status);
        }
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }
        if ($request->source) {
            $query->where('source', $request->source);
        }

        // Tri
        $sortBy  = in_array($request->sort_by, ['created_at', 'title', 'play_count'])
                   ? $request->sort_by : 'created_at';
        $sortDir = $request->sort_dir === 'asc' ? 'asc' : 'desc';

        $quizzes = $query->orderBy($sortBy, $sortDir)
                         ->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // VOIR UN QUIZ (propriétaire uniquement)
    // GET /api/v1/quizzes/{quiz}
    // =========================================================
    public function show(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier que l'utilisateur est le propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $quiz->load([
            'category:id,name,icon,color',
            'subcategory:id,name',
            'questions' => function ($q) {
                $q->orderBy('round_number')
                  ->orderBy('question_order')
                  ->with('answers');
            },
        ]);

        return response()->json([
            'success' => true,
            'data'    => [
                'quiz'               => $this->formatQuizDetail($quiz),
                'questions_by_round' => $this->groupQuestionsByRound($quiz),
                'is_complete'        => $quiz->is_complete,
                'completion_status'  => $this->getCompletionStatus($quiz),
            ],
        ]);
    }

    // =========================================================
    // CRÉER UN QUIZ
    // POST /api/v1/quizzes
    // =========================================================
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title'          => 'required|string|max:255',
            'description'    => 'nullable|string|max:1000',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|string|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'game_mode'      => 'nullable|in:1_player,2_players,3_players,all',
            'is_public'      => 'nullable|boolean',
        ], [
            'title.required'         => 'Le titre est obligatoire.',
            'category_id.exists'     => 'La catégorie sélectionnée n\'existe pas.',
            'subcategory_id.exists'  => 'La sous-catégorie sélectionnée n\'existe pas.',
        ]);

        // Valider la cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id']) && !empty($validated['category_id'])) {
            $subcategory = Category::find($validated['subcategory_id']);
            if (!$subcategory || $subcategory->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'La sous-catégorie ne correspond pas à la catégorie sélectionnée.',
                ], 422);
            }
        }

        // Valider que category_id est bien une catégorie racine
        if (!empty($validated['category_id'])) {
            $category = Category::find($validated['category_id']);
            if ($category && !is_null($category->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Veuillez sélectionner une catégorie principale (pas une sous-catégorie).',
                ], 422);
            }
        }

        $quiz = Quiz::create([
            'title'          => $validated['title'],
            'description'    => $validated['description'] ?? null,
            'user_id'        => $request->user()->id,
            'category_id'    => $validated['category_id'] ?? null,
            'subcategory_id' => $validated['subcategory_id'] ?? null,
            'language'       => $validated['language'] ?? 'fr',
            'difficulty'     => $validated['difficulty'] ?? 'mixed',
            'game_mode'      => $validated['game_mode'] ?? 'all',
            'is_public'      => $validated['is_public'] ?? false,
            'source'         => 'manual',
            'status'         => 'draft',
            // quiz_id généré automatiquement par le modèle
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Quiz créé avec succès !',
            'data'    => [
                'quiz'    => $this->formatQuizDetail($quiz->load([
                    'category:id,name,icon,color',
                    'subcategory:id,name',
                ])),
                'quiz_id' => $quiz->quiz_id,
            ],
        ], 201);
    }

    // =========================================================
    // MODIFIER UN QUIZ
    // PUT /api/v1/quizzes/{quiz}
    // =========================================================
    public function update(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'description'    => 'nullable|string|max:1000',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|string|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'game_mode'      => 'nullable|in:1_player,2_players,3_players,all',
            'is_public'      => 'nullable|boolean',
            'status'         => 'nullable|in:draft,published,archived',
        ]);

        // Validation cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id']) && !empty($validated['category_id'])) {
            $subcategory = Category::find($validated['subcategory_id']);
            if (!$subcategory || $subcategory->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'La sous-catégorie ne correspond pas à la catégorie.',
                ], 422);
            }
        }

        // Vérification avant publication
        if (isset($validated['status']) && $validated['status'] === 'published') {
            if (!$quiz->is_complete) {
                $completionStatus = $this->getCompletionStatus($quiz);
                return response()->json([
                    'success'           => false,
                    'message'           => 'Le quiz n\'est pas complet. Ajoutez les questions manquantes.',
                    'completion_status' => $completionStatus,
                ], 422);
            }
        }

        $quiz->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Quiz mis à jour.',
            'data'    => $this->formatQuizDetail(
                $quiz->fresh(['category:id,name,icon,color', 'subcategory:id,name'])
            ),
        ]);
    }

    // =========================================================
    // SUPPRIMER UN QUIZ
    // DELETE /api/v1/quizzes/{quiz}
    // =========================================================
    public function destroy(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Supprimer les médias associés
        $this->deleteQuizMediaFiles($quiz);

        $title  = $quiz->title;
        $quizId = $quiz->quiz_id;
        $quiz->delete();

        return response()->json([
            'success' => true,
            'message' => "Quiz '{$title}' ({$quizId}) supprimé.",
        ]);
    }

    // =========================================================
    // DUPLIQUER UN QUIZ
    // POST /api/v1/quizzes/{quiz}/duplicate
    // =========================================================
    public function duplicate(Request $request, Quiz $quiz): JsonResponse
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Créer le nouveau quiz
        $newQuiz = Quiz::create([
            'title'          => $quiz->title . ' (copie)',
            'description'    => $quiz->description,
            'user_id'        => $request->user()->id,
            'category_id'    => $quiz->category_id,
            'subcategory_id' => $quiz->subcategory_id,
            'language'       => $quiz->language,
            'difficulty'     => $quiz->difficulty,
            'game_mode'      => $quiz->game_mode,
            'is_public'      => false,
            'source'         => $quiz->source,
            'status'         => 'draft',
        ]);

        // Dupliquer les questions et réponses
        foreach ($quiz->questions()->with('answers')->get() as $question) {
            $newQuestion = Question::create([
                'quiz_id'        => $newQuiz->id,
                'round_number'   => $question->round_number,
                'question_order' => $question->question_order,
                'question_text'  => $question->question_text,
                'media_type'     => $question->media_type,
                'media_url'      => $question->media_url,
                'difficulty'     => $question->difficulty,
                'timer_seconds'  => $question->timer_seconds,
                'explanation'    => $question->explanation,
            ]);

            foreach ($question->answers as $answer) {
                Answer::create([
                    'question_id' => $newQuestion->id,
                    'letter'      => $answer->letter,
                    'answer_text' => $answer->answer_text,
                    'is_correct'  => $answer->is_correct,
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Quiz dupliqué avec succès.',
            'data'    => [
                'quiz'    => $this->formatQuizDetail($newQuiz->load([
                    'category:id,name', 'subcategory:id,name',
                ])),
                'quiz_id' => $newQuiz->quiz_id,
            ],
        ], 201);
    }

    // =========================================================
    // QUIZ PUBLICS (bibliothèque)
    // GET /api/v1/quizzes/public
    // =========================================================
    public function publicIndex(Request $request): JsonResponse
    {
        $query = Quiz::where('is_public', true)
                     ->where('status', 'published')
                     ->with([
                         'user:id,name',
                         'category:id,name,icon,color',
                         'subcategory:id,name',
                     ])
                     ->withCount('questions');

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }
        if ($request->subcategory_id) {
            $query->where('subcategory_id', $request->subcategory_id);
        }
        if ($request->search) {
            $query->where('title', 'like', "%{$request->search}%");
        }
        if ($request->difficulty) {
            $query->where('difficulty', $request->difficulty);
        }
        if ($request->game_mode) {
            $query->whereIn('game_mode', [$request->game_mode, 'all']);
        }

        $quizzes = $query->orderByDesc('play_count')
                         ->paginate($request->per_page ?? 12);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // RÉCUPÉRER UN QUIZ PAR QUIZ_ID
    // GET /api/v1/game/{quiz_id}
    // Public - Endpoint critique pour Neurona Arena
    // =========================================================
    public function getByQuizId(string $quizId): JsonResponse
    {
        $quiz = Quiz::where('quiz_id', strtoupper($quizId))
                    ->where('status', 'published')
                    ->with([
                        'category:id,name,icon,color',
                        'subcategory:id,name',
                        'questions' => function ($q) {
                            $q->orderBy('round_number')
                              ->orderBy('question_order')
                              ->with('answers');
                        },
                    ])
                    ->first();

        if (!$quiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz introuvable. Vérifiez le code et réessayez.',
            ], 404);
        }

        // Incrémenter le compteur de parties
        $quiz->incrementPlayCount();

        // Retourner le JSON formaté pour Neurona Arena
        return response()->json([
            'success' => true,
            'data'    => $this->buildGameJson($quiz),
        ]);
    }

    // =========================================================
    // EXPORT JSON COMPLET
    // GET /api/v1/quizzes/{quiz}/export
    // Authentifié - pour preview avant de jouer
    // =========================================================
    public function exportJson(Request $request, Quiz $quiz): JsonResponse
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $quiz->load([
            'category:id,name,icon,color',
            'subcategory:id,name',
            'questions' => function ($q) {
                $q->orderBy('round_number')
                  ->orderBy('question_order')
                  ->with('answers');
            },
        ]);

        return response()->json([
            'success' => true,
            'data'    => $this->buildGameJson($quiz),
        ]);
    }

    // =========================================================
    // CONSTRUIRE LE JSON FINAL POUR NEURONA ARENA
    // =========================================================
    private function buildGameJson(Quiz $quiz): array
    {
        $questionsByRound = $quiz->questions->groupBy('round_number');

        return [
            'game' => [
                'id'          => $quiz->quiz_id,
                'title'       => $quiz->title,
                'description' => $quiz->description,
                'category'    => $quiz->category?->name ?? 'Culture Générale',
                'subcategory' => $quiz->subcategory?->name ?? null,
                'language'    => $quiz->language,
                'difficulty'  => $quiz->difficulty,
                'game_mode'   => $quiz->game_mode,
                'created_at'  => $quiz->created_at->toIso8601String(),
                'rounds'      => [
                    'round1' => $this->buildRound(
                        1,
                        'La Sélection',
                        'buzzer_rebond',
                        [
                            'correct_buzz'   => 2,
                            'wrong_buzz'     => -1,
                            'correct_rebond' => 1,
                        ],
                        15,
                        $questionsByRound->get(1, collect())
                    ),
                    'round2' => $this->buildRound(
                        2,
                        'Le Face à Face Rapide',
                        'all_answer',
                        [
                            'fastest_correct' => 3,
                            'second_correct'  => 1,
                            'wrong'           => -1,
                        ],
                        8,
                        $questionsByRound->get(2, collect())
                    ),
                    'round3' => $this->buildRound(
                        3,
                        'Le Défi',
                        'buzzer_bet',
                        [
                            'bet_options'         => [1, 2, 3],
                            'correct_multiplier'  => 2,
                            'wrong_loses_bet'     => true,
                        ],
                        12,
                        $questionsByRound->get(3, collect())
                    ),
                    'round4' => $this->buildRound(
                        4,
                        'La Finale Ultime',
                        'buzzer_escalation',
                        [
                            'points_sequence'     => [2, 4, 6, 8, 10],
                            'target_score'        => 16,
                            'wrong_penalty_ratio' => 0.5,
                        ],
                        15,
                        $questionsByRound->get(4, collect())
                    ),
                ],
                'mode_config' => [
                    '1_player' => [
                        'round1_min_score' => 10,
                        'round2_min_score' => 20,
                        'round3_min_score' => 30,
                        'round4_target'    => 20,
                        'top5_enabled'     => true,
                    ],
                    '2_players' => [
                        'round1_elimination' => false,
                        'round2_elimination' => false,
                    ],
                    '3_players' => [
                        'round1_elimination' => true,
                        'round2_elimination' => true,
                        'finalist_count'     => 2,
                    ],
                ],
            ],
        ];
    }

    // =========================================================
    // CONSTRUIRE UN ROUND
    // =========================================================
    private function buildRound(
        int    $number,
        string $name,
        string $type,
        array  $scoring,
        int    $defaultTimer,
               $questions
    ): array {
        return [
            'round_number'  => $number,
            'name'          => $name,
            'type'          => $type,
            'timer_seconds' => $defaultTimer,
            'scoring'       => $scoring,
            'questions'     => $questions->map(function ($q) {
                return [
                    'id'             => $q->id,
                    'text'           => $q->question_text,
                    'media_type'     => $q->media_type,
                    'media_url'      => $q->media_url,
                    'difficulty'     => $q->difficulty,
                    'timer_seconds'  => $q->timer_seconds,
                    'explanation'    => $q->explanation,
                    'answers'        => $q->answers->map(fn($a) => [
                        'letter'     => $a->letter,
                        'text'       => $a->answer_text,
                        'is_correct' => $a->is_correct,
                    ])->values()->toArray(),
                ];
            })->values()->toArray(),
        ];
    }

    // =========================================================
    // FORMATER UN QUIZ POUR LA RÉPONSE API
    // =========================================================
    private function formatQuizDetail(Quiz $quiz): array
    {
        return [
            'id'               => $quiz->id,
            'quiz_id'          => $quiz->quiz_id,
            'title'            => $quiz->title,
            'description'      => $quiz->description,
            'language'         => $quiz->language,
            'difficulty'       => $quiz->difficulty,
            'game_mode'        => $quiz->game_mode,
            'status'           => $quiz->status,
            'source'           => $quiz->source,
            'is_public'        => $quiz->is_public,
            'play_count'       => $quiz->play_count,
            'category'         => $quiz->category
                ? ['id' => $quiz->category->id,
                   'name' => $quiz->category->name,
                   'icon' => $quiz->category->icon,
                   'color'=> $quiz->category->color]
                : null,
            'subcategory'      => $quiz->subcategory
                ? ['id' => $quiz->subcategory->id, 'name' => $quiz->subcategory->name]
                : null,
            'category_display' => $quiz->category_full_name,
            'questions_count'  => $quiz->questions_count ?? 0,
            'is_complete'      => $quiz->is_complete,
            'created_at'       => $quiz->created_at->toIso8601String(),
            'updated_at'       => $quiz->updated_at->toIso8601String(),
        ];
    }

    // =========================================================
    // GROUPER LES QUESTIONS PAR ROUND
    // =========================================================
    private function groupQuestionsByRound(Quiz $quiz): array
    {
        $result = [];
        $roundNames = [
            1 => 'La Sélection',
            2 => 'Le Face à Face Rapide',
            3 => 'Le Défi',
            4 => 'La Finale Ultime',
        ];

        for ($round = 1; $round <= 4; $round++) {
            $questions = $quiz->questions
                ->where('round_number', $round)
                ->values();

            $result["round{$round}"] = [
                'round_number' => $round,
                'name'         => $roundNames[$round],
                'count'        => $questions->count(),
                'questions'    => $questions->map(fn($q) => [
                    'id'            => $q->id,
                    'order'         => $q->question_order,
                    'text'          => $q->question_text,
                    'media_type'    => $q->media_type,
                    'media_url'     => $q->media_url,
                    'difficulty'    => $q->difficulty,
                    'timer_seconds' => $q->timer_seconds,
                    'answers'       => $q->answers->map(fn($a) => [
                        'id'         => $a->id,
                        'letter'     => $a->letter,
                        'text'       => $a->answer_text,
                        'is_correct' => $a->is_correct,
                    ])->values(),
                ])->values(),
            ];
        }

        return $result;
    }

    // =========================================================
    // STATUT DE COMPLÉTION DU QUIZ
    // =========================================================
    private function getCompletionStatus(Quiz $quiz): array
    {
        $mode       = $quiz->game_mode === 'all' ? '3_players' : $quiz->game_mode;
        $required   = self::QUESTIONS_CONFIG[$mode] ?? self::QUESTIONS_CONFIG['all'];
        $counts     = $quiz->questions
                           ->groupBy('round_number')
                           ->map->count();

        $status = [];
        for ($r = 1; $r <= 4; $r++) {
            $current  = $counts->get($r, 0);
            $needed   = $required[$r];
            $status["round{$r}"] = [
                'round_number' => $r,
                'current'      => $current,
                'required'     => $needed,
                'complete'     => $current >= $needed,
                'missing'      => max(0, $needed - $current),
            ];
        }

        return $status;
    }

    // =========================================================
    // SUPPRIMER LES MÉDIAS D'UN QUIZ
    // =========================================================
    private function deleteQuizMediaFiles(Quiz $quiz): void
    {
        foreach ($quiz->questions as $question) {
            if ($question->media_url) {
                $path = str_replace(
                    config('app.url') . '/storage/',
                    '',
                    $question->media_url
                );
                Storage::disk('public')->delete($path);
            }
        }
    }

    // =========================================================
// PUBLIER UN QUIZ
// PATCH /api/v1/quizzes/{quiz}/publish
// =========================================================
public function publish(Request $request, Quiz $quiz): JsonResponse
{
    if ($quiz->user_id !== $request->user()->id
        && $request->user()->role !== 'superadmin') {
        return response()->json([
            'success' => false,
            'message' => 'Accès non autorisé.',
        ], 403);
    }

    // Vérifier que le quiz est complet
    if (!$quiz->is_complete) {
        $mode    = $quiz->game_mode === 'all' ? '3_players' : $quiz->game_mode;
        $required = [
            '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
            '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
            '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        ];

        $config = $required[$mode] ?? $required['3_players'];
        $counts = $quiz->questions
                       ->groupBy('round_number')
                       ->map->count();

        $missing = [];
        for ($r = 1; $r <= 4; $r++) {
            $current = $counts->get($r, 0);
            $need    = $config[$r];
            if ($current < $need) {
                $missing[] = "Round {$r}: {$current}/{$need}";
            }
        }

        return response()->json([
            'success' => false,
            'message' => 'Quiz incomplet. Questions manquantes :',
            'missing' => $missing,
        ], 422);
    }

    // Vérifier que chaque question a 4 réponses avec 1 correcte
    $problems = [];
    foreach ($quiz->questions()->with('answers')->get() as $question) {
        $answerCount  = $question->answers->count();
        $correctCount = $question->answers->where('is_correct', true)->count();

        if ($answerCount !== 4) {
            $problems[] = "Q#{$question->id}: {$answerCount} réponses au lieu de 4";
        }
        if ($correctCount !== 1) {
            $problems[] = "Q#{$question->id}: {$correctCount} bonne(s) réponse(s) au lieu de 1";
        }
    }

    if (!empty($problems)) {
        return response()->json([
            'success'  => false,
            'message'  => 'Problèmes détectés dans les questions :',
            'problems' => $problems,
        ], 422);
    }

    // Publier
    $quiz->update(['status' => 'published']);

    return response()->json([
        'success' => true,
        'message' => 'Quiz publié avec succès ! Code : ' . $quiz->quiz_id,
        'data'    => [
            'quiz_id' => $quiz->quiz_id,
            'status'  => 'published',
            'url'     => config('app.url') . '/api/v1/game/' . $quiz->quiz_id,
        ],
    ]);
}
}