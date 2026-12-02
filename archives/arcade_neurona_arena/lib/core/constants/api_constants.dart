// lib/core/constants/api_constants.dart

import 'dart:io';

import 'package:flutter/foundation.dart';

class ApiConstants {
  ApiConstants._();

  // ==========================================
  // URLS PRODUCTION
  // ==========================================
  static const String _prodServerUrl = "https://apineurona.amzelitegames.com";

  static const String _localServerUrl = 'http://192.168.100.34';

  // ==========================================
  // DÉTECTION AUTO : PROD ou LOCAL
  // ==========================================
  static String get serverUrl {
    if (kReleaseMode) {
      return _prodServerUrl;
    }
    // En debug, utiliser le local si besoin
    if (kIsWeb) {
      return _prodServerUrl; // Web debug utilise aussi la prod
    }
    // return _localServerUrl;
    return _prodServerUrl;
  }

  static String get baseUrl => '$serverUrl/api/v1';

  // ... tous les endpoints restent identiques
  static const int connectTimeout = 30000;
  static const int receiveTimeout = 180000;



  // ==========================================
  // ENDPOINTS AUTH
  // ==========================================
  static const String login = '/login';
  static const String register = '/register';
  static const String logout = '/logout';
  static const String user = '/user';
  static const String profile = '/user/profile';

  // ==========================================
  // ENDPOINTS DASHBOARD
  // ==========================================
  static const String dashboard = '/dashboard';
  static const String dashboardQuizzes = '/dashboard/quizzes';

  // ==========================================
  // ENDPOINTS QUIZ
  // ==========================================
  static const String quizzes = '/quizzes';
  static String quizDetail(String id) => '/quizzes/$id';
  static String quizExport(String id) => '/quizzes/$id/export';
  static String quizPublish(String id) => '/quizzes/$id/publish';
  static String quizDuplicate(String id) => '/quizzes/$id/duplicate';
  static String quizShare(String id) => '/quizzes/$id/share';
  static String quizMedia(String id) => '/quizzes/$id/media';
  static String regenerateRound(String id) => '/quizzes/$id/regenerate-round';

  // ==========================================
  // ENDPOINTS QUESTIONS
  // ==========================================
  static String questions(String quizId) => '/quizzes/$quizId/questions';
  static String questionDetail(String quizId, int qId) =>
      '/quizzes/$quizId/questions/$qId';
  static String reorderQuestions(String quizId) =>
      '/quizzes/$quizId/questions/reorder';
  static String moveQuestion(String quizId, int qId) =>
      '/quizzes/$quizId/questions/$qId/move';

  // ==========================================
  // ENDPOINTS RÉPONSES
  // ==========================================
  static String answers(int questionId) => '/questions/$questionId/answers';
  static String answerDetail(int id) => '/answers/$id';
  static String setCorrect(int id) => '/answers/$id/set-correct';

  // ==========================================
  // ENDPOINTS CATÉGORIES
  // ==========================================
  static const String categories = '/categories';
  static String subcategories(int id) => '/categories/$id/subcategories';

  // ==========================================
  // ENDPOINTS DEEPSEEK
  // ==========================================
  static const String generateQuiz = '/generate-quiz';
  static const String deepseekTest = '/deepseek/test';
  static const String previewPrompt = '/deepseek/preview-prompt';

  // ==========================================
  // ENDPOINTS MÉDIAS
  // ==========================================
  static const String uploadImage = '/upload/image';
  static const String uploadAudio = '/upload/audio';
  static const String uploadReplace = '/upload/replace';
  static const String deleteUpload = '/upload';

  // ==========================================
  // ENDPOINTS PARTAGE
  // ==========================================
  static const String myShares = '/my-shares';
  static const String sharedWithMe = '/shared-with-me';
  static String shareAccess(String code) => '/shared/$code';
  static String shareDelete(String code) => '/shares/$code';

  // ==========================================
  // ENDPOINTS LIBRARY
  // ==========================================
  static const String library = '/library';
  static const String libraryCategories = '/library/categories';
  static const String libraryPopular = '/library/popular';
  static const String libraryRecent = '/library/recent';

  // ==========================================
  // ENDPOINT NEURONA ARENA (game)
  // ==========================================
  static String gameByCode(String code) => '/game/$code';
  static String gameCheck(String code) => '/game/$code/check';

  // ==========================================
  // ENDPOINTS ADMIN
  // ==========================================
  static const String adminDashboard = '/admin/dashboard';
  static const String adminUsers = '/admin/users';
  static const String adminQuizzes = '/admin/quizzes';
  static String adminUserDetail(int id) => '/admin/users/$id';
  static String adminUserToggle(int id) => '/admin/users/$id/toggle';
  static String adminQuizDetail(String id) => '/admin/quizzes/$id';
}
