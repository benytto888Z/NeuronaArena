<?php
// app/Http/Controllers/AnswerController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AnswerController extends Controller
{
    // =========================================================
    // CRÉER OU REMPLACER LES 4 RÉPONSES D'UNE QUESTION
    // POST /api/v1/questions/{question}/answers
    // =========================================================
    public function storeAll(Request $request, Question $question): JsonResponse
    {
        // Vérifier accès via le quiz parent
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'answers'              => 'required|array|size:4',
            'answers.*.letter'     => 'required|in:A,B,C,D',
            'answers.*.text'       => 'required|string|max:500',
            'answers.*.is_correct' => 'required|boolean',
        ], [
            'answers.required'            => 'Les 4 réponses sont obligatoires.',
            'answers.size'                => 'Il faut exactement 4 réponses (A, B, C, D).',
            'answers.*.letter.required'   => 'La lettre est obligatoire.',
            'answers.*.letter.in'         => 'La lettre doit être A, B, C ou D.',
            'answers.*.text.required'     => 'Le texte de la réponse est obligatoire.',
            'answers.*.is_correct.required'=> 'Précisez si la réponse est correcte.',
        ]);

        // Validation : exactement 1 bonne réponse
        $correctCount = collect($validated['answers'])
                        ->where('is_correct', true)->count();
        if ($correctCount !== 1) {
            return response()->json([
                'success' => false,
                'message' => "Il doit y avoir exactement 1 bonne réponse (vous en avez {$correctCount}).",
            ], 422);
        }

        // Validation : lettres A B C D uniques
        $letters = collect($validated['answers'])
                   ->pluck('letter')->unique()->sort()->values()->toArray();
        if ($letters !== ['A', 'B', 'C', 'D']) {
            return response()->json([
                'success' => false,
                'message' => 'Les lettres A, B, C et D sont toutes requises et uniques.',
            ], 422);
        }

        // Validation : pas de textes en double
        $texts = collect($validated['answers'])->pluck('text');
        if ($texts->unique()->count() !== 4) {
            return response()->json([
                'success' => false,
                'message' => 'Les textes des réponses doivent être tous différents.',
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Supprimer les anciennes réponses et recréer
            Answer::where('question_id', $question->id)->delete();

            $answers = [];
            foreach ($validated['answers'] as $answerData) {
                $answers[] = Answer::create([
                    'question_id' => $question->id,
                    'letter'      => strtoupper($answerData['letter']),
                    'answer_text' => trim($answerData['text']),
                    'is_correct'  => $answerData['is_correct'],
                ]);
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => '4 réponses enregistrées avec succès.',
                'data'    => [
                    'question_id' => $question->id,
                    'answers'     => collect($answers)
                        ->sortBy('letter')
                        ->values()
                        ->map(fn($a) => $this->formatAnswer($a)),
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // MODIFIER UNE RÉPONSE INDIVIDUELLE
    // PUT /api/v1/answers/{answer}
    // =========================================================
    public function update(Request $request, Answer $answer): JsonResponse
    {
        // Vérifier accès
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'text'       => 'sometimes|string|max:500',
            'is_correct' => 'sometimes|boolean',
        ], [
            'text.max' => 'Le texte ne peut pas dépasser 500 caractères.',
        ]);

        // Si on met is_correct = true,
        // mettre toutes les autres réponses à false
        if (isset($validated['is_correct']) && $validated['is_correct'] === true) {
            Answer::where('question_id', $answer->question_id)
                  ->where('id', '!=', $answer->id)
                  ->update(['is_correct' => false]);
        }

        // Si on met is_correct = false,
        // vérifier qu'une autre réponse est correcte
        if (isset($validated['is_correct']) && $validated['is_correct'] === false) {
            $otherCorrect = Answer::where('question_id', $answer->question_id)
                                  ->where('id', '!=', $answer->id)
                                  ->where('is_correct', true)
                                  ->exists();
            if (!$otherCorrect) {
                return response()->json([
                    'success' => false,
                    'message' => 'Impossible : au moins une réponse doit être correcte.',
                ], 422);
            }
        }

        $updateData = [];
        if (isset($validated['text'])) {
            $updateData['answer_text'] = trim($validated['text']);
        }
        if (isset($validated['is_correct'])) {
            $updateData['is_correct'] = $validated['is_correct'];
        }

        $answer->update($updateData);

        // Retourner toutes les réponses de la question
        $allAnswers = Answer::where('question_id', $answer->question_id)
                            ->orderBy('letter')
                            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Réponse mise à jour.',
            'data'    => [
                'updated_answer' => $this->formatAnswer($answer->fresh()),
                'all_answers'    => $allAnswers->map(
                    fn($a) => $this->formatAnswer($a)
                ),
            ],
        ]);
    }

    // =========================================================
    // MODIFIER LE TEXTE D'UNE RÉPONSE UNIQUEMENT
    // PATCH /api/v1/answers/{answer}/text
    // =========================================================
    public function updateText(Request $request, Answer $answer): JsonResponse
    {
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'text' => 'required|string|max:500',
        ]);

        $answer->update(['answer_text' => trim($validated['text'])]);

        return response()->json([
            'success' => true,
            'message' => 'Texte de la réponse mis à jour.',
            'data'    => $this->formatAnswer($answer->fresh()),
        ]);
    }

    // =========================================================
    // CHANGER LA BONNE RÉPONSE
    // PATCH /api/v1/answers/{answer}/set-correct
    // =========================================================
    public function setCorrect(Request $request, Answer $answer): JsonResponse
    {
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        DB::beginTransaction();
        try {
            // Mettre toutes les réponses à false
            Answer::where('question_id', $answer->question_id)
                  ->update(['is_correct' => false]);

            // Mettre celle-ci à true
            $answer->update(['is_correct' => true]);

            DB::commit();

            $allAnswers = Answer::where('question_id', $answer->question_id)
                                ->orderBy('letter')
                                ->get();

            return response()->json([
                'success' => true,
                'message' => "La réponse {$answer->letter} est maintenant la bonne réponse.",
                'data'    => $allAnswers->map(fn($a) => $this->formatAnswer($a)),
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UNE RÉPONSE
    // DELETE /api/v1/answers/{answer}
    // ⚠️ Déconseillé : utiliser storeAll pour remplacer
    // =========================================================
    public function destroy(Request $request, Answer $answer): JsonResponse
    {
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Ne pas supprimer si c'est la bonne réponse
        if ($answer->is_correct) {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de supprimer la bonne réponse. '
                           . 'Définissez d\'abord une autre bonne réponse.',
            ], 422);
        }

        // Vérifier qu'il restera au moins 2 réponses
        $count = Answer::where('question_id', $answer->question_id)->count();
        if ($count <= 2) {
            return response()->json([
                'success' => false,
                'message' => 'Une question doit avoir au moins 2 réponses.',
            ], 422);
        }

        $letter = $answer->letter;
        $answer->delete();

        return response()->json([
            'success' => true,
            'message' => "Réponse {$letter} supprimée.",
        ]);
    }

    // =========================================================
    // HELPER : Formater une réponse
    // =========================================================
    private function formatAnswer(Answer $answer): array
    {
        return [
            'id'         => $answer->id,
            'letter'     => $answer->letter,
            'text'       => $answer->answer_text,
            'is_correct' => $answer->is_correct,
        ];
    }
}