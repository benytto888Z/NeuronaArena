// lib/core/services/deepseek_service.dart

import 'package:get/get.dart' hide Response;
import '../constants/api_constants.dart';
import 'api_service.dart';

class DeepSeekService extends GetxService {
  final ApiService _api = Get.find<ApiService>();

  // ==========================================
  // TESTER LA CONNEXION
  // ==========================================
  Future<Map<String, dynamic>> testConnection() async {
    final response = await _api.get(ApiConstants.deepseekTest);
    return {
      'success': response.data['success'] ?? false,
      'message': response.data['message'] ?? '',
    };
  }

  // ==========================================
  // PRÉVISUALISER LA CONFIGURATION
  // ==========================================
  Future<Map<String, dynamic>> previewPrompt({
    required String gameMode,
    int? categoryId,
    int? subcategoryId,
    String? customTopic,
  }) async {
    final response = await _api.post(
      ApiConstants.previewPrompt,
      data: {
        'game_mode':      gameMode,
        'category_id':    categoryId,
        'subcategory_id': subcategoryId,
        'custom_topic':   customTopic,
      },
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur preview');
  }

  // ==========================================
  // GÉNÉRER UN QUIZ COMPLET
  // ==========================================
  Future<Map<String, dynamic>> generateQuiz({
    required String gameMode,
    int? categoryId,
    int? subcategoryId,
    String language = 'fr',
    String difficulty = 'mixed',
    String? customTopic,
    String? title,
  }) async {
    final response = await _api.post(
      ApiConstants.generateQuiz,
      data: {
        'game_mode':      gameMode,
        'category_id':    categoryId,
        'subcategory_id': subcategoryId,
        'language':       language,
        'difficulty':     difficulty,
        'custom_topic':   customTopic,
        'title':          title,
      },
    );

    if (_api.isSuccess(response)) {
      return {
        'success': true,
        'message': _api.getMessage(response),
        'data':    _api.extractData(response),
      };
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur génération');
  }

  // ==========================================
  // REGÉNÉRER UN ROUND
  // ==========================================
  Future<Map<String, dynamic>> regenerateRound({
    required String quizId,
    required int roundNumber,
    bool replace = true,
  }) async {
    final response = await _api.post(
      ApiConstants.regenerateRound(quizId),
      data: {
        'round_number': roundNumber,
        'replace':      replace,
      },
    );

    if (_api.isSuccess(response)) {
      return {
        'success': true,
        'message': _api.getMessage(response),
        'data':    _api.extractData(response),
      };
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur regénération');
  }
}