<?php
// app/Http/Controllers/CategoryController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    // =========================================================
    // LISTE TOUTES LES CATÉGORIES RACINES + LEURS ENFANTS
    // GET /api/v1/categories
    // Public - utilisé par Neurona Arena pour sélection thème
    // =========================================================
    public function index(): JsonResponse
    {
        $categories = Category::whereNull('parent_id')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->with(['children' => function ($q) {
                $q->where('is_active', true)
                  ->orderBy('sort_order')
                  ->orderBy('name')
                  ->withCount('quizzes');
            }])
            ->withCount('quizzes')
            ->get()
            ->map(function ($cat) {
                return [
                    'id'          => $cat->id,
                    'name'        => $cat->name,
                    'slug'        => $cat->slug,
                    'icon'        => $cat->icon,
                    'color'       => $cat->color,
                    'description' => $cat->description,
                    'quiz_count'  => $cat->quizzes_count,
                    'children'    => $cat->children->map(function ($child) {
                        return [
                            'id'         => $child->id,
                            'name'       => $child->name,
                            'slug'       => $child->slug,
                            'icon'       => $child->icon,
                            'color'      => $child->color,
                            'quiz_count' => $child->quizzes_count,
                            'parent_id'  => $child->parent_id,
                        ];
                    }),
                ];
            });

        return response()->json([
            'success' => true,
            'data'    => $categories,
        ]);
    }

    // =========================================================
    // VOIR UNE CATÉGORIE
    // GET /api/v1/categories/{category}
    // =========================================================
    public function show(Category $category): JsonResponse
    {
        $category->load(['children' => function ($q) {
            $q->where('is_active', true)->orderBy('name');
        }, 'parent']);

        $category->loadCount('quizzes');

        return response()->json([
            'success' => true,
            'data'    => [
                'id'           => $category->id,
                'name'         => $category->name,
                'slug'         => $category->slug,
                'icon'         => $category->icon,
                'color'        => $category->color,
                'description'  => $category->description,
                'is_active'    => $category->is_active,
                'sort_order'   => $category->sort_order,
                'parent_id'    => $category->parent_id,
                'parent'       => $category->parent
                    ? ['id' => $category->parent->id, 'name' => $category->parent->name]
                    : null,
                'is_root'      => $category->is_root,
                'quiz_count'   => $category->quizzes_count,
                'children'     => $category->children,
            ],
        ]);
    }

    // =========================================================
    // SOUS-CATÉGORIES D'UNE CATÉGORIE
    // GET /api/v1/categories/{category}/subcategories
    // Public
    // =========================================================
    public function subcategories(Category $category): JsonResponse
    {
        // Vérifier que c'est bien une catégorie racine
        if (!$category->is_root) {
            return response()->json([
                'success' => false,
                'message' => 'Cette catégorie est déjà une sous-catégorie.',
            ], 422);
        }

        $subcategories = Category::where('parent_id', $category->id)
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->withCount('quizzes')
            ->get()
            ->map(fn($sub) => [
                'id'         => $sub->id,
                'name'       => $sub->name,
                'slug'       => $sub->slug,
                'icon'       => $sub->icon,
                'color'      => $sub->color,
                'quiz_count' => $sub->quizzes_count,
                'parent_id'  => $sub->parent_id,
            ]);

        return response()->json([
            'success'  => true,
            'category' => ['id' => $category->id, 'name' => $category->name],
            'data'     => $subcategories,
        ]);
    }

    // =========================================================
    // CRÉER UNE CATÉGORIE
    // POST /api/v1/admin/categories
    // SuperAdmin uniquement
    // =========================================================
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:100|unique:categories,name',
            'description' => 'nullable|string|max:500',
            'icon'        => 'nullable|string|max:10',
            'color'       => 'nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'parent_id'   => 'nullable|exists:categories,id',
            'sort_order'  => 'nullable|integer|min:0',
            'is_active'   => 'nullable|boolean',
        ], [
            'name.required' => 'Le nom de la catégorie est obligatoire.',
            'name.unique'   => 'Cette catégorie existe déjà.',
            'parent_id.exists' => 'La catégorie parente n\'existe pas.',
            'color.regex'   => 'La couleur doit être au format hexadécimal (#RRGGBB).',
        ]);

        // Vérifier max 2 niveaux : si parent_id fourni,
        // le parent NE DOIT PAS lui-même avoir un parent
        if (!empty($validated['parent_id'])) {
            $parent = Category::find($validated['parent_id']);
            if ($parent && !is_null($parent->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Maximum 2 niveaux autorisés (Catégorie > Sous-catégorie).',
                ], 422);
            }
        }

        // Générer le slug
        $slug = Str::slug($validated['name']);
        $originalSlug = $slug;
        $counter = 1;
        while (Category::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter++;
        }

        $category = Category::create([
            'name'        => $validated['name'],
            'slug'        => $slug,
            'description' => $validated['description'] ?? null,
            'icon'        => $validated['icon'] ?? null,
            'color'       => $validated['color'] ?? '#6C63FF',
            'parent_id'   => $validated['parent_id'] ?? null,
            'sort_order'  => $validated['sort_order'] ?? 0,
            'is_active'   => $validated['is_active'] ?? true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Catégorie créée avec succès.',
            'data'    => $category,
        ], 201);
    }

    // =========================================================
    // MODIFIER UNE CATÉGORIE
    // PUT /api/v1/admin/categories/{category}
    // SuperAdmin uniquement
    // =========================================================
    public function update(Request $request, Category $category): JsonResponse
    {
        $validated = $request->validate([
            'name'        => 'sometimes|string|max:100|unique:categories,name,' . $category->id,
            'description' => 'nullable|string|max:500',
            'icon'        => 'nullable|string|max:10',
            'color'       => 'nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'parent_id'   => 'nullable|exists:categories,id',
            'sort_order'  => 'nullable|integer|min:0',
            'is_active'   => 'nullable|boolean',
        ]);

        // Vérifier max 2 niveaux
        if (!empty($validated['parent_id'])) {
            // Ne peut pas être son propre parent
            if ($validated['parent_id'] == $category->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Une catégorie ne peut pas être son propre parent.',
                ], 422);
            }

            $parent = Category::find($validated['parent_id']);
            if ($parent && !is_null($parent->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Maximum 2 niveaux autorisés.',
                ], 422);
            }
        }

        // Régénérer le slug si le nom change
        if (isset($validated['name']) && $validated['name'] !== $category->name) {
            $slug = Str::slug($validated['name']);
            $originalSlug = $slug;
            $counter = 1;
            while (Category::where('slug', $slug)->where('id', '!=', $category->id)->exists()) {
                $slug = $originalSlug . '-' . $counter++;
            }
            $validated['slug'] = $slug;
        }

        $category->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Catégorie mise à jour.',
            'data'    => $category->fresh(['children', 'parent']),
        ]);
    }

    // =========================================================
    // SUPPRIMER UNE CATÉGORIE
    // DELETE /api/v1/admin/categories/{category}
    // SuperAdmin uniquement
    // =========================================================
    public function destroy(Category $category): JsonResponse
    {
        // Vérifier si des quiz utilisent cette catégorie
        $quizCount = \App\Models\Quiz::where('category_id', $category->id)
                        ->orWhere('subcategory_id', $category->id)
                        ->count();

        if ($quizCount > 0) {
            return response()->json([
                'success' => false,
                'message' => "Impossible de supprimer : {$quizCount} quiz utilisent cette catégorie.",
                'quiz_count' => $quizCount,
            ], 422);
        }

        $name = $category->name;
        $category->delete(); // Supprime aussi les sous-catégories (cascade)

        return response()->json([
            'success' => true,
            'message' => "Catégorie '{$name}' supprimée.",
        ]);
    }
}