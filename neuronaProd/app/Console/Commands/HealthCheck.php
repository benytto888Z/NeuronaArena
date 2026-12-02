<?php
// app/Console/Commands/HealthCheck.php

namespace App\Console\Commands;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class HealthCheck extends Command
{
    protected $signature   = 'neurona:health';
    protected $description = 'Vérifier la santé du backend Neurona Arena';

    public function handle(): void
    {
        $this->info('🏥 NEURONA ARENA - Health Check');
        $this->newLine();

        // DB connexion
        try {
            DB::connection()->getPdo();
            $this->info('✅ Base de données : Connectée');
        } catch (\Exception $e) {
            $this->error('❌ Base de données : ' . $e->getMessage());
            return;
        }

        // Statistiques
        $this->table(
            ['Élément', 'Nombre'],
            [
                ['Utilisateurs',       User::count()],
                ['SuperAdmins',        User::where('role', 'superadmin')->count()],
                ['Users actifs',       User::where('role', 'user')->where('is_active', true)->count()],
                ['Catégories racines', Category::whereNull('parent_id')->count()],
                ['Sous-catégories',    Category::whereNotNull('parent_id')->count()],
                ['Quiz total',         Quiz::count()],
                ['Quiz publiés',       Quiz::where('status', 'published')->count()],
                ['Quiz brouillons',    Quiz::where('status', 'draft')->count()],
                ['Quiz publics',       Quiz::where('is_public', true)->count()],
                ['Quiz DeepSeek',      Quiz::where('source', 'deepseek')->count()],
                ['Quiz manuels',       Quiz::where('source', 'manual')->count()],
                ['Questions total',    Question::count()],
                ['Réponses total',     Answer::count()],
                ['Parties jouées',     Quiz::sum('play_count')],
            ]
        );

        $this->newLine();

        // Vérifier l'intégrité des données
        $this->info('🔍 Vérification intégrité...');

        // Questions sans 4 réponses
        $badQuestions = Question::select('questions.id', 'questions.quiz_id')
            ->leftJoin('answers', 'questions.id', '=', 'answers.question_id')
            ->groupBy('questions.id', 'questions.quiz_id')
            ->havingRaw('COUNT(answers.id) != 4')
            ->count();

        if ($badQuestions > 0) {
            $this->warn("⚠️  {$badQuestions} questions n'ont pas exactement 4 réponses");
        } else {
            $this->info('✅ Toutes les questions ont 4 réponses');
        }

        // Questions sans bonne réponse
        $noCorrect = Question::whereDoesntHave('answers', function ($q) {
            $q->where('is_correct', true);
        })->count();

        if ($noCorrect > 0) {
            $this->warn("⚠️  {$noCorrect} questions sans bonne réponse");
        } else {
            $this->info('✅ Toutes les questions ont une bonne réponse');
        }

        // Storage
        $this->newLine();
        $storageLink = public_path('storage');
        if (file_exists($storageLink)) {
            $this->info('✅ Lien storage : OK');
        } else {
            $this->warn('⚠️  Lien storage manquant → php artisan storage:link');
        }

        // DeepSeek
        $apiKey = config('deepseek.api_key');
        if (!empty($apiKey)) {
            $this->info('✅ DeepSeek API Key : Configurée');
        } else {
            $this->warn('⚠️  DeepSeek API Key : Non configurée');
        }

        // Quiz publiés prêts pour Neurona Arena
        $this->newLine();
        $this->info('📋 Quiz disponibles pour Neurona Arena :');

        $publishedQuizzes = Quiz::where('status', 'published')
            ->with(['category:id,name'])
            ->withCount('questions')
            ->get();

        if ($publishedQuizzes->isEmpty()) {
            $this->warn('   Aucun quiz publié');
        } else {
            $rows = $publishedQuizzes->map(fn($q) => [
                $q->quiz_id,
                $q->title,
                $q->category?->name ?? 'Général',
                $q->questions_count,
                $q->game_mode,
                $q->play_count,
            ])->toArray();

            $this->table(
                ['Quiz ID', 'Titre', 'Catégorie', 'Questions', 'Mode', 'Parties'],
                $rows
            );
        }

        $this->newLine();
        $this->info('✅ Health Check terminé');
    }
}