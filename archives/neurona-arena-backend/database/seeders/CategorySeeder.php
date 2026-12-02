<?php
// database/seeders/CategorySeeder.php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name'  => 'Culture Générale',
                'slug'  => 'culture-generale',
                'icon'  => '🌍',
                'color' => '#6C63FF',
                'children' => [],
            ],
            [
                'name'  => 'Sport',
                'slug'  => 'sport',
                'icon'  => '⚽',
                'color' => '#FF6B6B',
                'children' => [
                    ['name' => 'Football',    'slug' => 'football',    'icon' => '⚽', 'color' => '#FF6B6B'],
                    ['name' => 'Basketball',  'slug' => 'basketball',  'icon' => '🏀', 'color' => '#FF6B6B'],
                    ['name' => 'Tennis',      'slug' => 'tennis',      'icon' => '🎾', 'color' => '#FF6B6B'],
                    ['name' => 'Rugby',       'slug' => 'rugby',       'icon' => '🏉', 'color' => '#FF6B6B'],
                    ['name' => 'Natation',    'slug' => 'natation',    'icon' => '🏊', 'color' => '#FF6B6B'],
                    ['name' => 'Athlétisme',  'slug' => 'athletisme',  'icon' => '🏃', 'color' => '#FF6B6B'],
                ],
            ],
            [
                'name'  => 'Sciences',
                'slug'  => 'sciences',
                'icon'  => '🔬',
                'color' => '#4ECDC4',
                'children' => [
                    ['name' => 'Physique',    'slug' => 'physique',    'icon' => '⚛️',  'color' => '#4ECDC4'],
                    ['name' => 'Biologie',    'slug' => 'biologie',    'icon' => '🧬', 'color' => '#4ECDC4'],
                    ['name' => 'Chimie',      'slug' => 'chimie',      'icon' => '🧪', 'color' => '#4ECDC4'],
                    ['name' => 'Astronomie',  'slug' => 'astronomie',  'icon' => '🔭', 'color' => '#4ECDC4'],
                    ['name' => 'Mathématiques','slug'=> 'mathematiques','icon'=> '📐', 'color' => '#4ECDC4'],
                ],
            ],
            [
                'name'  => 'Histoire',
                'slug'  => 'histoire',
                'icon'  => '📜',
                'color' => '#F7DC6F',
                'children' => [
                    ['name' => 'Antiquité',       'slug' => 'antiquite',        'icon' => '🏛️',  'color' => '#F7DC6F'],
                    ['name' => 'Moyen Âge',       'slug' => 'moyen-age',        'icon' => '⚔️',  'color' => '#F7DC6F'],
                    ['name' => 'Histoire Moderne', 'slug'=> 'histoire-moderne', 'icon' => '🗺️',  'color' => '#F7DC6F'],
                    ['name' => 'Seconde Guerre',  'slug' => 'seconde-guerre',   'icon' => '🎖️',  'color' => '#F7DC6F'],
                ],
            ],
            [
                'name'  => 'Géographie',
                'slug'  => 'geographie',
                'icon'  => '🗺️',
                'color' => '#27AE60',
                'children' => [
                    ['name' => 'Capitales',    'slug' => 'capitales',    'icon' => '🏙️', 'color' => '#27AE60'],
                    ['name' => 'Pays',         'slug' => 'pays',         'icon' => '🌍', 'color' => '#27AE60'],
                    ['name' => 'Océans & Mers','slug' => 'oceans-mers',  'icon' => '🌊', 'color' => '#27AE60'],
                ],
            ],
            [
                'name'  => 'Cinéma',
                'slug'  => 'cinema',
                'icon'  => '🎬',
                'color' => '#8E44AD',
                'children' => [
                    ['name' => 'Films',       'slug' => 'films',        'icon' => '🎥', 'color' => '#8E44AD'],
                    ['name' => 'Acteurs',     'slug' => 'acteurs',      'icon' => '🎭', 'color' => '#8E44AD'],
                    ['name' => 'Réalisateurs','slug' => 'realisateurs', 'icon' => '🎞️', 'color' => '#8E44AD'],
                ],
            ],
            [
                'name'  => 'Musique',
                'slug'  => 'musique',
                'icon'  => '🎵',
                'color' => '#E74C3C',
                'children' => [
                    ['name' => 'Pop',         'slug' => 'pop',          'icon' => '🎤', 'color' => '#E74C3C'],
                    ['name' => 'Rock',        'slug' => 'rock',         'icon' => '🎸', 'color' => '#E74C3C'],
                    ['name' => 'Jazz',        'slug' => 'jazz',         'icon' => '🎺', 'color' => '#E74C3C'],
                    ['name' => 'Classique',   'slug' => 'classique',    'icon' => '🎻', 'color' => '#E74C3C'],
                ],
            ],
            [
                'name'  => 'Technologie',
                'slug'  => 'technologie',
                'icon'  => '💻',
                'color' => '#2980B9',
                'children' => [
                    ['name' => 'Informatique', 'slug' => 'informatique', 'icon' => '🖥️', 'color' => '#2980B9'],
                    ['name' => 'Intelligence Artificielle', 'slug' => 'ia', 'icon' => '🤖', 'color' => '#2980B9'],
                    ['name' => 'Internet',     'slug' => 'internet',     'icon' => '🌐', 'color' => '#2980B9'],
                ],
            ],
            [
                'name'  => 'Littérature',
                'slug'  => 'litterature',
                'icon'  => '📚',
                'color' => '#D35400',
                'children' => [
                    ['name' => 'Romans',       'slug' => 'romans',       'icon' => '📖', 'color' => '#D35400'],
                    ['name' => 'Poésie',       'slug' => 'poesie',       'icon' => '✍️',  'color' => '#D35400'],
                    ['name' => 'BD & Manga',   'slug' => 'bd-manga',     'icon' => '📕', 'color' => '#D35400'],
                ],
            ],
        ];

        foreach ($categories as $catData) {
            $children = $catData['children'];
            unset($catData['children']);

            // Créer la catégorie racine
            $parent = Category::firstOrCreate(
                ['slug' => $catData['slug']],
                array_merge($catData, ['parent_id' => null])
            );

            // Créer les sous-catégories
            foreach ($children as $childData) {
                Category::firstOrCreate(
                    ['slug' => $childData['slug']],
                    array_merge($childData, ['parent_id' => $parent->id])
                );
            }
        }

        $this->command->info('✅ Catégories et sous-catégories créées !');
    }
}