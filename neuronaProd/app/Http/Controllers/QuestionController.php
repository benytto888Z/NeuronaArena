<?php
// app/Http/Controllers/QuestionController.php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class QuestionController extends Controller
{
    // =========================================================
    // CONSTANTES
    // =========================================================
    const ROUND_CONFIG = [
        1 => [
            'name'          => 'La Sélection',
            'type'          => 'buzzer_rebond',
            'default_timer' => 15,
            'max_questions' => 9,
        ],
        2 => [
            'name'          => 'Le Face à Face Rapide',
            'type'          => 'all_answer',
            'default_timer' => 8,
            'max_questions' => 8,
        ],
        3 => [
            'name'          => 'Le Défi',
            'type'          => 'buzzer_bet',
            'default_timer' => 12,
            'max_questions' => 6,
        ],
        4 => [
            'name'          => 'La Finale Ultime',
            'type'          => 'buzzer_escalation',
            'default_timer' => 15,
            'max_questions' => 5,
        ],
    ];

    const MAX_QUESTIONS_PER_MODE = [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        'all'       => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
    ];

    // =========================================================
    // LISTE DES QUESTIONS D'UN QUIZ
    // GET /api/v1/quizzes/{quiz}/questions
    // =========================================================
    public function index(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier accès
        $this->checkQuizAccess($request, $quiz);

        $questions = Question::where('quiz_id', $quiz->id)
            ->with('answers')
            ->orderBy('round_number')
            ->orderBy('question_order')
            ->get();

        // Grouper par round
        $grouped = [];
        for ($round = 1; $round <= 4; $round++) {
            $roundQuestions = $questions->where('round_number', $round)->values();
            $config         = self::ROUND_CONFIG[$round];

            $grouped["round{$round}"] = [
                'round_number'  => $round,
                'name'          => $config['name'],
                'type'          => $config['type'],
                'default_timer' => $config['default_timer'],
                'count'         => $roundQuestions->count(),
                'max'           => self::MAX_QUESTIONS_PER_MODE[$quiz->game_mode][$round]
                                   ?? $config['max_questions'],
                'questions'     => $roundQuestions->map(
                    fn($q) => $this->formatQuestion($q)
                ),
            ];
        }

        return response()->json([
            'success'    => true,
            'quiz_id'    => $quiz->quiz_id,
            'quiz_title' => $quiz->title,
            'game_mode'  => $quiz->game_mode,
            'data'       => $grouped,
        ]);
    }

    // =========================================================
    // VOIR UNE QUESTION
    // GET /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function show(Request $request, Quiz $quiz, Question $question): JsonResponse
    {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        $question->load('answers');

        return response()->json([
            'success' => true,
            'data'    => $this->formatQuestion($question),
        ]);
    }

    // =========================================================
    // CRÉER UNE QUESTION + SES 4 RÉPONSES
    // POST /api/v1/quizzes/{quiz}/questions
    // =========================================================
    public function store(Request $request, Quiz $quiz): JsonResponse
    {
        $this->checkQuizAccess($request, $quiz);

        $validated = $request->validate([
            // Question
            'round_number'   => 'required|integer|in:1,2,3,4',
            'question_text'  => 'required|string|max:1000',
            'media_type'     => 'nullable|in:none,image,audio',
            'media_url'      => 'nullable|string|url|max:500',
            'difficulty'     => 'nullable|in:easy,medium,hard',
            'timer_seconds'  => 'nullable|integer|min:5|max:60',
            'explanation'    => 'nullable|string|max:500',

            // Les 4 réponses obligatoires
            'answers'              => 'required|array|size:4',
            'answers.*.letter'     => 'required|in:A,B,C,D',
            'answers.*.text'       => 'required|string|max:500',
            'answers.*.is_correct' => 'required|boolean',
        ], $this->validationMessages());

        // Vérifier qu'il y a exactement UNE bonne réponse
        $correctCount = collect($validated['answers'])
                        ->where('is_correct', true)
                        ->count();

        if ($correctCount !== 1) {
            return response()->json([
                'success' => false,
                'message' => 'Il doit y avoir exactement 1 bonne réponse parmi les 4.',
                'correct_count' => $correctCount,
            ], 422);
        }

        // Vérifier les lettres A, B, C, D uniques
        $letters = collect($validated['answers'])->pluck('letter')->sort()->values()->toArray();
        if ($letters !== ['A', 'B', 'C', 'D']) {
            return response()->json([
                'success' => false,
                'message' => 'Les 4 réponses doivent avoir les lettres A, B, C et D.',
            ], 422);
        }

        // Vérifier le nombre max de questions pour ce round
        $round    = $validated['round_number'];
        $maxQ     = self::MAX_QUESTIONS_PER_MODE[$quiz->game_mode][$round]
                    ?? self::ROUND_CONFIG[$round]['max_questions'];
        $currentCount = Question::where('quiz_id', $quiz->id)
                                ->where('round_number', $round)
                                ->count();

        if ($currentCount >= $maxQ) {
            return response()->json([
                'success' => false,
                'message' => "Le Round {$round} accepte maximum {$maxQ} questions. "
                           . "Vous en avez déjà {$currentCount}.",
                'max'     => $maxQ,
                'current' => $currentCount,
            ], 422);
        }

        // Vérifier media_url si media_type != none
        if (!empty($validated['media_type'])
            && $validated['media_type'] !== 'none'
            && empty($validated['media_url'])) {
            return response()->json([
                'success' => false,
                'message' => 'Une URL média est requise quand media_type est image ou audio.',
            ], 422);
        }

        // Calculer l'ordre de la question
        $nextOrder = Question::where('quiz_id', $quiz->id)
                             ->where('round_number', $round)
                             ->max('question_order') + 1;

        // Récupérer le timer par défaut du round
        $timer = $validated['timer_seconds']
                 ?? self::ROUND_CONFIG[$round]['default_timer'];

        // Transaction : créer question + réponses ensemble
        DB::beginTransaction();
        try {
            $question = Question::create([
                'quiz_id'        => $quiz->id,
                'round_number'   => $round,
                'question_order' => $nextOrder,
                'question_text'  => $validated['question_text'],
                'media_type'     => $validated['media_type'] ?? 'none',
                'media_url'      => $validated['media_url'] ?? null,
                'difficulty'     => $validated['difficulty'] ?? 'medium',
                'timer_seconds'  => $timer,
                'explanation'    => $validated['explanation'] ?? null,
            ]);

            // Créer les 4 réponses
            foreach ($validated['answers'] as $answerData) {
                Answer::create([
                    'question_id' => $question->id,
                    'letter'      => strtoupper($answerData['letter']),
                    'answer_text' => $answerData['text'],
                    'is_correct'  => $answerData['is_correct'],
                ]);
            }

            DB::commit();

            $question->load('answers');

            return response()->json([
                'success' => true,
                'message' => 'Question ajoutée avec succès.',
                'data'    => $this->formatQuestion($question),
                'round_progress' => [
                    'round'   => $round,
                    'current' => $currentCount + 1,
                    'max'     => $maxQ,
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la création : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // MODIFIER UNE QUESTION
    // PUT /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function update(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        $validated = $request->validate([
            'question_text' => 'sometimes|string|max:1000',
            'media_type'    => 'nullable|in:none,image,audio',
            'media_url'     => 'nullable|string|url|max:500',
            'difficulty'    => 'nullable|in:easy,medium,hard',
            'timer_seconds' => 'nullable|integer|min:5|max:60',
            'explanation'   => 'nullable|string|max:500',

            // Réponses (optionnelles en update)
            'answers'              => 'sometimes|array|size:4',
            'answers.*.letter'     => 'required_with:answers|in:A,B,C,D',
            'answers.*.text'       => 'required_with:answers|string|max:500',
            'answers.*.is_correct' => 'required_with:answers|boolean',
        ], $this->validationMessages());

        // Vérifier UNE seule bonne réponse si answers fourni
        if (isset($validated['answers'])) {
            $correctCount = collect($validated['answers'])
                            ->where('is_correct', true)
                            ->count();

            if ($correctCount !== 1) {
                return response()->json([
                    'success' => false,
                    'message' => 'Il doit y avoir exactement 1 bonne réponse.',
                ], 422);
            }

            $letters = collect($validated['answers'])
                       ->pluck('letter')->sort()->values()->toArray();
            if ($letters !== ['A', 'B', 'C', 'D']) {
                return response()->json([
                    'success' => false,
                    'message' => 'Les lettres A, B, C, D sont toutes requises.',
                ], 422);
            }
        }

        DB::beginTransaction();
        try {
            // Mettre à jour la question
            $questionData = array_filter([
                'question_text' => $validated['question_text'] ?? null,
                'media_type'    => $validated['media_type'] ?? null,
                'media_url'     => $validated['media_url'] ?? null,
                'difficulty'    => $validated['difficulty'] ?? null,
                'timer_seconds' => $validated['timer_seconds'] ?? null,
                'explanation'   => $validated['explanation'] ?? null,
            ], fn($v) => !is_null($v));

            if (!empty($questionData)) {
                $question->update($questionData);
            }

            // Mettre à jour les réponses si fournies
            if (isset($validated['answers'])) {
                foreach ($validated['answers'] as $answerData) {
                    Answer::where('question_id', $question->id)
                          ->where('letter', strtoupper($answerData['letter']))
                          ->update([
                              'answer_text' => $answerData['text'],
                              'is_correct'  => $answerData['is_correct'],
                          ]);
                }
            }

            DB::commit();

            $question->load('answers');

            return response()->json([
                'success' => true,
                'message' => 'Question mise à jour.',
                'data'    => $this->formatQuestion($question),
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la mise à jour : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UNE QUESTION
    // DELETE /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function destroy(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        // Supprimer le média si existant
        if ($question->media_url && $question->media_type !== 'none') {
            $path = str_replace(
                config('app.url') . '/storage/',
                '',
                $question->media_url
            );
            Storage::disk('public')->delete($path);
        }

        $round = $question->round_number;
        $question->delete();

        // Réordonner les questions restantes du même round
        $this->reorderQuestions($quiz->id, $round);

        return response()->json([
            'success' => true,
            'message' => 'Question supprimée.',
        ]);
    }

    // =========================================================
    // RÉORDONNER LES QUESTIONS D'UN ROUND
    // POST /api/v1/quizzes/{quiz}/questions/reorder
    // =========================================================
    public function reorder(Request $request, Quiz $quiz): JsonResponse
    {
        $this->checkQuizAccess($request, $quiz);

        $validated = $request->validate([
            'round_number' => 'required|integer|in:1,2,3,4',
            'order'        => 'required|array',
            'order.*'      => 'required|integer|exists:questions,id',
        ]);

        $round = $validated['round_number'];

        // Vérifier que toutes les questions appartiennent bien
        // à ce quiz et ce round
        $questionIds = Question::where('quiz_id', $quiz->id)
                               ->where('round_number', $round)
                               ->pluck('id')
                               ->toArray();

        $providedIds = $validated['order'];
        sort($questionIds);
        sort($providedIds);

        if ($questionIds !== $providedIds) {
            return response()->json([
                'success' => false,
                'message' => 'Les IDs de questions ne correspondent pas au round.',
            ], 422);
        }

        DB::beginTransaction();
        try {
            foreach ($validated['order'] as $index => $questionId) {
                Question::where('id', $questionId)
                        ->update(['question_order' => $index + 1]);
            }
            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Questions réordonnées.',
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors du réordonnancement.',
            ], 500);
        }
    }

    // =========================================================
    // DÉPLACER UNE QUESTION VERS UN AUTRE ROUND
    // PATCH /api/v1/quizzes/{quiz}/questions/{question}/move
    // =========================================================
    public function moveToRound(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        $validated = $request->validate([
            'target_round' => 'required|integer|in:1,2,3,4',
        ]);

        $targetRound = $validated['target_round'];
        $oldRound    = $question->round_number;

        if ($oldRound === $targetRound) {
            return response()->json([
                'success' => false,
                'message' => 'La question est déjà dans ce round.',
            ], 422);
        }

        // Vérifier la capacité du round cible
        $maxQ = self::MAX_QUESTIONS_PER_MODE[$quiz->game_mode][$targetRound]
                ?? self::ROUND_CONFIG[$targetRound]['max_questions'];

        $currentCount = Question::where('quiz_id', $quiz->id)
                                ->where('round_number', $targetRound)
                                ->count();

        if ($currentCount >= $maxQ) {
            return response()->json([
                'success' => false,
                'message' => "Le Round {$targetRound} est complet ({$maxQ} questions max).",
            ], 422);
        }

        $nextOrder = Question::where('quiz_id', $quiz->id)
                             ->where('round_number', $targetRound)
                             ->max('question_order') + 1;

        // Timer par défaut du nouveau round
        $newTimer = self::ROUND_CONFIG[$targetRound]['default_timer'];

        $question->update([
            'round_number'   => $targetRound,
            'question_order' => $nextOrder,
            'timer_seconds'  => $newTimer,
        ]);

        // Réordonner l'ancien round
        $this->reorderQuestions($quiz->id, $oldRound);

        return response()->json([
            'success' => true,
            'message' => "Question déplacée du Round {$oldRound} vers le Round {$targetRound}.",
            'data'    => $this->formatQuestion($question->fresh('answers')),
        ]);
    }

    // =========================================================
    // HELPERS PRIVÉS
    // =========================================================

    /**
     * Vérifier que l'utilisateur a accès au quiz
     */
    private function checkQuizAccess(Request $request, Quiz $quiz): void
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            abort(403, 'Accès non autorisé à ce quiz.');
        }
    }

    /**
     * Vérifier que la question appartient au quiz
     */
    private function checkQuestionBelongsToQuiz(
        Question $question,
        Quiz     $quiz
    ): void {
        if ($question->quiz_id !== $quiz->id) {
            abort(404, 'Cette question n\'appartient pas à ce quiz.');
        }
    }

    /**
     * Réordonner les questions après suppression
     */
    private function reorderQuestions(int $quizId, int $round): void
    {
        $questions = Question::where('quiz_id', $quizId)
                             ->where('round_number', $round)
                             ->orderBy('question_order')
                             ->get();

        foreach ($questions as $index => $q) {
            $q->update(['question_order' => $index + 1]);
        }
    }

    /**
     * Formater une question pour la réponse API
     */
    private function formatQuestion(Question $question): array
    {
        return [
            'id'             => $question->id,
            'round_number'   => $question->round_number,
            'round_name'     => $question->round_name,
            'question_order' => $question->question_order,
            'text'           => $question->question_text,
            'media_type'     => $question->media_type,
            'media_url'      => $question->media_url,
            'has_media'      => $question->has_media,
            'difficulty'     => $question->difficulty,
            'timer_seconds'  => $question->timer_seconds,
            'explanation'    => $question->explanation,
            'answers'        => $question->answers
                ->sortBy('letter')
                ->values()
                ->map(fn($a) => [
                    'id'         => $a->id,
                    'letter'     => $a->letter,
                    'text'       => $a->answer_text,
                    'is_correct' => $a->is_correct,
                ]),
        ];
    }

    /**
     * Messages de validation en français
     */
    private function validationMessages(): array
    {
        return [
            'round_number.required'       => 'Le numéro de round est obligatoire.',
            'round_number.in'             => 'Le round doit être 1, 2, 3 ou 4.',
            'question_text.required'      => 'Le texte de la question est obligatoire.',
            'question_text.max'           => 'La question ne peut pas dépasser 1000 caractères.',
            'media_type.in'               => 'Le type média doit être none, image ou audio.',
            'difficulty.in'               => 'La difficulté doit être easy, medium ou hard.',
            'timer_seconds.min'           => 'Le timer minimum est 5 secondes.',
            'timer_seconds.max'           => 'Le timer maximum est 60 secondes.',
            'answers.required'            => 'Les 4 réponses sont obligatoires.',
            'answers.size'                => 'Il faut exactement 4 réponses.',
            'answers.*.letter.required'   => 'La lettre de chaque réponse est obligatoire.',
            'answers.*.letter.in'         => 'La lettre doit être A, B, C ou D.',
            'answers.*.text.required'     => 'Le texte de chaque réponse est obligatoire.',
            'answers.*.is_correct.required'=> 'Indiquez si la réponse est correcte.',
        ];
    }
}