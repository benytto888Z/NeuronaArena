<?php
// app/Http/Controllers/MediaController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;



class MediaController extends Controller
{
    // =========================================================
    // UPLOAD IMAGE
    // POST /api/v1/upload/image
    // =========================================================
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image'       => [
                'required', 'file', 'image',
                'mimes:jpg,jpeg,png,gif,webp',
                'max:' . config('media.max_image_size_kb', 2048),
            ],
            'question_id' => 'nullable|integer|exists:questions,id',
        ], [
            'image.required' => 'Aucune image fournie.',
            'image.image'    => 'Le fichier doit être une image.',
            'image.mimes'    => 'Formats acceptés : JPG, PNG, GIF, WEBP.',
            'image.max'      => 'L\'image ne doit pas dépasser 2 MB.',
        ]);

        // Vérifier accès
        if ($request->has('question_id') && $request->question_id !== null) {
            $question = Question::where('id', $request->question_id)->first();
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

            // Associer à la question si question_id fourni
            if ($request->has('question_id') && $request->question_id !== null) {
                $question = Question::where('id', $request->question_id)->first();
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
                'message' => 'Erreur upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // UPLOAD AUDIO
    // POST /api/v1/upload/audio
    // =========================================================
    public function uploadAudio(Request $request): JsonResponse
    {
        $request->validate([
            'audio'       => [
                'required', 'file',
                'mimes:mp3,wav,ogg,m4a,aac,mpeg',
                'max:' . config('media.max_audio_size_kb', 10240),
            ],
            'question_id' => 'nullable|integer|exists:questions,id',
        ], [
            'audio.required' => 'Aucun fichier audio fourni.',
            'audio.mimes'    => 'Formats acceptés : MP3, WAV, OGG, M4A, AAC.',
            'audio.max'      => 'Le fichier audio ne doit pas dépasser 10 MB.',
        ]);

        if ($request->has('question_id') && $request->question_id !== null) {
            $question = Question::where('id', $request->question_id)->first();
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

            if ($request->has('question_id') && $request->question_id !== null) {
                $question = Question::where('id', $request->question_id)->first();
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
                'message' => 'Erreur upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UN MÉDIA
    // DELETE /api/v1/upload
    // =========================================================
    public function deleteMedia(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'question_id' => 'required|integer|exists:questions,id',
        ]);

        $question = Question::where('id', $validated['question_id'])->first();

        if (!$question) {
            return response()->json([
                'success' => false,
                'message' => 'Question introuvable.',
            ], 404);
        }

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
                'message' => 'Pas de média associé.',
            ], 404);
        }

        $this->deleteOldMedia($question);

        $question->update([
            'media_type' => 'none',
            'media_url'  => null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Média supprimé.',
        ]);
    }

    // =========================================================
    // REMPLACER UN MÉDIA
    // POST /api/v1/upload/replace
    // =========================================================
    public function replaceMedia(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'question_id' => 'required|integer|exists:questions,id',
            'type'        => 'required|in:image,audio',
            'file'        => 'required|file',
        ]);

        $question = Question::where('id', $validated['question_id'])->first();

        if (!$question) {
            return response()->json([
                'success' => false,
                'message' => 'Question introuvable.',
            ], 404);
        }

        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        try {
            $this->deleteOldMedia($question);

            $file   = $request->file('file');
            $result = $validated['type'] === 'image'
                ? $this->processAndStoreImage($file)
                : $this->storeAudio($file);

            $question->update([
                'media_type' => $validated['type'],
                'media_url'  => $result['url'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Média remplacé.',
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
    public function listQuizMedia(Request $request, string $quizId): JsonResponse
    {
        $quiz = Quiz::where('quiz_id', $quizId)->first();

        if (!$quiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz introuvable.',
            ], 404);
        }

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
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => [
                'stats' => [
                    'total_media'  => $mediaList->count(),
                    'total_images' => $questions->where('media_type', 'image')->count(),
                    'total_audio'  => $questions->where('media_type', 'audio')->count(),
                ],
                'media' => $mediaList,
            ],
        ]);
    }

    // =========================================================
    // ✅ TRAITER ET STOCKER IMAGE AVEC GD
    // Redimensionne + convertit en WebP
    // =========================================================
    private function processAndStoreImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = config('media.image_path', 'questions/images');
        $fullPath  = $directory . '/' . $filename;

        // Lire l'image source avec GD
        $sourceImage = $this->createGdImage($file);

        if ($sourceImage === null) {
            // Fallback : stocker directement sans traitement
            return $this->storeImageDirect($file);
        }

        // Dimensions originales
        $origWidth  = imagesx($sourceImage);
        $origHeight = imagesy($sourceImage);

        // Dimensions max
        $maxWidth  = config('media.image_max_width', 1920);
        $maxHeight = config('media.image_max_height', 1080);

        // Calculer les nouvelles dimensions si nécessaire
        $newWidth  = $origWidth;
        $newHeight = $origHeight;

        if ($origWidth > $maxWidth || $origHeight > $maxHeight) {
            $ratio = min($maxWidth / $origWidth, $maxHeight / $origHeight);
            $newWidth  = (int) round($origWidth * $ratio);
            $newHeight = (int) round($origHeight * $ratio);
        }

        // Créer l'image redimensionnée
        $resizedImage = imagecreatetruecolor($newWidth, $newHeight);

        // Préserver la transparence pour PNG/WebP
        imagealphablending($resizedImage, false);
        imagesavealpha($resizedImage, true);
        $transparent = imagecolorallocatealpha($resizedImage, 0, 0, 0, 127);
        imagefill($resizedImage, 0, 0, $transparent);

        // Redimensionner
        imagecopyresampled(
            $resizedImage, $sourceImage,
            0, 0, 0, 0,
            $newWidth, $newHeight,
            $origWidth, $origHeight
        );

        // Convertir en WebP dans un buffer
        ob_start();
        $quality = config('media.image_quality', 85);

        if (function_exists('imagewebp')) {
            imagewebp($resizedImage, null, $quality);
        } else {
            // Fallback en JPEG si WebP non supporté
            $filename = Str::uuid() . '.jpg';
            $fullPath = $directory . '/' . $filename;
            imagejpeg($resizedImage, null, $quality);
        }

        $imageData = ob_get_clean();

        // Libérer la mémoire
        imagedestroy($sourceImage);
        imagedestroy($resizedImage);

        // Stocker le fichier
        Storage::disk('public')->put($fullPath, $imageData);

        $url      = $this->buildStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'image',
            'mime_type'     => function_exists('imagewebp') ? 'image/webp' : 'image/jpeg',
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'dimensions'    => [
                'width'  => $newWidth,
                'height' => $newHeight,
                'original_width'  => $origWidth,
                'original_height' => $origHeight,
            ],
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // CRÉER UNE RESSOURCE GD DEPUIS LE FICHIER UPLOADÉ
    // =========================================================
    private function createGdImage(UploadedFile $file)
    {
        $mime = $file->getMimeType();
        $path = $file->getRealPath();

        try {
            switch ($mime) {
                case 'image/jpeg':
                case 'image/jpg':
                    return imagecreatefromjpeg($path);

                case 'image/png':
                    return imagecreatefrompng($path);

                case 'image/gif':
                    return imagecreatefromgif($path);

                case 'image/webp':
                    if (function_exists('imagecreatefromwebp')) {
                        return imagecreatefromwebp($path);
                    }
                    return null;

                default:
                    // Essayer avec imagecreatefromstring comme fallback
                    $content = file_get_contents($path);
                    if ($content !== false) {
                        $image = @imagecreatefromstring($content);
                        return $image !== false ? $image : null;
                    }
                    return null;
            }
        } catch (\Exception $e) {
            Log::warning('GD createImage failed: ' . $e->getMessage());
            return null;
        }
    }

    // =========================================================
    // FALLBACK : STOCKER L'IMAGE DIRECTEMENT SANS GD
    // =========================================================
    private function storeImageDirect(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());

        if (!in_array($extension, ['jpg', 'jpeg', 'png', 'gif', 'webp'])) {
            $extension = 'jpg';
        }

        $filename  = Str::uuid() . '.' . $extension;
        $directory = config('media.image_path', 'questions/images');
        $fullPath  = $directory . '/' . $filename;

        Storage::disk('public')->putFileAs($directory, $file, $filename);

        $url      = $this->buildStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'image',
            'mime_type'     => $file->getMimeType(),
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // STOCKER AUDIO
    // =========================================================
    private function storeAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = config('media.audio_path', 'questions/audio');
        $fullPath  = $directory . '/' . $filename;

        Storage::disk('public')->putFileAs($directory, $file, $filename);

        $url      = $this->buildStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'audio',
            'mime_type'     => $file->getMimeType(),
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // CONSTRUIRE L'URL DE STOCKAGE
    // =========================================================
    private function buildStorageUrl(string $path): string
    {
        $appUrl = rtrim(config('app.url'), '/');
        $path   = ltrim($path, '/');

        return "{$appUrl}/storage/{$path}";
    }

    // =========================================================
    // SUPPRIMER L'ANCIEN MÉDIA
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
    // EXTRAIRE LE PATH DEPUIS L'URL
    // =========================================================
    private function extractPathFromUrl(string $url): ?string
    {
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        return null;
    }
}