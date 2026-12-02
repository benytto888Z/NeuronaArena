<?php
// app/Models/Answer.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Answer extends Model
{
    protected $fillable = [
        'question_id',
        'letter',
        'answer_text',
        'is_correct',
    ];

    protected $casts = [
        'is_correct' => 'boolean',
    ];

    // =========================================================
    // RELATIONS
    // =========================================================

    public function question(): BelongsTo
    {
        return $this->belongsTo(Question::class);
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopeCorrect($query)
    {
        return $query->where('is_correct', true);
    }
}