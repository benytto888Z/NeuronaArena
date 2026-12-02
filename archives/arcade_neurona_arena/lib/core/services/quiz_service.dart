// lib/core/services/quiz_service.dart

import 'package:dio/dio.dart';
import 'package:get/get.dart' hide Response;
import '../constants/api_constants.dart';
import '../models/quiz_model.dart';
import '../models/paginated_model.dart';
import 'api_service.dart';

class QuizService extends GetxService {
  final ApiService _api = Get.find<ApiService>();

  // ==========================================
  // LISTE DES QUIZ DE L'UTILISATEUR
  // ==========================================
  Future<PaginatedModel<QuizModel>> getMyQuizzes({
    int page = 1,
    int perPage = 10,
    String? search,
    String? status,
    String? source,
    int? categoryId,
    String sortBy = 'created_at',
    String sortDir = 'desc',
  }) async {
    final queryParams = <String, dynamic>{
      'page':     page,
      'per_page': perPage,
      'sort_by':  sortBy,
      'sort_dir': sortDir,
    };

    if (search != null && search.isNotEmpty) queryParams['search'] = search;
    if (status != null && status.isNotEmpty) queryParams['status'] = status;
    if (source != null && source.isNotEmpty) queryParams['source'] = source;
    if (categoryId != null) queryParams['category_id'] = categoryId;

    final response = await _api.get(
      ApiConstants.quizzes,
      queryParameters: queryParams,
    );

    if (_api.isSuccess(response)) {
      final data = _api.extractData(response);
      return PaginatedModel.fromJson(data, QuizModel.fromJson);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur chargement quiz');
  }

  // ==========================================
  // DÉTAIL D'UN QUIZ
  // ==========================================
  Future<Map<String, dynamic>> getQuizDetail(String quizId) async {
    final response = await _api.get(ApiConstants.quizDetail(quizId));

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Quiz introuvable');
  }

  // ==========================================
  // CRÉER UN QUIZ
  // ==========================================
  Future<QuizModel> createQuiz({
    required String title,
    String? description,
    int? categoryId,
    int? subcategoryId,
    String language = 'fr',
    String difficulty = 'mixed',
    String gameMode = 'all',
    bool isPublic = false,
  }) async {
    final response = await _api.post(
      ApiConstants.quizzes,
      data: {
        'title':          title,
        'description':    description,
        'category_id':    categoryId,
        'subcategory_id': subcategoryId,
        'language':       language,
        'difficulty':     difficulty,
        'game_mode':      gameMode,
        'is_public':      isPublic,
      },
    );

    if (_api.isSuccess(response)) {
      final data = _api.extractData(response);
      return QuizModel.fromJson(data['quiz']);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur création quiz');
  }

  // ==========================================
  // MODIFIER UN QUIZ
  // ==========================================
  Future<QuizModel> updateQuiz(
      String quizId,
      Map<String, dynamic> data,
      ) async {
    final response = await _api.put(
      ApiConstants.quizDetail(quizId),
      data: data,
    );

    if (_api.isSuccess(response)) {
      final resData = _api.extractData(response);
      return QuizModel.fromJson(resData);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur mise à jour');
  }

  // ==========================================
  // SUPPRIMER UN QUIZ
  // ==========================================
  Future<String> deleteQuiz(String quizId) async {
    final response = await _api.delete(ApiConstants.quizDetail(quizId));

    if (_api.isSuccess(response)) {
      return _api.getMessage(response) ?? 'Quiz supprimé';
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur suppression');
  }

  // ==========================================
  // PUBLIER UN QUIZ
  // ==========================================
  Future<Map<String, dynamic>> publishQuiz(String quizId) async {
    final response = await _api.patch(ApiConstants.quizPublish(quizId));

    if (_api.isSuccess(response)) {
      return {
        'success': true,
        'message': _api.getMessage(response),
        'data':    _api.extractData(response),
      };
    }

    // Retourner les détails d'erreur (questions manquantes etc.)
    final resData = response.data;
    return {
      'success':  false,
      'message':  resData['message'] ?? 'Erreur publication',
      'missing':  resData['missing'],
      'problems': resData['problems'],
    };
  }

  // ==========================================
  // DUPLIQUER UN QUIZ
  // ==========================================
  Future<QuizModel> duplicateQuiz(String quizId) async {
    final response = await _api.post(ApiConstants.quizDuplicate(quizId));

    if (_api.isSuccess(response)) {
      final data = _api.extractData(response);
      return QuizModel.fromJson(data['quiz']);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur duplication');
  }

  // ==========================================
  // EXPORT JSON
  // ==========================================
  Future<Map<String, dynamic>> exportJson(String quizId) async {
    final response = await _api.get(ApiConstants.quizExport(quizId));

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur export');
  }
}