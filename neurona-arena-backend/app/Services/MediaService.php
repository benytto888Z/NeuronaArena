<?php
// app/Services/MediaService.php

namespace App\Services;

use App\Models\Question;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MediaService
{
    private ImageManager $imageManager;

    public function __construct()
    {
        $this->imageManager = new ImageManager(new Driver());
    }

    // =========================================================
    // VALIDER ET UPLOADER UN MÉDIA
    // =========================================================
    public function handleUpload(
        UploadedFile $file,
        string       $type,
        ?Question    $question = null
    ): array {
        if ($type === 'image') {
            $result = $this->processImage($file);
        } else {
            $result = $this->processAudio($file);
        }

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
    // TRAITER UNE IMAGE
    // =========================================================
    public function processImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = 'questions/images';
        $fullPath  = $directory . '/' . $filename;

        $image = $this->imageManager->read($file->getRealPath());

        if ($image->width() > 1920 || $image->height() > 1080) {
            $image->scaleDown(width: 1920, height: 1080);
        }

        $encoded = $image->toWebp(quality: 85);
        Storage::disk('public')->put($fullPath, $encoded);

        return [
            'url'      => $this->getStorageUrl($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'image',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // TRAITER UN AUDIO
    // =========================================================
    public function processAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = 'questions/audio';
        $fullPath  = $directory . '/' . $filename;

        Storage::disk('public')->putFileAs($directory, $file, $filename);

        return [
            'url'      => $this->getStorageUrl($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'audio',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // ✅ HELPER : GÉNÉRER L'URL DE STOCKAGE
    // =========================================================
    public function getStorageUrl(string $path): string
    {
        return asset('storage/' . $path);
    }

    // =========================================================
    // SUPPRIMER LE MÉDIA D'UNE QUESTION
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
    // EXTRAIRE LE PATH RELATIF DEPUIS UNE URL
    // =========================================================
    public function extractPath(string $url): ?string
    {
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        $storageUrl = config('app.url') . '/storage/';
        if (str_contains($url, $storageUrl)) {
            return str_replace($storageUrl, '', $url);
        }

        return null;
    }

    // =========================================================
    // VÉRIFIER SI UN FICHIER EXISTE
    // =========================================================
    public function exists(string $url): bool
    {
        $path = $this->extractPath($url);
        return $path ? Storage::disk('public')->exists($path) : false;
    }
}