<?php
// app/Console/Commands/TestDeepSeek.php
// Vérifier que le fichier est EXACTEMENT comme ceci :

namespace App\Console\Commands;

use App\Services\DeepSeekService;
use Illuminate\Console\Command;

class TestDeepSeek extends Command
{
    protected $signature   = 'deepseek:test';
    protected $description = 'Tester la connexion API DeepSeek';

    public function handle(DeepSeekService $deepSeekService): void
    {
        $this->info('🔄 Test de connexion DeepSeek...');
        $this->newLine();

        $this->table(
            ['Paramètre', 'Valeur'],
            [
                ['API URL',    config('deepseek.api_url')],
                ['Model',      config('deepseek.model')],
                ['Max Tokens', config('deepseek.max_tokens')],
                ['Timeout',    config('deepseek.timeout') . 's'],
                ['API Key',    !empty(config('deepseek.api_key'))
                                ? substr(config('deepseek.api_key'), 0, 8) . '...'
                                : 'MANQUANTE'],
            ]
        );

        $this->newLine();

        if (empty(config('deepseek.api_key'))) {
            $this->error('❌ DEEPSEEK_API_KEY manquante dans .env');
            return;
        }

        $result = $deepSeekService->testConnection();

        if ($result['success']) {
            $this->info('✅ ' . $result['message']);
        } else {
            $this->error('❌ ' . $result['message']);
            $this->newLine();
            $this->warn('Solutions :');
            $this->line('1. Vérifiez DEEPSEEK_API_KEY dans .env');
            $this->line('2. Vérifiez votre connexion internet');
            $this->line('3. php artisan config:clear');
        }
    }
}