<?php
// config/filesystems.php

return [
    'default' => env('FILESYSTEM_DISK', 'public'),

    'disks' => [
        'local' => [
            'driver' => 'local',
            'root'   => storage_path('app'),
        ],

        'public' => [
            'driver'     => 'local',
            // ✅ Stocker directement dans public/storage
            'root'       => public_path('storage'),
            'url'        => '/storage',
            'visibility' => 'public',
        ],
    ],
];