<?php
// database/migrations/2024_01_01_000005_create_quiz_shares_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_shares', function (Blueprint $table) {
            $table->id();

            // Quiz partagé
            $table->unsignedBigInteger('quiz_id');
            $table->foreign('quiz_id')
                  ->references('id')
                  ->on('quizzes')
                  ->onDelete('cascade');

            // Qui partage
            $table->unsignedBigInteger('shared_by');
            $table->foreign('shared_by')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            // À qui (nullable = lien public)
            $table->unsignedBigInteger('shared_to')->nullable();
            $table->foreign('shared_to')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            // Code de partage unique 8 caractères
            $table->string('share_code', 8)->unique();

            // Permissions
            $table->enum('permission', ['play', 'duplicate', 'edit'])
                  ->default('play')
                  ->comment('play=jouer seulement, duplicate=peut copier, edit=peut modifier');

            // Limites
            $table->integer('max_uses')
                  ->nullable()
                  ->comment('NULL = illimité');
            $table->integer('use_count')->default(0);

            // Expiration
            $table->timestamp('expires_at')->nullable();

            $table->boolean('is_active')->default(true);

            $table->timestamps();

            $table->index('share_code');
            $table->index(['quiz_id', 'is_active']);
            $table->index('shared_to');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_shares');
    }
};