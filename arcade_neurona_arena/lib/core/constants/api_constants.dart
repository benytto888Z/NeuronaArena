// lib/core/constants/api_constants.dart

import 'dart:io';

import 'package:flutter/foundation.dart';

class ApiConstants {
  ApiConstants._();

  // ==========================================
  // BASE URL - Changer selon l'environnement
  // ==========================================
  //static const String baseUrl = 'http://127.0.0.1:8000/api/v1';
  // static const String baseUrl = 'https://votre-domaine.com/api/v1';
 /* static String get baseUrl {
    if (kIsWeb) {
      // Sur Web (Chrome), localhost fonctionne directement
      // return 'http://127.0.0.1:8000/api/v1';
      return 'http://localhost:8000/api/v1';
    }
    // Sur Android émulateur, utiliser 10.0.2.2
    // Sur device physique Android/iOS, utiliser l'IP de votre PC
   // return 'http://10.0.2.2:8000/api/v1';
     return 'http://192.168.100.34:8000/api/v1'; // Votre IP locale
  }*/

  // ==========================================
  // IP de votre PC sur le réseau local
  // ==========================================
  static const String _serverIp = '192.168.100.34';

  // ==========================================
  // BASE URL selon la plateforme
  // ==========================================
  static String get baseUrl {
    if (kIsWeb) {
      // Flutter Web : utiliser le hostname ou l'IP
      // Si même machine : neurona-api.local
      // Si machine différente : IP du PC
      return 'http://$_serverIp/api/v1';
    }

    try {
      if (Platform.isAndroid || Platform.isIOS) {
        // Mobile : toujours l'IP du PC
        return 'http://$_serverIp/api/v1';
      }

      if (Platform.isWindows || Platform.isLinux || Platform.isMacOS) {
        // Desktop : localhost ou IP
        return 'http://$_serverIp/api/v1';
      }
    } catch (_) {}

    return 'http://$_serverIp/api/v1';
  }

  // ==========================================
  // URL DU SERVEUR (pour les images/audio)
  // ==========================================
  static String get serverUrl => 'http://$_serverIp';

  static const int connectTimeout = 30000;  // 30s
  static const int receiveTimeout = 180000; // 180s (DeepSeek long)

  // ==========================================
  // ENDPOINTS AUTH
  // ==========================================
  static const String login    = '/login';
  static const String register = '/register';
  static const String logout   = '/logout';
  static const String user     = '/user';
  static const String profile  = '/user/profile';

  // ==========================================
  // ENDPOINTS DASHBOARD
  // ==========================================
  static const String dashboard        = '/dashboard';
  static const String dashboardQuizzes = '/dashboard/quizzes';

  // ==========================================
  // ENDPOINTS QUIZ
  // ==========================================
  static const String quizzes = '/quizzes';
  static String quizDetail(String id)  => '/quizzes/$id';
  static String quizExport(String id)  => '/quizzes/$id/export';
  static String quizPublish(String id) => '/quizzes/$id/publish';
  static String quizDuplicate(String id) => '/quizzes/$id/duplicate';
  static String quizShare(String id)   => '/quizzes/$id/share';
  static String quizMedia(String id)   => '/quizzes/$id/media';
  static String regenerateRound(String id) => '/quizzes/$id/regenerate-round';

  // ==========================================
  // ENDPOINTS QUESTIONS
  // ==========================================
  static String questions(String quizId)  => '/quizzes/$quizId/questions';
  static String questionDetail(String quizId, int qId)
  => '/quizzes/$quizId/questions/$qId';
  static String reorderQuestions(String quizId)
  => '/quizzes/$quizId/questions/reorder';
  static String moveQuestion(String quizId, int qId)
  => '/quizzes/$quizId/questions/$qId/move';

  // ==========================================
  // ENDPOINTS RÉPONSES
  // ==========================================
  static String answers(int questionId)  => '/questions/$questionId/answers';
  static String answerDetail(int id)     => '/answers/$id';
  static String setCorrect(int id)       => '/answers/$id/set-correct';

  // ==========================================
  // ENDPOINTS CATÉGORIES
  // ==========================================
  static const String categories = '/categories';
  static String subcategories(int id) => '/categories/$id/subcategories';

  // ==========================================
  // ENDPOINTS DEEPSEEK
  // ==========================================
  static const String generateQuiz    = '/generate-quiz';
  static const String deepseekTest    = '/deepseek/test';
  static const String previewPrompt   = '/deepseek/preview-prompt';

  // ==========================================
  // ENDPOINTS MÉDIAS
  // ==========================================
  static const String uploadImage  = '/upload/image';
  static const String uploadAudio  = '/upload/audio';
  static const String uploadReplace= '/upload/replace';
  static const String deleteUpload = '/upload';

  // ==========================================
  // ENDPOINTS PARTAGE
  // ==========================================
  static const String myShares     = '/my-shares';
  static const String sharedWithMe = '/shared-with-me';
  static String shareAccess(String code) => '/shared/$code';
  static String shareDelete(String code) => '/shares/$code';

  // ==========================================
  // ENDPOINTS LIBRARY
  // ==========================================
  static const String library           = '/library';
  static const String libraryCategories = '/library/categories';
  static const String libraryPopular    = '/library/popular';
  static const String libraryRecent     = '/library/recent';

  // ==========================================
  // ENDPOINT NEURONA ARENA (game)
  // ==========================================
  static String gameByCode(String code)       => '/game/$code';
  static String gameCheck(String code)        => '/game/$code/check';

  // ==========================================
  // ENDPOINTS ADMIN
  // ==========================================
  static const String adminDashboard = '/admin/dashboard';
  static const String adminUsers     = '/admin/users';
  static const String adminQuizzes   = '/admin/quizzes';
  static String adminUserDetail(int id)  => '/admin/users/$id';
  static String adminUserToggle(int id)  => '/admin/users/$id/toggle';
  static String adminQuizDetail(String id) => '/admin/quizzes/$id';
}