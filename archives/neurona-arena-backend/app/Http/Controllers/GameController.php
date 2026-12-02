<?php
// app/Http/Controllers/GameController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GameController extends Controller
{
    // =========================================================
    // NOMS DES ROUNDS
    // =========================================================
    const ROUND_NAMES = [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ];

    // =========================================================
    // RÉCUPÉRER LE JSON COMPLET D'UNE PARTIE
    // GET /api/v1/game/{quiz_id}
    //
    // ⭐ ENDPOINT CRITIQUE POUR NEURONA ARENA
    // L'app Flutter appelle cet endpoint avec le quiz_id,
    // récupère le JSON, puis se déconnecte du backend
    // et se connecte au WiFi ESP32 pour jouer
    // =========================================================
    public function getByCode(string $quizId): JsonResponse
    {
        // Chercher le quiz par son code 12 caractères
        $quiz = Quiz::where('quiz_id', strtoupper(trim($quizId)))
            ->where('status', 'published')
            ->with([
                'category:id,name,icon,color',
                'subcategory:id,name',
                'questions' => function ($q) {
                    $q->orderBy('round_number')
                      ->orderBy('question_order')
                      ->with(['answers' => function ($a) {
                          $a->orderBy('letter');
                      }]);
                },
            ])
            ->first();

        // Quiz introuvable
        if (!$quiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz introuvable. Vérifiez le code et réessayez.',
                'code'    => 'QUIZ_NOT_FOUND',
            ], 404);
        }

        // Vérifier que le quiz a assez de questions
        $questionCount = $quiz->questions->count();
        if ($questionCount < 15) {
            return response()->json([
                'success' => false,
                'message' => "Ce quiz n'a que {$questionCount} questions. "
                           . "Minimum 15 requises pour jouer.",
                'code'    => 'QUIZ_INCOMPLETE',
            ], 422);
        }

        // Incrémenter le compteur de parties
        $quiz->increment('play_count');

        // Construire et retourner le JSON complet
        return response()->json([
            'success' => true,
            'data'    => $this->buildGameJson($quiz),
        ]);
    }

    // =========================================================
    // VÉRIFIER SI UN QUIZ EXISTE (sans charger tout le JSON)
    // GET /api/v1/game/{quiz_id}/check
    // =========================================================
    public function checkCode(string $quizId): JsonResponse
    {
        $quiz = Quiz::where('quiz_id', strtoupper(trim($quizId)))
            ->first();

        if (!$quiz) {
            return response()->json([
                'success' => false,
                'exists'  => false,
                'message' => 'Code introuvable.',
            ], 404);
        }

        if ($quiz->status !== 'published') {
            return response()->json([
                'success' => false,
                'exists'  => true,
                'message' => 'Ce quiz n\'est pas encore publié.',
                'status'  => $quiz->status,
            ], 422);
        }

        $questionCount = $quiz->questions()->count();

        return response()->json([
            'success' => true,
            'exists'  => true,
            'data'    => [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'category'       => $quiz->category?->name ?? 'Culture Générale',
                'subcategory'    => $quiz->subcategory?->name,
                'difficulty'     => $quiz->difficulty,
                'game_mode'      => $quiz->game_mode,
                'language'       => $quiz->language,
                'question_count' => $questionCount,
                'play_count'     => $quiz->play_count,
                'is_ready'       => $questionCount >= 15,
            ],
        ]);
    }

    // =========================================================
    // CONSTRUIRE LE JSON COMPLET POUR NEURONA ARENA
    // =========================================================
    private function buildGameJson(Quiz $quiz): array
    {
        $questionsByRound = $quiz->questions->groupBy('round_number');

        return [
            'game' => [
                // Métadonnées
                'id'          => $quiz->quiz_id,
                'title'       => $quiz->title,
                'description' => $quiz->description,
                'category'    => $quiz->category?->name ?? 'Culture Générale',
                'subcategory' => $quiz->subcategory?->name,
                'language'    => $quiz->language,
                'difficulty'  => $quiz->difficulty,
                'game_mode'   => $quiz->game_mode,
                'created_at'  => $quiz->created_at->toIso8601String(),

                // Les 4 rounds
                'rounds' => [
                    'round1' => $this->buildRound(
                        roundNumber: 1,
                        type:        'buzzer_rebond',
                        scoring: [
                            'correct_buzz'   => 2,
                            'wrong_buzz'     => -1,
                            'correct_rebond' => 1,
                        ],
                        defaultTimer: 15,
                        questions:    $questionsByRound->get(1, collect())
                    ),

                    'round2' => $this->buildRound(
                        roundNumber: 2,
                        type:        'all_answer',
                        scoring: [
                            'fastest_correct' => 3,
                            'second_correct'  => 1,
                            'wrong'           => -1,
                        ],
                        defaultTimer: 8,
                        questions:    $questionsByRound->get(2, collect())
                    ),

                    'round3' => $this->buildRound(
                        roundNumber: 3,
                        type:        'buzzer_bet',
                        scoring: [
                            'bet_options'        => [1, 2, 3],
                            'correct_multiplier' => 2,
                            'wrong_loses_bet'    => true,
                        ],
                        defaultTimer: 12,
                        questions:    $questionsByRound->get(3, collect())
                    ),

                    'round4' => $this->buildRound(
                        roundNumber: 4,
                        type:        'buzzer_escalation',
                        scoring: [
                            'points_sequence'     => [2, 4, 6, 8, 10],
                            'target_score'        => 16,
                            'wrong_penalty_ratio' => 0.5,
                        ],
                        defaultTimer: 15,
                        questions:    $questionsByRound->get(4, collect())
                    ),
                ],

                // Configuration des modes de jeu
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

                // Statistiques
                'stats' => [
                    'total_questions'  => $quiz->questions->count(),
                    'questions_round1' => $questionsByRound->get(1, collect())->count(),
                    'questions_round2' => $questionsByRound->get(2, collect())->count(),
                    'questions_round3' => $questionsByRound->get(3, collect())->count(),
                    'questions_round4' => $questionsByRound->get(4, collect())->count(),
                    'play_count'       => $quiz->play_count,
                ],
            ],
        ];
    }

    // =========================================================
    // CONSTRUIRE UN ROUND
    // =========================================================
    private function buildRound(
        int    $roundNumber,
        string $type,
        array  $scoring,
        int    $defaultTimer,
               $questions
    ): array {
        return [
            'round_number'  => $roundNumber,
            'name'          => self::ROUND_NAMES[$roundNumber],
            'type'          => $type,
            'timer_seconds' => $defaultTimer,
            'scoring'       => $scoring,
            'total_questions'=> $questions->count(),
            'questions'     => $questions
                ->values()
                ->map(function ($q) {
                    return [
                        'id'            => $q->id,
                        'order'         => $q->question_order,
                        'text'          => $q->question_text,
                        'media_type'    => $q->media_type,
                        'media_url'     => $q->media_url,
                        'difficulty'    => $q->difficulty,
                        'timer_seconds' => $q->timer_seconds,
                        'explanation'   => $q->explanation,
                        'answers'       => $q->answers
                            ->values()
                            ->map(fn($a) => [
                                'letter'     => $a->letter,
                                'text'       => $a->answer_text,
                                'is_correct' => $a->is_correct,
                            ]),
                    ];
                }),
        ];
    }
}