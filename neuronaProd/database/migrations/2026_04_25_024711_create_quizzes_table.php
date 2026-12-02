<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quizzes', function (Blueprint $table) {
            $table->id();

            // =====================================================
            // QUIZ_ID : identifiant public 12 caractères
            // Format : NASP4521KX9B
            // C'est CE code que l'utilisateur tape dans Neurona Arena
            // =====================================================
            $table->string('quiz_id', 12)
                ->unique()
                ->comment('Code public 12 chars ex: NASP4521KX9B');

            $table->string('title');
            $table->text('description')->nullable();
            $table->json('rounds_config')->nullable()
                ->comment('Config personnalisée des rounds');
            // Exemple de valeur :// Si null → utiliser la config par défaut
            /*{
              "round1": {"count": 9, "timer": 15, "enabled": true},
              "round2": {"count": 8, "timer": 8,  "enabled": true},
              "round3": {"count": 6, "timer": 12, "enabled": true},
              "round4": {"count": 5, "timer": 15, "enabled": true}
            }*/

            // Propriétaire du quiz
            $table->foreignId('user_id')
                ->constrained()
                ->onDelete('cascade');

            // =====================================================
            // Catégorie et sous-catégorie
            // category_id    → toujours une catégorie RACINE (parent_id = NULL)
            // subcategory_id → une catégorie ENFANT (parent_id = category_id)
            // Les deux sont optionnels (Culture Générale = pas de catégorie)
            // =====================================================
            $table->foreignId('category_id')
                ->nullable()
                ->constrained('categories')
                ->onDelete('set null')
                ->comment('Catégorie racine');

            $table->foreignId('subcategory_id')
                ->nullable()
                ->constrained('categories')
                ->onDelete('set null')
                ->comment('Sous-catégorie (enfant de category_id)');

            $table->string('language', 5)->default('fr');

            $table->enum('source', ['manual', 'deepseek'])
                ->default('manual')
                ->comment('Créé manuellement ou généré par DeepSeek');

            $table->enum('status', ['draft', 'published', 'archived'])
                ->default('draft');

            $table->enum('difficulty', ['easy', 'medium', 'hard', 'mixed'])
                ->default('mixed');

            // Mode jeu pour lequel ce quiz est optimisé
            $table->enum('game_mode', [
                '1_player',
                '2_players',
                '3_players',
                '4_players', // ← Ajouter
                'all',
            ])->default('all');

            $table->boolean('is_public')
                ->default(false)
                ->comment('Visible dans la bibliothèque publique');

            $table->integer('play_count')->default(0);

            // Prompt DeepSeek utilisé (pour référence et re-génération)
            $table->text('deepseek_prompt')->nullable();

            $table->timestamps();

            // Index
            $table->index('quiz_id');
            $table->index(['user_id', 'status']);
            $table->index(['category_id', 'subcategory_id']);
            $table->index(['is_public', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quizzes');
    }
};
