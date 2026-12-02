<?php
// app/Console/Commands/CleanupData.php

namespace App\Console\Commands;

use App\Models\Quiz;
use App\Models\QuizShare;
use Illuminate\Console\Command;

class CleanupData extends Command
{
    protected $signature   = 'neurona:cleanup {--force}';
    protected $description = 'Nettoyer les données obsolètes';

    public function handle(): void
    {
        $this->info('🧹 Nettoyage des données...');

        // Partages expirés
        $expiredShares = QuizShare::where('expires_at', '<', now())
                                  ->where('is_active', true)
                                  ->count();

        if ($expiredShares > 0) {
            QuizShare::where('expires_at', '<', now())
                     ->where('is_active', true)
                     ->update(['is_active' => false]);

            $this->info("✅ {$expiredShares} partages expirés désactivés");
        }

        // Quiz brouillons vieux de plus de 90 jours
        $oldDrafts = Quiz::where('status', 'draft')
                         ->where('created_at', '<', now()->subDays(90))
                         ->count();

        if ($oldDrafts > 0 && $this->option('force')) {
            Quiz::where('status', 'draft')
                ->where('created_at', '<', now()->subDays(90))
                ->delete();
            $this->info("✅ {$oldDrafts} brouillons anciens supprimés");
        } elseif ($oldDrafts > 0) {
            $this->warn("⚠️  {$oldDrafts} brouillons > 90 jours (--force pour supprimer)");
        }

        $this->info('✅ Nettoyage terminé');
    }
}