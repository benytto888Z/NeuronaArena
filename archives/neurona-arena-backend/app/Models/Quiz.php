<?php
// app/Models/Quiz.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Quiz extends Model
{
    protected $fillable = [
        'quiz_id',
        'title',
        'description',
        'user_id',
        'category_id',
        'subcategory_id',
        'language',
        'source',
        'status',
        'difficulty',
        'game_mode',
        'is_public',
        'play_count',
        'deepseek_prompt',
    ];

    protected $casts = [
        'is_public'  => 'boolean',
        'play_count' => 'integer',
    ];

        // =========================================================
    // ROUTE MODEL BINDING PERSONNALISÉ
    // Permet d'utiliser quiz_id dans les routes au lieu de id
    // GET /api/v1/quizzes/NASP1026SWKN → cherche par quiz_id
    // =========================================================
    public function getRouteKeyName(): string
    {
        return 'quiz_id';
    }

    // =========================================================
    // BOOT : génération automatique du quiz_id
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Quiz $quiz) {
            if (empty($quiz->quiz_id)) {
                $quiz->quiz_id = self::generateQuizId($quiz);
            }
        });
    }

    /**
     * Génère un Quiz ID unique de 12 caractères
     * Format : NA + [2 lettres catégorie] + [4 chiffres] + [4 alphanum]
     * Exemple : NASP4521KX9B
     *
     * Caractères autorisés : A-Z 2-9 (exclusion 0/O, 1/I/L pour éviter confusion)
     */
    public static function generateQuizId(?Quiz $quiz = null): string
    {
        // Caractères sans ambiguïté
        $safeChars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
        $safeAlpha = 'ABCDEFGHJKMNPQRSTUVWXYZ';
        $safeNums  = '0123456789';

        do {
            // Préfixe fixe Neurona Arena
            $prefix = 'NA';

            // 2 lettres de la catégorie (ou aléatoires si pas de catégorie)
            if ($quiz && $quiz->category_id) {
                $category = Category::find($quiz->category_id);
                $catPrefix = $category
                    ? strtoupper(substr(preg_replace('/[^A-Z]/i', '', $category->name), 0, 2))
                    : substr(str_shuffle($safeAlpha), 0, 2);
                $catPrefix = str_pad($catPrefix, 2, 'X');
            } else {
                $catPrefix = substr(str_shuffle($safeAlpha), 0, 2);
            }

            // 4 chiffres aléatoires
            $numbers = '';
            for ($i = 0; $i < 4; $i++) {
                $numbers .= $safeNums[random_int(0, 9)];
            }

            // 4 caractères alphanumériques
            $suffix = '';
            for ($i = 0; $i < 4; $i++) {
                $suffix .= $safeChars[random_int(0, strlen($safeChars) - 1)];
            }

            $quizId = $prefix . $catPrefix . $numbers . $suffix;

        } while (self::where('quiz_id', $quizId)->exists()); // Garantie unicité

        return $quizId;
    }


    // =========================================================
    // RELATIONS
    // =========================================================

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function subcategory(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'subcategory_id');
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class)
                    ->orderBy('round_number')
                    ->orderBy('question_order');
    }

    /**
     * Questions d'un round spécifique
     */
    public function questionsForRound(int $round): HasMany
    {
        return $this->hasMany(Question::class)
                    ->where('round_number', $round)
                    ->orderBy('question_order');
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopePublic($query)
    {
        return $query->where('is_public', true);
    }

    public function scopeForUser($query, int $userId)
    {
        return $query->where('user_id', $userId);
    }

    public function scopeByCategory($query, int $categoryId)
    {
        return $query->where('category_id', $categoryId);
    }

    public function scopeBySubcategory($query, int $subcategoryId)
    {
        return $query->where('subcategory_id', $subcategoryId);
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    /**
     * Nom complet de la catégorie : "Sport > Football"
     */
    public function getCategoryFullNameAttribute(): string
    {
        if ($this->subcategory) {
            return ($this->category?->name ?? '') . ' > ' . $this->subcategory->name;
        }
        return $this->category?->name ?? 'Culture Générale';
    }

    /**
     * Nombre de questions par round
     */
    public function getQuestionsCountByRoundAttribute(): array
    {
        return $this->questions()
                    ->selectRaw('round_number, COUNT(*) as count')
                    ->groupBy('round_number')
                    ->pluck('count', 'round_number')
                    ->toArray();
    }

    /**
     * Le quiz est-il complet (4 rounds avec assez de questions) ?
     */
public function getIsCompleteAttribute(): bool
{
    $mode     = $this->game_mode === 'all' ? '3_players' : $this->game_mode;
    $required = [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
    ];

    $config = $required[$mode] ?? $required['3_players'];
    $counts = $this->questions
                   ->groupBy('round_number')
                   ->map->count();

    for ($r = 1; $r <= 4; $r++) {
        if (($counts->get($r, 0)) < $config[$r]) {
            return false;
        }
    }

    return true;
}

    // =========================================================
    // MÉTHODES MÉTIER
    // =========================================================

    /**
     * Incrémenter le compteur de parties jouées
     */
    public function incrementPlayCount(): void
    {
        $this->increment('play_count');
    }

    /**
     * Publier le quiz
     */
    public function publish(): bool
    {
        if (!$this->is_complete) {
            return false;
        }
        $this->update(['status' => 'published']);
        return true;
    }

    
    /**
     * Partages de ce quiz
     */
    public function shares(): HasMany
    {
        return $this->hasMany(QuizShare::class);
    }

    /**
     * Partages actifs et valides
     */
    public function activeShares(): HasMany
    {
        return $this->hasMany(QuizShare::class)
                    ->where('is_active', true)
                    ->where(function ($q) {
                        $q->whereNull('expires_at')
                          ->orWhere('expires_at', '>', now());
                    });
    }


}