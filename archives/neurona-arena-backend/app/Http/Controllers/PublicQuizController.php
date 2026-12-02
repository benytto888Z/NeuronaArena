<?php
// app/Http/Controllers/Api/PublicQuizController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicQuizController extends Controller
{
    // =========================================================
    // BIBLIOTHÈQUE DE QUIZ PUBLICS
    // GET /api/v1/library
    // =========================================================
    public function library(Request $request): JsonResponse
    {
        $query = Quiz::where('is_public', true)
                     ->where('status', 'published')
                     ->with([
                         'user:id,name',
                         'category:id,name,icon,color',
                         'subcategory:id,name',
                     ])
                     ->withCount('questions');

        // Filtre par catégorie
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Filtre par sous-catégorie
        if ($request->subcategory_id) {
            $query->where('subcategory_id', $request->subcategory_id);
        }

        // Filtre par difficulté
        if ($request->difficulty) {
            $query->where('difficulty', $request->difficulty);
        }

        // Filtre par mode de jeu
        if ($request->game_mode) {
            $query->whereIn('game_mode', [$request->game_mode, 'all']);
        }

        // Filtre par langue
        if ($request->language) {
            $query->where('language', $request->language);
        }

        // Recherche par titre
        if ($request->search) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        // Tri
        $sortBy = match ($request->sort_by) {
            'popular' => 'play_count',
            'newest'  => 'created_at',
            'title'   => 'title',
            default   => 'play_count',
        };
        $sortDir = $request->sort_dir === 'asc' ? 'asc' : 'desc';

        $quizzes = $query->orderBy($sortBy, $sortDir)
                         ->paginate($request->per_page ?? 12);

        // Transformer les résultats
        $quizzes->getCollection()->transform(function ($quiz) {
            return [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'description'    => $quiz->description,
                'author'         => $quiz->user?->name ?? 'Anonyme',
                'category'       => $quiz->category
                    ? [
                        'name'  => $quiz->category->name,
                        'icon'  => $quiz->category->icon,
                        'color' => $quiz->category->color,
                    ]
                    : null,
                'subcategory'    => $quiz->subcategory?->name,
                'difficulty'     => $quiz->difficulty,
                'game_mode'      => $quiz->game_mode,
                'language'       => $quiz->language,
                'question_count' => $quiz->questions_count,
                'play_count'     => $quiz->play_count,
                'created_at'     => $quiz->created_at->toIso8601String(),
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // CATÉGORIES AVEC COMPTEUR DE QUIZ
    // GET /api/v1/library/categories
    // =========================================================
    public function categories(): JsonResponse
    {
        $categories = Category::whereNull('parent_id')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->with(['children' => function ($q) {
                $q->where('is_active', true)
                  ->orderBy('sort_order')
                  ->orderBy('name')
                  ->withCount([
                      'quizzesAsSubcategory as quiz_count' => function ($q) {
                          $q->where('is_public', true)
                            ->where('status', 'published');
                      }
                  ]);
            }])
            ->withCount([
                'quizzes as quiz_count' => function ($q) {
                    $q->where('is_public', true)
                      ->where('status', 'published');
                }
            ])
            ->get()
            ->map(function ($cat) {
                // Total = quiz de la catégorie + quiz de ses sous-catégories
                $childrenCount = $cat->children->sum('quiz_count');

                return [
                    'id'          => $cat->id,
                    'name'        => $cat->name,
                    'slug'        => $cat->slug,
                    'icon'        => $cat->icon,
                    'color'       => $cat->color,
                    'quiz_count'  => $cat->quiz_count + $childrenCount,
                    'children'    => $cat->children->map(fn($sub) => [
                        'id'         => $sub->id,
                        'name'       => $sub->name,
                        'slug'       => $sub->slug,
                        'icon'       => $sub->icon,
                        'quiz_count' => $sub->quiz_count,
                    ]),
                ];
            });

        return response()->json([
            'success' => true,
            'data'    => $categories,
        ]);
    }

    // =========================================================
    // QUIZ POPULAIRES (TOP 10)
    // GET /api/v1/library/popular
    // =========================================================
    public function popular(): JsonResponse
    {
        $quizzes = Quiz::where('is_public', true)
            ->where('status', 'published')
            ->with([
                'user:id,name',
                'category:id,name,icon,color',
                'subcategory:id,name',
            ])
            ->withCount('questions')
            ->orderByDesc('play_count')
            ->take(10)
            ->get()
            ->map(fn($quiz) => [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'author'         => $quiz->user?->name,
                'category'       => $quiz->category?->name,
                'difficulty'     => $quiz->difficulty,
                'question_count' => $quiz->questions_count,
                'play_count'     => $quiz->play_count,
            ]);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // QUIZ RÉCENTS
    // GET /api/v1/library/recent
    // =========================================================
    public function recent(): JsonResponse
    {
        $quizzes = Quiz::where('is_public', true)
            ->where('status', 'published')
            ->with([
                'user:id,name',
                'category:id,name,icon,color',
                'subcategory:id,name',
            ])
            ->withCount('questions')
            ->latest()
            ->take(10)
            ->get()
            ->map(fn($quiz) => [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'author'         => $quiz->user?->name,
                'category'       => $quiz->category?->name,
                'difficulty'     => $quiz->difficulty,
                'question_count' => $quiz->questions_count,
                'play_count'     => $quiz->play_count,
                'created_at'     => $quiz->created_at->toIso8601String(),
            ]);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }
}