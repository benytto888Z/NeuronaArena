// lib/app/routes/app_routes.dart

abstract class AppRoutes {
  // AUTH
  static const String splash   = '/splash';
  static const String login    = '/login';
  static const String register = '/register';

  // DASHBOARD
  static const String dashboard = '/dashboard';

  // QUIZ
  static const String quizList   = '/quizzes';
  static const String quizCreate = '/quizzes/create';
  static const String quizEdit   = '/quizzes/:id/edit';
  static const String quizDetail = '/quizzes/:id';

  // QUESTIONS
  static const String questionList   = '/quizzes/:quizId/questions';
  static const String questionCreate = '/quizzes/:quizId/questions/create';
  static const String questionEdit   = '/quizzes/:quizId/questions/:id/edit';

  // DEEPSEEK
  static const String generateQuiz = '/generate';

  // SHARE & LIBRARY
  static const String myShares    = '/shares';
  static const String library     = '/library';

  // PROFILE
  static const String profile     = '/profile';

  // ADMIN
  static const String adminDashboard = '/admin';
  static const String adminUsers     = '/admin/users';
  static const String adminQuizzes   = '/admin/quizzes';
  // ==========================================
  // NEURONA ARENA (JEU)
  // ==========================================
  static const String gameHome       = '/game';
  static const String gameSetup      = '/game/setup';
  static const String gamePlaying    = '/game/play';
  static const String gameResults    = '/game/results';
}