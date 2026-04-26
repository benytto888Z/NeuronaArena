<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon')->nullable()->comment('Nom icône Material ou emoji');
            $table->string('color', 7)->default('#6C63FF')->comment('Couleur hex');
            
            // Clé pour les sous-catégories
            // NULL = catégorie racine
            // integer = sous-catégorie (pointe vers la catégorie parente)
            $table->unsignedBigInteger('parent_id')
                  ->nullable()
                  ->comment('NULL=categorie racine, sinon=sous-categorie');

            $table->foreign('parent_id')
                  ->references('id')
                  ->on('categories')
                  ->onDelete('cascade');

            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();

            // Index pour requêtes fréquentes
            $table->index('parent_id');
            $table->index(['parent_id', 'is_active']);
            $table->index('slug');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};