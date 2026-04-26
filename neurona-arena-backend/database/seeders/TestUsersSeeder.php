<?php
// database/seeders/TestUsersSeeder.php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name'      => 'Jean Dupont',
                'email'     => 'jean@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => true,
            ],
            [
                'name'      => 'Marie Martin',
                'email'     => 'marie@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => true,
            ],
            [
                'name'      => 'Pierre Bernard',
                'email'     => 'pierre@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => true,
            ],
            [
                'name'      => 'Compte Inactif',
                'email'     => 'inactif@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => false,
            ],
        ];

        foreach ($users as $userData) {
            User::firstOrCreate(
                ['email' => $userData['email']],
                $userData
            );
        }

        $this->command->info('✅ Utilisateurs de test créés');
    }
}