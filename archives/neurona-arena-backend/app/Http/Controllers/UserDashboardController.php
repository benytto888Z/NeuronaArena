<?php


namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserDashboardController extends Controller
{
    // =========================================================
    // DASHBOARD UTILISATEUR CONNECTÉ
    // =========================================================
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $stats = $user->dashboard_stats;

        $recentQuizzes = Quiz::where('user_id', $user->id)
                             ->with(['category:id,name,icon,color',
                                     'subcategory:id,name'])
                             ->withCount('questions')
                             ->latest()
                             ->take(5)
                             ->get();

        return response()->json([
            'success' => true,
            'data'    => [
                'user'           => [
                    'id'    => $user->id,
                    'name'  => $user->name,
                    'email' => $user->email,
                    'role'  => $user->role,
                ],
                'stats'          => $stats,
                'recent_quizzes' => $recentQuizzes,
            ],
        ]);
    }

    // =========================================================
    // LISTE DES QUIZ DE L'UTILISATEUR CONNECTÉ
    // =========================================================
    public function myQuizzes(Request $request): JsonResponse
    {
        $user  = $request->user();
        $query = Quiz::where('user_id', $user->id)
                     ->with(['category:id,name,icon,color',
                             'subcategory:id,name'])
                     ->withCount('questions');

        // Recherche par titre ou quiz_id
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('quiz_id', $request->search);
            });
        }

        // Filtre par statut
        if ($request->status) {
            $query->where('status', $request->status);
        }

        // Filtre par catégorie
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Tri
        $sortBy  = $request->sort_by ?? 'created_at';
        $sortDir = $request->sort_dir ?? 'desc';
        $query->orderBy($sortBy, $sortDir);

        $quizzes = $query->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }
}