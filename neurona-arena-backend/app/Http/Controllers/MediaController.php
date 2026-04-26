<?php
// app/Http/Controllers/MediaController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MediaController extends Controller
{
    private ImageManager $imageManager;

    public function __construct()
    {
        $this->imageManager = new ImageManager(new Driver());
    }

    // =========================================================
    // UPLOAD IMAGE POUR UNE QUESTION
    // POST /api/v1/upload/image
    // =========================================================
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image'       => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,gif,webp',
                'max:' . config('media.max_image_size_kb', 2048),
            ],
            'question_id' => 'nullable|exists:questions,id',
        ], [
            'image.required' => 'Aucune image fournie.',
            'image.image'    => 'Le fichier doit être une image.',
            'image.mimes'    => 'Formats acceptés : JPG, PNG, GIF, WEBP.',
            'image.max'      => 'L\'image ne doit pas dépasser 2 MB.',
        ]);

        // Vérifier accès si question_id fourni
        if ($request->question_id) {
            $question = Question::find($request->question_id);
            if ($question) {
                $quiz = $question->quiz;
                if ($quiz->user_id !== $request->user()->id
                    && $request->user()->role !== 'superadmin') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Accès non autorisé.',
                    ], 403);
                }
            }
        }

        try {
            $file   = $request->file('image');
            $result = $this->processAndStoreImage($file);

            // Mettre à jour la question si question_id fourni
            if ($request->question_id) {
                $question = Question::find($request->question_id);
                if ($question) {
                    $this->deleteOldMedia($question);
                    $question->update([
                        'media_type' => 'image',
                        'media_url'  => $result['url'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Image uploadée avec succès.',
                'data'    => $result,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // UPLOAD AUDIO POUR UNE QUESTION
    // POST /api/v1/upload/audio
    // =========================================================
    public function uploadAudio(Request $request): JsonResponse
    {
        $request->validate([
            'audio'       => [
                'required',
                'file',
                'mimes:mp3,wav,ogg,m4a,aac,mpeg',
                'max:' . config('media.max_audio_size_kb', 10240),
            ],
            'question_id' => 'nullable|exists:questions,id',
        ], [
            'audio.required' => 'Aucun fichier audio fourni.',
            'audio.mimes'    => 'Formats acceptés : MP3, WAV, OGG, M4A, AAC.',
            'audio.max'      => 'Le fichier audio ne doit pas dépasser 10 MB.',
        ]);

        // Vérifier accès si question_id fourni
        if ($request->question_id) {
            $question = Question::find($request->question_id);
            if ($question) {
                $quiz = $question->quiz;
                if ($quiz->user_id !== $request->user()->id
                    && $request->user()->role !== 'superadmin') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Accès non autorisé.',
                    ], 403);
                }
            }
        }

        try {
            $file   = $request->file('audio');
            $result = $this->storeAudio($file);

            // Mettre à jour la question si question_id fourni
            if ($request->question_id) {
                $question = Question::find($request->question_id);
                if ($question) {
                    $this->deleteOldMedia($question);
                    $question->update([
                        'media_type' => 'audio',
                        'media_url'  => $result['url'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Audio uploadé avec succès.',
                'data'    => $result,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UN MÉDIA
    // DELETE /api/v1/upload
    // =========================================================
    public function deleteMedia(Request $request): JsonResponse
    {
        $request->validate([
            'question_id' => 'required|exists:questions,id',
        ], [
            'question_id.required' => 'L\'ID de la question est obligatoire.',
            'question_id.exists'   => 'Question introuvable.',
        ]);

        $question = Question::find($request->question_id);

        // Vérifier accès
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        if (!$question->media_url || $question->media_type === 'none') {
            return response()->json([
                'success' => false,
                'message' => 'Cette question n\'a pas de média associé.',
            ], 404);
        }

        // Supprimer le fichier
        $this->deleteOldMedia($question);

        // Mettre à jour la question
        $question->update([
            'media_type' => 'none',
            'media_url'  => null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Média supprimé avec succès.',
        ]);
    }

    // =========================================================
    // REMPLACER UN MÉDIA (image ou audio)
    // POST /api/v1/upload/replace
    // =========================================================
    public function replaceMedia(Request $request): JsonResponse
    {
        $request->validate([
            'question_id' => 'required|exists:questions,id',
            'type'        => 'required|in:image,audio',
            'file'        => 'required|file',
        ]);

        $question = Question::find($request->question_id);

        // Vérifier accès
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        try {
            // Supprimer l'ancien média
            $this->deleteOldMedia($question);

            $file   = $request->file('file');
            $result = [];

            if ($request->type === 'image') {
                $allowedExt = config('media.allowed_image_extensions', ['jpg','jpeg','png','webp','gif']);
                if (!in_array(strtolower($file->getClientOriginalExtension()), $allowedExt)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Format image non autorisé.',
                    ], 422);
                }
                $result = $this->processAndStoreImage($file);
            } else {
                $allowedExt = config('media.allowed_audio_extensions', ['mp3','wav','ogg','m4a','aac']);
                if (!in_array(strtolower($file->getClientOriginalExtension()), $allowedExt)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Format audio non autorisé.',
                    ], 422);
                }
                $result = $this->storeAudio($file);
            }

            // Mettre à jour la question
            $question->update([
                'media_type' => $request->type,
                'media_url'  => $result['url'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Média remplacé avec succès.',
                'data'    => $result,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // LISTER LES MÉDIAS D'UN QUIZ
    // GET /api/v1/quizzes/{quiz}/media
    // =========================================================
    public function listQuizMedia(Request $request, $quizId): JsonResponse
    {
        $quiz = \App\Models\Quiz::where('quiz_id', $quizId)->firstOrFail();

        // Vérifier accès
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $questions = $quiz->questions()
                          ->where('media_type', '!=', 'none')
                          ->whereNotNull('media_url')
                          ->get(['id', 'round_number', 'question_order',
                                 'question_text', 'media_type', 'media_url']);

        $mediaList = $questions->map(function ($q) {
            return [
                'question_id'    => $q->id,
                'round_number'   => $q->round_number,
                'question_order' => $q->question_order,
                'question_text'  => Str::limit($q->question_text, 50),
                'media_type'     => $q->media_type,
                'media_url'      => $q->media_url,
                'file_size'      => $this->getFileSize($q->media_url),
            ];
        });

        $stats = [
            'total_media'  => $mediaList->count(),
            'total_images' => $questions->where('media_type', 'image')->count(),
            'total_audio'  => $questions->where('media_type', 'audio')->count(),
        ];

        return response()->json([
            'success' => true,
            'data'    => [
                'stats' => $stats,
                'media' => $mediaList,
            ],
        ]);
    }

    // =========================================================
    // TRAITEMENT ET STOCKAGE IMAGE
    // =========================================================
    private function processAndStoreImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = config('media.image_path', 'questions/images');
        $fullPath  = $directory . '/' . $filename;

        // Traitement avec Intervention Image
        $image = $this->imageManager->read($file->getRealPath());

        // Redimensionner si trop grande
        $maxWidth  = config('media.image_max_width', 1920);
        $maxHeight = config('media.image_max_height', 1080);

        if ($image->width() > $maxWidth || $image->height() > $maxHeight) {
            $image->scaleDown(width: $maxWidth, height: $maxHeight);
        }

        // Encoder en WebP
        $encoded = $image->toWebp(quality: config('media.image_quality', 85));

        // Stocker
        Storage::disk('public')->put($fullPath, $encoded);

        // ✅ CORRECTION : Générer l'URL correctement
        $url      = $this->getStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'image',
            'mime_type'     => 'image/webp',
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'dimensions'    => [
                'width'  => $image->width(),
                'height' => $image->height(),
            ],
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // STOCKAGE AUDIO
    // =========================================================
    private function storeAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = config('media.audio_path', 'questions/audio');
        $fullPath  = $directory . '/' . $filename;

        // Stocker
        Storage::disk('public')->putFileAs($directory, $file, $filename);

        // ✅ CORRECTION : Générer l'URL correctement
        $url      = $this->getStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'audio',
            'mime_type'     => $file->getMimeType(),
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'duration'      => null,
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // ✅ HELPER : GÉNÉRER L'URL DE STOCKAGE
    // =========================================================
    private function getStorageUrl(string $path): string
    {
        // Méthode 1 : Utiliser asset() - fonctionne toujours
        return asset('storage/' . $path);

        // Alternative - Méthode 2 : Config manuelle
        // return config('app.url') . '/storage/' . $path;

        // Alternative - Méthode 3 : Storage facade avec cast
        // /** @var \Illuminate\Filesystem\FilesystemAdapter $disk */
        // $disk = Storage::disk('public');
        // return $disk->url($path);
    }

    // =========================================================
    // SUPPRIMER L'ANCIEN MÉDIA D'UNE QUESTION
    // =========================================================
    private function deleteOldMedia(Question $question): void
    {
        if (!$question->media_url || $question->media_type === 'none') {
            return;
        }

        $path = $this->extractPathFromUrl($question->media_url);

        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }

    // =========================================================
    // EXTRAIRE LE PATH DEPUIS UNE URL
    // =========================================================
    private function extractPathFromUrl(string $url): ?string
    {
        // Ex: http://localhost:8000/storage/questions/images/uuid.webp
        // → questions/images/uuid.webp

        // Méthode 1 : Chercher /storage/
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        // Méthode 2 : URL complète avec config
        $storageUrl = config('app.url') . '/storage/';
        if (str_contains($url, $storageUrl)) {
            return str_replace($storageUrl, '', $url);
        }

        return null;
    }

    // =========================================================
    // OBTENIR LA TAILLE D'UN FICHIER DEPUIS SON URL
    // =========================================================
    private function getFileSize(string $url): ?array
    {
        try {
            $path = $this->extractPathFromUrl($url);
            if ($path && Storage::disk('public')->exists($path)) {
                $bytes = Storage::disk('public')->size($path);
                return [
                    'bytes' => $bytes,
                    'kb'    => round($bytes / 1024, 2),
                    'mb'    => round($bytes / 1024 / 1024, 2),
                ];
            }
        } catch (\Exception $e) {
            // Silence
        }
        return null;
    }
}