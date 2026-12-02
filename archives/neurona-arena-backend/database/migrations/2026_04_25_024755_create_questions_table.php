<?php

// database/migrations/2024_01_01_000003_create_questions_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
            $table->id();

            $table->foreignId('quiz_id')
                ->constrained()
                ->onDelete('cascade');

            // Round 1=Sélection, 2=Face à Face, 3=Défi, 4=Finale
            $table->unsignedTinyInteger('round_number')
                ->comment('1, 2, 3 ou 4');

            $table->unsignedSmallInteger('question_order')
                ->default(0)
                ->comment('Ordre dans le round');

            $table->json('hints')->nullable()
                ->comment('Indices progressifs pour la question');
            // Exemple :
            /*["Indice 1 : C'est un pays d'Amérique du Sud",
             "Indice 2 : Sa capitale est Buenos Aires"]*/

            $table->text('question_text');

            $table->enum('media_type', ['none', 'image', 'audio'])
                ->default('none');

            $table->string('media_url')
                ->nullable()
                ->comment('URL image ou audio');

            $table->enum('difficulty', ['easy', 'medium', 'hard'])
                ->default('medium');

            $table->unsignedSmallInteger('timer_seconds')
                ->default(15)
                ->comment('Timer spécifique à cette question');

            $table->text('explanation')
                ->nullable()
                ->comment('Explication de la bonne réponse');

            $table->timestamps();

            $table->index(['quiz_id', 'round_number', 'question_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
