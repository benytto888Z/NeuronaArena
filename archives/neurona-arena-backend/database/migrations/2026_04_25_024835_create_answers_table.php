<?php
// database/migrations/2024_01_01_000004_create_answers_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('answers', function (Blueprint $table) {
            $table->id();

            $table->foreignId('question_id')
                  ->constrained()
                  ->onDelete('cascade');

            // Lettre de la réponse : A, B, C ou D
            $table->char('letter', 1)
                  ->comment('A, B, C ou D');

            $table->text('answer_text');

            $table->boolean('is_correct')->default(false);

            $table->timestamps();

            // Unicité : une seule lettre par question
            $table->unique(['question_id', 'letter']);
            $table->index('question_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('answers');
    }
};