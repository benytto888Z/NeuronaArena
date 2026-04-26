<?php

// routes/api.php

use App\Http\Controllers\AnswerController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DeepSeekController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\PublicQuizController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\ShareController;
use App\Http\Controllers\SuperAdminController;
use App\Http\Controllers\UserDashboardController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // ===========================================================
    // ROUTES PUBLIQUES (sans authentification)
    // ===========================================================
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/quizzes/public', [QuizController::class, 'publicIndex']);

    // Récupérer un quiz par quiz_id (endpoint critique pour Neurona Arena)
    Route::get('/game/{quiz_id}', [QuizController::class, 'getByQuizId']);

    // ⭐ ENDPOINT CRITIQUE NEURONA ARENA
    // Récupérer le JSON complet d'une partie par quiz_id
    Route::get('/game/{quizId}', [GameController::class, 'getByCode']);
    Route::get('/game/{quizId}/check', [GameController::class, 'checkCode']);

    // Catégories publiques (pour Neurona Arena - sélection thème)
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{category}/subcategories',
        [CategoryController::class, 'subcategories']);

    // Bibliothèque publique
    Route::prefix('library')->group(function () {
        Route::get('/', [PublicQuizController::class, 'library']);
        Route::get('/categories', [PublicQuizController::class, 'categories']);
        Route::get('/popular', [PublicQuizController::class, 'popular']);
        Route::get('/recent', [PublicQuizController::class, 'recent']);
    });

    // Accéder à un quiz partagé (public)
    Route::get('/shared/{shareCode}', [ShareController::class, 'accessShare']);

    // ===========================================================
    // ROUTES AUTHENTIFIÉES (tous les users connectés)
    // ===========================================================
    Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

        // Auth
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/user', [AuthController::class, 'user']);
        Route::put('/user/profile', [AuthController::class, 'updateProfile']);

        // Dashboard utilisateur
        Route::get('/dashboard', [UserDashboardController::class, 'index']);
        Route::get('/dashboard/quizzes', [UserDashboardController::class, 'myQuizzes']);
        // Dupliquer un quiz
        Route::post('/quizzes/{quiz}/duplicate', [QuizController::class, 'duplicate']);

        // Quiz (CRUD - seulement ses propres quiz)
        Route::apiResource('/quizzes', QuizController::class);

        // Export JSON pour Neurona Arena
        Route::get('/quizzes/{quiz}/export', [QuizController::class, 'exportJson']);

        // Questions
        Route::apiResource('/quizzes/{quiz}/questions', QuestionController::class);

        // Réponses
        Route::post('/questions/{question}/answers',
            [AnswerController::class, 'storeAll']);
        Route::put('/answers/{answer}',
            [AnswerController::class, 'update']);
        Route::delete('/answers/{answer}',
            [AnswerController::class, 'destroy']);

        // Génération DeepSeek
        Route::post('/generate-quiz', [DeepSeekController::class, 'generateQuiz']);

        // Upload médias
        Route::post('/upload/image', [MediaController::class, 'uploadImage']);
        Route::post('/upload/audio', [MediaController::class, 'uploadAudio']);
        Route::delete('/upload', [MediaController::class, 'deleteMedia']);

        // Catégories (modification réservée superadmin)
        Route::get('/categories/{category}', [CategoryController::class, 'show']);

        // ===========================================================
        // ROUTES SUPERADMIN UNIQUEMENT
        // ===========================================================
        Route::middleware('superadmin')->prefix('admin')->group(function () {

            // Dashboard SuperAdmin
            Route::get('/dashboard', [SuperAdminController::class, 'dashboard']);

            // Gestion utilisateurs
            Route::get('/users', [SuperAdminController::class, 'listUsers']);
            Route::get('/users/{user}', [SuperAdminController::class, 'showUser']);
            Route::put('/users/{user}', [SuperAdminController::class, 'updateUser']);
            Route::delete('/users/{user}', [SuperAdminController::class, 'deleteUser']);
            Route::patch('/users/{user}/toggle', [SuperAdminController::class, 'toggleUserStatus']);

            // Gestion de tous les quiz
            Route::get('/quizzes', [SuperAdminController::class, 'listAllQuizzes']);
            Route::put('/quizzes/{quiz}', [SuperAdminController::class, 'updateQuiz']);
            Route::delete('/quizzes/{quiz}', [SuperAdminController::class, 'deleteQuiz']);

            // CRUD Catégories (admin uniquement)
            Route::post('/categories', [CategoryController::class, 'store']);
            Route::put('/categories/{category}', [CategoryController::class, 'update']);
            Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);
        });

        // =========================================================
        // QUESTIONS
        // =========================================================
        Route::get(
            '/quizzes/{quiz}/questions',
            [QuestionController::class, 'index']
        );
        Route::post(
            '/quizzes/{quiz}/questions',
            [QuestionController::class, 'store']
        );
        Route::get(
            '/quizzes/{quiz}/questions/{question}',
            [QuestionController::class, 'show']
        );
        Route::put(
            '/quizzes/{quiz}/questions/{question}',
            [QuestionController::class, 'update']
        );
        Route::delete(
            '/quizzes/{quiz}/questions/{question}',
            [QuestionController::class, 'destroy']
        );

        // Réordonner les questions d'un round
        Route::post(
            '/quizzes/{quiz}/questions/reorder',
            [QuestionController::class, 'reorder']
        );

        // Déplacer vers un autre round
        Route::patch(
            '/quizzes/{quiz}/questions/{question}/move',
            [QuestionController::class, 'moveToRound']
        );

        // =========================================================
        // RÉPONSES
        // =========================================================

        // Créer/remplacer les 4 réponses d'une question
        Route::post(
            '/questions/{question}/answers',
            [AnswerController::class, 'storeAll']
        );

        // Modifier une réponse individuelle (texte + is_correct)
        Route::put(
            '/answers/{answer}',
            [AnswerController::class, 'update']
        );

        // Modifier uniquement le texte d'une réponse
        Route::patch(
            '/answers/{answer}/text',
            [AnswerController::class, 'updateText']
        );

        // Définir UNE réponse comme correcte
        // (remet automatiquement les autres à false)
        Route::patch(
            '/answers/{answer}/set-correct',
            [AnswerController::class, 'setCorrect']
        );

        // Supprimer une réponse (déconseillé)
        Route::delete(
            '/answers/{answer}',
            [AnswerController::class, 'destroy']
        );

        // =========================================================
        // MÉDIAS
        // =========================================================

        // Upload image (avec ou sans question_id)
        Route::post('/upload/image', [MediaController::class, 'uploadImage']);

        // Upload audio (avec ou sans question_id)
        Route::post('/upload/audio', [MediaController::class, 'uploadAudio']);

        // Remplacer un média existant
        Route::post('/upload/replace', [MediaController::class, 'replaceMedia']);

        // Supprimer le média d'une question
        Route::delete('/upload', [MediaController::class, 'deleteMedia']);

        // Lister tous les médias d'un quiz
        Route::get(
            '/quizzes/{quiz}/media',
            [MediaController::class, 'listQuizMedia']
        );

        // Partage
        Route::post('/quizzes/{quiz}/share',
            [ShareController::class, 'createShare']);
        Route::get('/my-shares',
            [ShareController::class, 'myShares']);
        Route::get('/shared-with-me',
            [ShareController::class, 'sharedWithMe']);
        Route::delete('/shares/{shareCode}',
            [ShareController::class, 'deleteShare']);
        Route::post('/shared/{shareCode}/duplicate',
            [ShareController::class, 'duplicateFromShare']);

        // =========================================================
        // DEEPSEEK - GÉNÉRATION AUTOMATIQUE
        // =========================================================

        // Générer un quiz complet
        Route::post(
            '/generate-quiz',
            [DeepSeekController::class, 'generateQuiz']
        );

        // Regénérer un round spécifique
        Route::post(
            '/quizzes/{quiz}/regenerate-round',
            [DeepSeekController::class, 'regenerateRound']
        );

        // Tester la connexion API
        Route::get(
            '/deepseek/test',
            [DeepSeekController::class, 'testConnection']
        );

        // Prévisualiser la configuration avant génération
        Route::post(
            '/deepseek/preview-prompt',
            [DeepSeekController::class, 'previewPrompt']
        );

        Route::patch('/quizzes/{quiz}/publish', [QuizController::class, 'publish']);

    });
});
