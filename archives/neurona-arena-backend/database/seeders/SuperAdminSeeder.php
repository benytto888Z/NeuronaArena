<?php
// database/seeders/SuperAdminSeeder.php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        // Créer le SuperAdmin s'il n'existe pas déjà
        User::firstOrCreate(
            ['email' => 'superadmin@neurona-arena.com'],
            [
                'name'     => 'Super Admin',
                'password' => Hash::make('NeuronaAdmin@2025!'),
                'role'     => 'superadmin',
                'is_active' => true,
            ]
        );

        $this->command->info('✅ SuperAdmin créé : superadmin@neurona-arena.com');
        $this->command->warn('⚠️  Changez le mot de passe en production !');
    }
}