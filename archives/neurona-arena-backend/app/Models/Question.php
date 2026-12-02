<?php
// app/Models/Question.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Question extends Model
{
    protected $fillable = [
        'quiz_id',
        'round_number',
        'question_order',
        'question_text',
        'media_type',
        'media_url',
        'difficulty',
        'timer_seconds',
        'explanation',
    ];

    protected $casts = [
        'round_number'    => 'integer',
        'question_order'  => 'integer',
        'timer_seconds'   => 'integer',
    ];

    // Noms des rounds pour affichage
    const ROUND_NAMES = [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ];

    // Timer par défaut selon le round
    const DEFAULT_TIMERS = [
        1 => 15,
        2 => 8,
        3 => 12,
        4 => 15,
    ];

    // =========================================================
    // RELATIONS
    // =========================================================

    public function quiz(): BelongsTo
    {
        return $this->belongsTo(Quiz::class);
    }

    public function answers(): HasMany
    {
        return $this->hasMany(Answer::class)
                    ->orderBy('letter');
    }

    public function correctAnswer(): HasMany
    {
        return $this->hasMany(Answer::class)
                    ->where('is_correct', true);
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopeForRound($query, int $round)
    {
        return $query->where('round_number', $round);
    }

    public function scopeWithAnswers($query)
    {
        return $query->with('answers');
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    public function getRoundNameAttribute(): string
    {
        return self::ROUND_NAMES[$this->round_number] ?? 'Round ' . $this->round_number;
    }

    public function getHasMediaAttribute(): bool
    {
        return $this->media_type !== 'none' && !empty($this->media_url);
    }
}