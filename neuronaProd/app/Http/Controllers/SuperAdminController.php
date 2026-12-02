<?php


namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Storage;

class SuperAdminController extends Controller
{
    // =========================================================
    // DASHBOARD SUPERADMIN
    // =========================================================
    public function dashboard(): JsonResponse
    {
        $stats = [
            'total_users'      => User::where('role', 'user')->count(),
            'active_users'     => User::where('role', 'user')->where('is_active', true)->count(),
            'inactive_users'   => User::where('role', 'user')->where('is_active', false)->count(),
            'total_quizzes'    => Quiz::count(),
            'published_quizzes'=> Quiz::where('status', 'published')->count(),
            'draft_quizzes'    => Quiz::where('status', 'draft')->count(),
            'deepseek_quizzes' => Quiz::where('source', 'deepseek')->count(),
            'manual_quizzes'   => Quiz::where('source', 'manual')->count(),
            'total_plays'      => Quiz::sum('play_count'),
        ];

        $recentUsers = User::where('role', 'user')
                           ->latest()
                           ->take(5)
                           ->get(['id', 'name', 'email', 'is_active', 'created_at']);

        $recentQuizzes = Quiz::with(['user:id,name', 'category:id,name'])
                             ->latest()
                             ->take(5)
                             ->get(['id', 'quiz_id', 'title', 'user_id',
                                    'category_id', 'status', 'play_count', 'created_at']);

        return response()->json([
            'success' => true,
            'data'    => [
                'stats'          => $stats,
                'recent_users'   => $recentUsers,
                'recent_quizzes' => $recentQuizzes,
            ],
        ]);
    }

    // =========================================================
    // LISTE TOUS LES UTILISATEURS
    // =========================================================
    public function listUsers(Request $request): JsonResponse
    {
        $query = User::where('role', 'user');

        // Recherche
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%");
            });
        }

        // Filtre actif/inactif
        if ($request->has('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $users = $query->withCount('quizzes')
                       ->latest()
                       ->paginate($request->per_page ?? 15);

        return response()->json([
            'success' => true,
            'data'    => $users,
        ]);
    }

    // =========================================================
    // VOIR UN UTILISATEUR + SES QUIZ
    // =========================================================
    public function showUser(User $user): JsonResponse
    {
        // Empêcher de voir les autres superadmins
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Action non autorisée sur ce compte.',
            ], 403);
        }

        $user->loadCount('quizzes');
        $quizzes = Quiz::where('user_id', $user->id)
                       ->with(['category:id,name', 'subcategory:id,name'])
                       ->withCount('questions')
                       ->latest()
                       ->paginate(10);

        return response()->json([
            'success' => true,
            'data'    => [
                'user'   => array_merge($user->toArray(), [
                    'stats' => $user->dashboard_stats,
                ]),
                'quizzes' => $quizzes,
            ],
        ]);
    }

    // =========================================================
    // MODIFIER UN UTILISATEUR
    // =========================================================
    public function updateUser(Request $request, User $user): JsonResponse
    {
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de modifier un SuperAdmin.',
            ], 403);
        }

        $validated = $request->validate([
            'name'      => 'sometimes|string|max:255',
            'email'     => ['sometimes', 'email', Rule::unique('users')->ignore($user->id)],
            'password'  => 'sometimes|string|min:8',
            'is_active' => 'sometimes|boolean',
        ]);

        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);

        // Si désactivé, révoquer ses tokens
        if (isset($validated['is_active']) && !$validated['is_active']) {
            $user->tokens()->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Utilisateur mis à jour.',
            'data'    => ['user' => $user->fresh()],
        ]);
    }

    // =========================================================
    // SUPPRIMER UN UTILISATEUR (+ ses quiz en cascade)
    // =========================================================
    public function deleteUser(User $user): JsonResponse
    {
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de supprimer un SuperAdmin.',
            ], 403);
        }

        // Révoquer les tokens
        $user->tokens()->delete();

        // Supprimer (cascade sur les quiz grâce à onDelete('cascade'))
        $userName = $user->name;
        $quizCount = $user->quizzes()->count();
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => "Utilisateur '{$userName}' et ses {$quizCount} quiz supprimés.",
        ]);
    }

    // =========================================================
    // ACTIVER / DÉSACTIVER UN UTILISATEUR
    // =========================================================
    public function toggleUserStatus(User $user): JsonResponse
    {
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Action non autorisée sur un SuperAdmin.',
            ], 403);
        }

        $user->update(['is_active' => !$user->is_active]);

        // Si désactivé, révoquer ses tokens
        if (!$user->is_active) {
            $user->tokens()->delete();
        }

        $status = $user->is_active ? 'activé' : 'désactivé';

        return response()->json([
            'success' => true,
            'message' => "Compte de {$user->name} {$status}.",
            'data'    => ['is_active' => $user->is_active],
        ]);
    }

    // =========================================================
    // LISTE TOUS LES QUIZ (tous les utilisateurs)
    // =========================================================
    public function listAllQuizzes(Request $request): JsonResponse
    {
        $query = Quiz::with([
            'user:id,name,email',
            'category:id,name',
            'subcategory:id,name',
        ])->withCount('questions');

        // Filtres
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('quiz_id', 'like', "%{$request->search}%");
            });
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->user_id) {
            $query->where('user_id', $request->user_id);
        }

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->source) {
            $query->where('source', $request->source);
        }

        $quizzes = $query->latest()->paginate($request->per_page ?? 15);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // MODIFIER UN QUIZ (n'importe quel utilisateur)
    // =========================================================
    public function updateQuiz(Request $request, Quiz $quiz): JsonResponse
    {
        $validated = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'description'    => 'sometimes|nullable|string',
            'status'         => 'sometimes|in:draft,published,archived',
            'is_public'      => 'sometimes|boolean',
            'difficulty'     => 'sometimes|in:easy,medium,hard,mixed',
            'category_id'    => 'sometimes|nullable|exists:categories,id',
            'subcategory_id' => 'sometimes|nullable|exists:categories,id',
        ]);

        $quiz->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Quiz mis à jour par SuperAdmin.',
            'data'    => ['quiz' => $quiz->fresh(['user', 'category', 'subcategory'])],
        ]);
    }

    // =========================================================
    // SUPPRIMER UN QUIZ (n'importe quel utilisateur)
    // =========================================================
    public function deleteQuiz(Quiz $quiz): JsonResponse
    {
        $quizTitle = $quiz->title;
        $quizId    = $quiz->quiz_id;

        // Supprimer médias si existants
        $this->deleteQuizMedia($quiz);

        $quiz->delete();

        return response()->json([
            'success' => true,
            'message' => "Quiz '{$quizTitle}' ({$quizId}) supprimé.",
        ]);
    }

    // =========================================================
    // HELPER : Supprimer médias d'un quiz
    // =========================================================
    private function deleteQuizMedia(Quiz $quiz): void
    {
        foreach ($quiz->questions as $question) {
            if ($question->media_url) {
                $path = str_replace('/storage/', '', $question->media_url);
                Storage::disk('public')->delete($path);
            }
        }
    }
}