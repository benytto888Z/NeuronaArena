<?php
// app/Http/Controllers/Api/ShareController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\QuizShare;
use App\Models\Answer;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShareController extends Controller
{
    // =========================================================
    // CRÉER UN LIEN DE PARTAGE
    // POST /api/v1/quizzes/{quiz}/share
    // =========================================================
    public function createShare(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Le quiz doit être publié
        if ($quiz->status !== 'published') {
            return response()->json([
                'success' => false,
                'message' => 'Le quiz doit être publié avant de pouvoir être partagé.',
            ], 422);
        }

        $validated = $request->validate([
            'permission'  => 'nullable|in:play,duplicate,edit',
            'max_uses'    => 'nullable|integer|min:1|max:1000',
            'expires_in'  => 'nullable|integer|min:1|max:365',
            'shared_to_email' => 'nullable|email|exists:users,email',
        ], [
            'permission.in'         => 'Permission invalide : play, duplicate ou edit.',
            'max_uses.min'          => 'Minimum 1 utilisation.',
            'expires_in.max'        => 'Maximum 365 jours.',
            'shared_to_email.exists'=> 'Cet utilisateur n\'existe pas.',
        ]);

        // Chercher l'utilisateur cible si email fourni
        $sharedTo = null;
        if (!empty($validated['shared_to_email'])) {
            $sharedTo = \App\Models\User::where(
                'email',
                $validated['shared_to_email']
            )->first();
        }

        // Calculer expiration
        $expiresAt = null;
        if (!empty($validated['expires_in'])) {
            $expiresAt = now()->addDays($validated['expires_in']);
        }

        $share = QuizShare::create([
            'quiz_id'    => $quiz->id,
            'shared_by'  => $request->user()->id,
            'shared_to'  => $sharedTo?->id,
            'permission' => $validated['permission'] ?? 'play',
            'max_uses'   => $validated['max_uses'] ?? null,
            'expires_at' => $expiresAt,
        ]);

        $shareUrl = config('app.url') . '/api/v1/shared/' . $share->share_code;

        return response()->json([
            'success' => true,
            'message' => 'Lien de partage créé !',
            'data'    => [
                'share_code'   => $share->share_code,
                'share_url'    => $shareUrl,
                'quiz_id'      => $quiz->quiz_id,
                'permission'   => $share->permission,
                'max_uses'     => $share->max_uses,
                'expires_at'   => $share->expires_at?->toIso8601String(),
                'shared_to'    => $sharedTo
                    ? ['id' => $sharedTo->id, 'name' => $sharedTo->name]
                    : null,
            ],
        ], 201);
    }

    // =========================================================
    // ACCÉDER À UN QUIZ VIA SHARE CODE
    // GET /api/v1/shared/{shareCode}
    // =========================================================
    public function accessShare(string $shareCode): JsonResponse
    {
        $share = QuizShare::where('share_code', strtoupper(trim($shareCode)))
                          ->with([
                              'quiz' => function ($q) {
                                  $q->with([
                                      'category:id,name,icon,color',
                                      'subcategory:id,name',
                                  ]);
                              },
                              'sharedByUser:id,name',
                          ])
                          ->first();

        if (!$share) {
            return response()->json([
                'success' => false,
                'message' => 'Code de partage invalide.',
            ], 404);
        }

        // Vérifier validité
        if (!$share->is_valid) {
            $reason = '';
            if (!$share->is_active)  $reason = 'Ce partage a été désactivé.';
            if ($share->is_expired)  $reason = 'Ce partage a expiré.';
            if ($share->is_maxed)    $reason = 'Nombre maximum d\'utilisations atteint.';

            return response()->json([
                'success' => false,
                'message' => $reason,
            ], 410);
        }

        $quiz = $share->quiz;

        if (!$quiz || $quiz->status !== 'published') {
            return response()->json([
                'success' => false,
                'message' => 'Ce quiz n\'est plus disponible.',
            ], 404);
        }

        // Incrémenter le compteur d'utilisations
        $share->incrementUseCount();

        return response()->json([
            'success' => true,
            'data'    => [
                'share_info' => [
                    'share_code'     => $share->share_code,
                    'permission'     => $share->permission,
                    'shared_by'      => $share->sharedByUser?->name ?? 'Anonyme',
                    'remaining_uses' => $share->remaining_uses,
                    'expires_at'     => $share->expires_at?->toIso8601String(),
                ],
                'quiz' => [
                    'quiz_id'     => $quiz->quiz_id,
                    'title'       => $quiz->title,
                    'description' => $quiz->description,
                    'category'    => $quiz->category?->name ?? 'Culture Générale',
                    'subcategory' => $quiz->subcategory?->name,
                    'difficulty'  => $quiz->difficulty,
                    'game_mode'   => $quiz->game_mode,
                    'language'    => $quiz->language,
                    'play_count'  => $quiz->play_count,
                    'question_count' => $quiz->questions()->count(),
                ],
            ],
        ]);
    }

    // =========================================================
    // DUPLIQUER UN QUIZ VIA SHARE CODE
    // POST /api/v1/shared/{shareCode}/duplicate
    // =========================================================
    public function duplicateFromShare(
        Request $request,
        string  $shareCode
    ): JsonResponse {
        $share = QuizShare::where('share_code', strtoupper(trim($shareCode)))
                          ->first();

        if (!$share || !$share->is_valid) {
            return response()->json([
                'success' => false,
                'message' => 'Code de partage invalide ou expiré.',
            ], 404);
        }

        // Vérifier la permission
        if (!in_array($share->permission, ['duplicate', 'edit'])) {
            return response()->json([
                'success' => false,
                'message' => 'Ce partage ne permet pas la duplication.',
            ], 403);
        }

        $originalQuiz = $share->quiz;

        if (!$originalQuiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz original introuvable.',
            ], 404);
        }

        DB::beginTransaction();
        try {
            // Créer la copie
            $newQuiz = Quiz::create([
                'title'          => $originalQuiz->title . ' (copie)',
                'description'    => $originalQuiz->description,
                'user_id'        => $request->user()->id,
                'category_id'    => $originalQuiz->category_id,
                'subcategory_id' => $originalQuiz->subcategory_id,
                'language'       => $originalQuiz->language,
                'difficulty'     => $originalQuiz->difficulty,
                'game_mode'      => $originalQuiz->game_mode,
                'is_public'      => false,
                'source'         => $originalQuiz->source,
                'status'         => 'draft',
            ]);

            // Copier toutes les questions et réponses
            foreach ($originalQuiz->questions()->with('answers')->get() as $q) {
                $newQuestion = Question::create([
                    'quiz_id'        => $newQuiz->id,
                    'round_number'   => $q->round_number,
                    'question_order' => $q->question_order,
                    'question_text'  => $q->question_text,
                    'media_type'     => $q->media_type,
                    'media_url'      => $q->media_url,
                    'difficulty'     => $q->difficulty,
                    'timer_seconds'  => $q->timer_seconds,
                    'explanation'    => $q->explanation,
                ]);

                foreach ($q->answers as $a) {
                    Answer::create([
                        'question_id' => $newQuestion->id,
                        'letter'      => $a->letter,
                        'answer_text' => $a->answer_text,
                        'is_correct'  => $a->is_correct,
                    ]);
                }
            }

            DB::commit();

            $share->incrementUseCount();

            return response()->json([
                'success' => true,
                'message' => 'Quiz dupliqué avec succès !',
                'data'    => [
                    'quiz_id'         => $newQuiz->quiz_id,
                    'title'           => $newQuiz->title,
                    'status'          => $newQuiz->status,
                    'questions_count' => $newQuiz->questions()->count(),
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // LISTER MES PARTAGES
    // GET /api/v1/my-shares
    // =========================================================
    public function myShares(Request $request): JsonResponse
    {
        $shares = QuizShare::where('shared_by', $request->user()->id)
            ->with([
                'quiz:id,quiz_id,title,status,play_count',
                'sharedToUser:id,name,email',
            ])
            ->latest()
            ->paginate($request->per_page ?? 10);

        $shares->getCollection()->transform(function ($share) {
            return [
                'id'             => $share->id,
                'share_code'     => $share->share_code,
                'permission'     => $share->permission,
                'max_uses'       => $share->max_uses,
                'use_count'      => $share->use_count,
                'remaining_uses' => $share->remaining_uses,
                'expires_at'     => $share->expires_at?->toIso8601String(),
                'is_active'      => $share->is_active,
                'is_valid'       => $share->is_valid,
                'is_expired'     => $share->is_expired,
                'quiz'           => $share->quiz
                    ? [
                        'quiz_id'    => $share->quiz->quiz_id,
                        'title'      => $share->quiz->title,
                        'status'     => $share->quiz->status,
                        'play_count' => $share->quiz->play_count,
                    ]
                    : null,
                'shared_to'      => $share->sharedToUser
                    ? [
                        'name'  => $share->sharedToUser->name,
                        'email' => $share->sharedToUser->email,
                    ]
                    : 'Public',
                'created_at'     => $share->created_at->toIso8601String(),
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => $shares,
        ]);
    }

    // =========================================================
    // LISTER LES QUIZ PARTAGÉS AVEC MOI
    // GET /api/v1/shared-with-me
    // =========================================================
    public function sharedWithMe(Request $request): JsonResponse
    {
        $shares = QuizShare::where('shared_to', $request->user()->id)
            ->valid()
            ->with([
                'quiz' => function ($q) {
                    $q->with([
                        'category:id,name,icon,color',
                        'subcategory:id,name',
                    ])->withCount('questions');
                },
                'sharedByUser:id,name',
            ])
            ->latest()
            ->paginate($request->per_page ?? 10);

        $shares->getCollection()->transform(function ($share) {
            return [
                'share_code' => $share->share_code,
                'permission' => $share->permission,
                'shared_by'  => $share->sharedByUser?->name ?? 'Anonyme',
                'expires_at' => $share->expires_at?->toIso8601String(),
                'quiz'       => $share->quiz
                    ? [
                        'quiz_id'        => $share->quiz->quiz_id,
                        'title'          => $share->quiz->title,
                        'category'       => $share->quiz->category?->name,
                        'subcategory'    => $share->quiz->subcategory?->name,
                        'difficulty'     => $share->quiz->difficulty,
                        'game_mode'      => $share->quiz->game_mode,
                        'question_count' => $share->quiz->questions_count,
                    ]
                    : null,
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => $shares,
        ]);
    }

    // =========================================================
    // DÉSACTIVER UN PARTAGE
    // DELETE /api/v1/shares/{shareCode}
    // =========================================================
    public function deleteShare(Request $request, string $shareCode): JsonResponse
    {
        $share = QuizShare::where('share_code', strtoupper(trim($shareCode)))
                          ->first();

        if (!$share) {
            return response()->json([
                'success' => false,
                'message' => 'Code de partage introuvable.',
            ], 404);
        }

        // Seul le propriétaire ou superadmin peut supprimer
        if ($share->shared_by !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $share->deactivate();

        return response()->json([
            'success' => true,
            'message' => 'Partage désactivé.',
        ]);
    }
}