import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../shared/services/api_service.dart';
import '../../../shared/models/question_model.dart';
import '../../../core/utils/helpers.dart';

class QuestionController extends GetxController {
  final ApiService _api = Get.find();
  final String quizId = Get.arguments['quiz_id'] as String;
  final String quizTitle = Get.arguments['quiz_title'] ?? 'Quiz';

  final isLoading = false.obs;
  final questionsByRound = <int, List<QuestionModel>>{}.obs;

  @override
  void onInit() {
    super.onInit();
    loadQuestions();
  }

  Future<void> loadQuestions() async {
    isLoading.value = true;
    try {
      final response = await _api.getQuestions(quizId);
      // Structure attendue: { success: true, data: { round_1: {...}, round_2: {...}, ... } }
      final Map<String, dynamic> data = response['data'] ?? {};
      final rounds = <int, List<QuestionModel>>{
        1: [],
        2: [],
        3: [],
        4: [],
      };

      for (int r = 1; r <= 4; r++) {
        // Utiliser round_1, round_2...
        final roundKey = 'round_$r';
        final roundData = data[roundKey];
        if (roundData != null && roundData is Map) {
          final List questionsData = roundData['questions'] ?? [];
          rounds[r] = questionsData
              .map((q) => QuestionModel.fromJson(q))
              .toList();
        }
      }
      questionsByRound.value = rounds;
    } catch (e) {
      Helpers.showError('Erreur chargement questions');
    } finally {
      isLoading.value = false;
    }
  }

  Future<void> deleteQuestion(QuestionModel question) async {
    final confirm = await Helpers.showConfirmDialog(
      title: 'Supprimer la question',
      message: 'Voulez-vous vraiment supprimer cette question ?',
      confirmText: 'Supprimer',
      confirmColor: Colors.red,
    );
    if (!confirm) return;

    try {
      await _api.deleteQuestion(question.id);
      await loadQuestions();
      Helpers.showSuccess('Question supprimée');
    } catch (e) {
      Helpers.showError('Erreur suppression');
    }
  }

  void editQuestion(QuestionModel question) {
    Get.toNamed('/backoffice/question/form', arguments: {
      'quiz_id': quizId,
      'question': question,
    })?.then((_) => loadQuestions());
  }

  void addQuestion(int roundNumber) {
    Get.toNamed('/backoffice/question/form', arguments: {
      'quiz_id': quizId,
      'round_number': roundNumber,
    })?.then((_) => loadQuestions());
  }
}