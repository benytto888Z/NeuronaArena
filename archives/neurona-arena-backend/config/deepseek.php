<?php

// return [
//     'api_key' => env('DEEPSEEK_API_KEY', ''),
//     'api_url' => env('DEEPSEEK_API_URL', 'https://api.deepseek.com/v1/chat/completions'),
//     'model' => env('DEEPSEEK_MODEL') ?? 'deepseek-chat',
//     'max_tokens' => env('DEEPSEEK_MAX_TOKENS', 4096),
//     'temperature' => env('DEEPSEEK_TEMPERATURE', 0.7),
// ];

// config/deepseek.php

return [
    // Clé API DeepSeek
    'api_key' => env('DEEPSEEK_API_KEY', ''),

    // URL de l'API
    'api_url' => env('DEEPSEEK_API_URL', 'https://api.deepseek.com/chat/completions'),

    // Modèle utilisé
    'model' => env('DEEPSEEK_MODEL', 'deepseek-v4-flash'),

    // Paramètres de génération
    'max_tokens' => env('DEEPSEEK_MAX_TOKENS', 4096),
    'temperature' => env('DEEPSEEK_TEMPERATURE', 0.7),

    // Timeout en secondes
    'timeout' => env('DEEPSEEK_TIMEOUT', 180),

    '4_players' => [
        1 => 9,
        2 => 8,
        3 => 6,
        4 => 5,
    ],

    // Nombre de questions par round selon le mode
    'questions_per_round' => [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player' => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        'all' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
    ],

    // Noms des rounds
    'round_names' => [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ],

    // Difficulté par round
    'round_difficulty' => [
        1 => 'facile à moyen',
        2 => 'moyen',
        3 => 'moyen à difficile',
        4 => 'difficile',
    ],
];
