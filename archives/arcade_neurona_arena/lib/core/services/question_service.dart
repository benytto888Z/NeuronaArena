// lib/core/services/question_service.dart

import 'package:get/get.dart' hide Response;
import '../constants/api_constants.dart';
import '../models/question_model.dart';
import 'api_service.dart';

class QuestionService extends GetxService {
  final ApiService _api = Get.find<ApiService>();

  // ==========================================
  // LISTE DES QUESTIONS D'UN QUIZ (groupées par round)
  // ==========================================
  Future<Map<String, dynamic>> getQuestions(String quizId) async {
    final response = await _api.get(ApiConstants.questions(quizId));

    if (_api.isSuccess(response)) {
      return {
        'quiz_id':    response.data['quiz_id'],
        'quiz_title': response.data['quiz_title'],
        'game_mode':  response.data['game_mode'],
        'data':       _api.extractData(response),
      };
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur chargement questions');
  }

  // ==========================================
  // DÉTAIL D'UNE QUESTION
  // ==========================================
  Future<QuestionModel> getQuestion(String quizId, int questionId) async {
    final response = await _api.get(
      ApiConstants.questionDetail(quizId, questionId),
    );

    if (_api.isSuccess(response)) {
      return QuestionModel.fromJson(_api.extractData(response));
    }

    throw Exception(_api.getMessage(response) ?? 'Question introuvable');
  }

  // ==========================================
  // CRÉER UNE QUESTION + 4 RÉPONSES
  // ==========================================
  Future<Map<String, dynamic>> createQuestion(
      String quizId,
      Map<String, dynamic> data,
      ) async {
    final response = await _api.post(
      ApiConstants.questions(quizId),
      data: data,
    );

    if (_api.isSuccess(response)) {
      return {
        'question':       _api.extractData(response),
        'round_progress': response.data['round_progress'],
        'message':        _api.getMessage(response),
      };
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur création question');
  }

  // ==========================================
  // MODIFIER UNE QUESTION
  // ==========================================
  Future<QuestionModel> updateQuestion(
      String quizId,
      int questionId,
      Map<String, dynamic> data,
      ) async {
    final response = await _api.put(
      ApiConstants.questionDetail(quizId, questionId),
      data: data,
    );

    if (_api.isSuccess(response)) {
      return QuestionModel.fromJson(_api.extractData(response));
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur mise à jour');
  }

  // ==========================================
  // SUPPRIMER UNE QUESTION
  // ==========================================
  Future<String> deleteQuestion(String quizId, int questionId) async {
    final response = await _api.delete(
      ApiConstants.questionDetail(quizId, questionId),
    );

    if (_api.isSuccess(response)) {
      return _api.getMessage(response) ?? 'Question supprimée';
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur suppression');
  }

  // ==========================================
  // DÉPLACER VERS UN AUTRE ROUND
  // ==========================================
  Future<QuestionModel> moveToRound(
      String quizId,
      int questionId,
      int targetRound,
      ) async {
    final response = await _api.patch(
      ApiConstants.moveQuestion(quizId, questionId),
      data: {'target_round': targetRound},
    );

    if (_api.isSuccess(response)) {
      return QuestionModel.fromJson(_api.extractData(response));
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur déplacement');
  }

  // ==========================================
  // CHANGER LA BONNE RÉPONSE
  // ==========================================
  Future<void> setCorrectAnswer(int answerId) async {
    final response = await _api.patch(ApiConstants.setCorrect(answerId));

    if (!_api.isSuccess(response)) {
      throw Exception(_api.getMessage(response) ?? 'Erreur');
    }
  }
}