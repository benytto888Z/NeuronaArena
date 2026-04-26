<?php
// config/media.php
// Créer ce fichier de configuration

return [
    // Tailles maximales
    'max_image_size_kb' => 2048,  // 2 MB
    'max_audio_size_kb' => 10240, // 10 MB

    // Extensions autorisées
    'allowed_image_extensions' => ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    'allowed_audio_extensions' => ['mp3', 'wav', 'ogg', 'm4a', 'aac'],

    // Dimensions image
    'image_max_width'  => 1920,
    'image_max_height' => 1080,
    'image_quality'    => 85,

    // Dossiers de stockage
    'image_path' => 'questions/images',
    'audio_path' => 'questions/audio',
];