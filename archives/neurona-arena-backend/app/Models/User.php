<?php
// app/Models/User.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed',
    ];

    // =========================================================
    // RELATIONS
    // =========================================================

    /**
     * Tous les quiz de cet utilisateur
     */
    public function quizzes(): HasMany
    {
        return $this->hasMany(Quiz::class)->latest();
    }

    /**
     * Quiz publiés de cet utilisateur
     */
    public function publishedQuizzes(): HasMany
    {
        return $this->hasMany(Quiz::class)
                    ->where('status', 'published');
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    public function getIsAdminAttribute(): bool
    {
        return $this->role === 'admin';
    }

    /**
     * Statistiques dashboard
     */
    public function getDashboardStatsAttribute(): array
    {
        return [
            'total_quizzes'     => $this->quizzes()->count(),
            'published_quizzes' => $this->quizzes()->published()->count(),
            'draft_quizzes'     => $this->quizzes()->where('status', 'draft')->count(),
            'total_plays'       => $this->quizzes()->sum('play_count'),
            'public_quizzes'    => $this->quizzes()->where('is_public', true)->count(),
        ];
    }
}