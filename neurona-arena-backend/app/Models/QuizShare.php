<?php
// app/Models/QuizShare.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class QuizShare extends Model
{
    protected $fillable = [
        'quiz_id',
        'shared_by',
        'shared_to',
        'share_code',
        'permission',
        'max_uses',
        'use_count',
        'expires_at',
        'is_active',
    ];

    protected $casts = [
        'is_active'  => 'boolean',
        'max_uses'   => 'integer',
        'use_count'  => 'integer',
        'expires_at' => 'datetime',
    ];

    // =========================================================
    // BOOT : générer share_code automatiquement
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (QuizShare $share) {
            if (empty($share->share_code)) {
                $share->share_code = self::generateShareCode();
            }
        });
    }

    // =========================================================
    // GÉNÉRER UN CODE DE PARTAGE UNIQUE 8 CARACTÈRES
    // =========================================================
    public static function generateShareCode(): string
    {
        $chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

        do {
            $code = '';
            for ($i = 0; $i < 8; $i++) {
                $code .= $chars[random_int(0, strlen($chars) - 1)];
            }
        } while (self::where('share_code', $code)->exists());

        return $code;
    }

    // =========================================================
    // RELATIONS
    // =========================================================

    public function quiz(): BelongsTo
    {
        return $this->belongsTo(Quiz::class);
    }

    public function sharedByUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'shared_by');
    }

    public function sharedToUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'shared_to');
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeValid($query)
    {
        return $query->active()
                     ->where(function ($q) {
                         $q->whereNull('expires_at')
                           ->orWhere('expires_at', '>', now());
                     })
                     ->where(function ($q) {
                         $q->whereNull('max_uses')
                           ->orWhereRaw('use_count < max_uses');
                     });
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    public function getIsExpiredAttribute(): bool
    {
        if (is_null($this->expires_at)) {
            return false;
        }
        return $this->expires_at->isPast();
    }

    public function getIsMaxedAttribute(): bool
    {
        if (is_null($this->max_uses)) {
            return false;
        }
        return $this->use_count >= $this->max_uses;
    }

    public function getIsValidAttribute(): bool
    {
        return $this->is_active
            && !$this->is_expired
            && !$this->is_maxed;
    }

    public function getRemainingUsesAttribute(): ?int
    {
        if (is_null($this->max_uses)) {
            return null; // Illimité
        }
        return max(0, $this->max_uses - $this->use_count);
    }

    // =========================================================
    // MÉTHODES
    // =========================================================

    public function incrementUseCount(): void
    {
        $this->increment('use_count');
    }

    public function deactivate(): void
    {
        $this->update(['is_active' => false]);
    }
}











































Il y a d'abord ceci :  Étape 4 – CRUD Catégories et Sous-catégories (réservé SuperAdmin)



    "game_mode": "4_players",
    "category_id": 1,
    "subcategory_id": 71,
    "language": "fr",
    "difficulty": "moyen",
    "title": "Le monde animal",
    "description": "la vie des animaux"



