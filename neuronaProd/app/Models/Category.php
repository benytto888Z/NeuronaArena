<?php
// app/Models/Category.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Category extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'color',
        'parent_id',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    // =========================================================
    // BOOT : auto-génération du slug
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Category $category) {
            if (empty($category->slug)) {
                $category->slug = Str::slug($category->name);
            }
        });
    }

    // =========================================================
    // RELATIONS
    // =========================================================

    /**
     * Catégorie parente (NULL si catégorie racine)
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    /**
     * Sous-catégories de cette catégorie
     */
    public function children(): HasMany
    {
        return $this->hasMany(Category::class, 'parent_id')
                    ->orderBy('sort_order')
                    ->orderBy('name');
    }

    /**
     * Quiz ayant cette catégorie comme catégorie principale
     */
    public function quizzes(): HasMany
    {
        return $this->hasMany(Quiz::class, 'category_id');
    }

    /**
     * Quiz ayant cette catégorie comme sous-catégorie
     */
    public function quizzesAsSubcategory(): HasMany
    {
        return $this->hasMany(Quiz::class, 'subcategory_id');
    }

    // =========================================================
    // SCOPES
    // =========================================================

    /**
     * Uniquement les catégories racines (sans parent)
     */
    public function scopeRoots($query)
    {
        return $query->whereNull('parent_id');
    }

    /**
     * Uniquement les sous-catégories
     */
    public function scopeChildren($query)
    {
        return $query->whereNotNull('parent_id');
    }

    /**
     * Uniquement les catégories actives
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Catégories avec leurs sous-catégories
     */
    public function scopeWithChildren($query)
    {
        return $query->with(['children' => function ($q) {
            $q->active()->orderBy('sort_order');
        }]);
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    /**
     * Vérifie si c'est une catégorie racine
     */
    public function getIsRootAttribute(): bool
    {
        return is_null($this->parent_id);
    }

    /**
     * Vérifie si c'est une sous-catégorie
     */
    public function getIsSubcategoryAttribute(): bool
    {
        return !is_null($this->parent_id);
    }

    /**
     * Nom complet : "Sport > Football"
     */
    public function getFullNameAttribute(): string
    {
        if ($this->parent) {
            return $this->parent->name . ' > ' . $this->name;
        }
        return $this->name;
    }
}