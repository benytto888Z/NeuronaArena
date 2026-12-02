<?php
// app/Services/MediaService.php

namespace App\Services;

use App\Models\Question;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaService
{
    // =========================================================
    // TRAITER IMAGE AVEC GD
    // =========================================================
    public function processImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = 'questions/images';
        $fullPath  = $directory . '/' . $filename;

        // Lire l'image avec GD
        $sourceImage = $this->createGdImage($file);

        if ($sourceImage === null) {
            return $this->storeDirectly($file, $directory, 'image');
        }

        $origWidth  = imagesx($sourceImage);
        $origHeight = imagesy($sourceImage);

        $maxWidth  = 1920;
        $maxHeight = 1080;

        $newWidth  = $origWidth;
        $newHeight = $origHeight;

        if ($origWidth > $maxWidth || $origHeight > $maxHeight) {
            $ratio     = min($maxWidth / $origWidth, $maxHeight / $origHeight);
            $newWidth  = (int) round($origWidth * $ratio);
            $newHeight = (int) round($origHeight * $ratio);
        }

        $resized = imagecreatetruecolor($newWidth, $newHeight);
        imagealphablending($resized, false);
        imagesavealpha($resized, true);
        $transparent = imagecolorallocatealpha($resized, 0, 0, 0, 127);
        imagefill($resized, 0, 0, $transparent);

        imagecopyresampled(
            $resized, $sourceImage,
            0, 0, 0, 0,
            $newWidth, $newHeight,
            $origWidth, $origHeight
        );

        ob_start();
        if (function_exists('imagewebp')) {
            imagewebp($resized, null, 85);
        } else {
            $filename = Str::uuid() . '.jpg';
            $fullPath = $directory . '/' . $filename;
            imagejpeg($resized, null, 85);
        }
        $imageData = ob_get_clean();

        imagedestroy($sourceImage);
        imagedestroy($resized);

        Storage::disk('public')->put($fullPath, $imageData);

        return [
            'url'      => $this->getStorageUrl($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'image',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // TRAITER AUDIO
    // =========================================================
    public function processAudio(UploadedFile $file): array
    {
        return $this->storeDirectly($file, 'questions/audio', 'audio');
    }

    // =========================================================
    // CRÉER RESSOURCE GD
    // =========================================================
    private function createGdImage(UploadedFile $file)
    {
        $mime = $file->getMimeType();
        $path = $file->getRealPath();

        try {
            return match ($mime) {
                'image/jpeg', 'image/jpg' => imagecreatefromjpeg($path),
                'image/png'               => imagecreatefrompng($path),
                'image/gif'               => imagecreatefromgif($path),
                'image/webp'              => function_exists('imagecreatefromwebp')
                                             ? imagecreatefromwebp($path) : null,
                default                   => $this->createFromString($path),
            };
        } catch (\Exception $e) {
            return null;
        }
    }

    private function createFromString(string $path)
    {
        $content = file_get_contents($path);
        if ($content === false) return null;

        $image = @imagecreatefromstring($content);
        return $image !== false ? $image : null;
    }

    // =========================================================
    // STOCKER DIRECTEMENT (fallback sans GD)
    // =========================================================
    private function storeDirectly(
        UploadedFile $file,
        string $directory,
        string $type
    ): array {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $fullPath  = $directory . '/' . $filename;

        Storage::disk('public')->putFileAs($directory, $file, $filename);

        return [
            'url'      => $this->getStorageUrl($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => $type,
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // URL DE STOCKAGE
    // =========================================================
    public function getStorageUrl(string $path): string
    {
        $appUrl = rtrim(config('app.url'), '/');
        $path   = ltrim($path, '/');

        return "{$appUrl}/storage/{$path}";
    }

    // =========================================================
    // SUPPRIMER MÉDIA D'UNE QUESTION
    // =========================================================
    public function deleteQuestionMedia(Question $question): bool
    {
        if (!$question->media_url || $question->media_type === 'none') {
            return false;
        }

        $path = $this->extractPath($question->media_url);

        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
            return true;
        }

        return false;
    }

    // =========================================================
    // SUPPRIMER TOUS LES MÉDIAS D'UN QUIZ
    // =========================================================
    public function deleteAllQuizMedia(int $quizId): int
    {
        $questions = Question::where('quiz_id', $quizId)
                             ->where('media_type', '!=', 'none')
                             ->whereNotNull('media_url')
                             ->get();

        $deleted = 0;
        foreach ($questions as $question) {
            if ($this->deleteQuestionMedia($question)) {
                $deleted++;
            }
        }

        return $deleted;
    }

    // =========================================================
    // UPLOAD DEPUIS FICHIER
    // =========================================================
    public function handleUpload(
        UploadedFile $file,
        string       $type,
        ?Question    $question = null
    ): array {
        $result = $type === 'image'
            ? $this->processImage($file)
            : $this->processAudio($file);

        if ($question) {
            $this->deleteQuestionMedia($question);
            $question->update([
                'media_type' => $type,
                'media_url'  => $result['url'],
            ]);
        }

        return $result;
    }

    // =========================================================
    // EXTRAIRE PATH DEPUIS URL
    // =========================================================
    public function extractPath(string $url): ?string
    {
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        return null;
    }

    // =========================================================
    // VÉRIFIER EXISTENCE
    // =========================================================
    public function exists(string $url): bool
    {
        $path = $this->extractPath($url);
        return $path ? Storage::disk('public')->exists($path) : false;
    }
}