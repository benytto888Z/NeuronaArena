// lib/features/question/controllers/question_list_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/models/question_model.dart';
import '../../../core/services/question_service.dart';
import '../../../core/utils/helpers.dart';

class QuestionListController extends GetxController {
  final QuestionService _questionService = Get.find<QuestionService>();

  // ==========================================
  // ÉTATS
  // ==========================================
  final RxBool   isLoading  = true.obs;
  final RxString error      = ''.obs;
  final RxInt    activeRound = 1.obs;
  final RxString quizTitle  = ''.obs;
  final RxString gameMode   = 'all'.obs;

  // Questions groupées par round
  final RxMap<int, List<QuestionModel>> questionsByRound =
      <int, List<QuestionModel>>{}.obs;

  // Quiz ID passé en paramètre
  String get quizId => Get.parameters['quizId'] ?? '';

  @override
  void onInit() {
    super.onInit();
    fetchQuestions();
  }

  // ==========================================
  // CHARGER LES QUESTIONS
  // ==========================================
  Future<void> fetchQuestions() async {
    isLoading.value = true;
    error.value     = '';

    try {
      final result = await _questionService.getQuestions(quizId);

      quizTitle.value = result['quiz_title'] ?? '';
      gameMode.value  = result['game_mode'] ?? 'all';

      final data = result['data'] as Map<String, dynamic>;

      // Parser les questions par round
      final Map<int, List<QuestionModel>> parsed = {};
      for (int round = 1; round <= 4; round++) {
        final key = 'round$round';
        if (data.containsKey(key)) {
          final roundData = data[key] as Map<String, dynamic>;
          final questions = roundData['questions'] as List? ?? [];
          parsed[round] = questions
              .map((q) => QuestionModel.fromJson(q as Map<String, dynamic>))
              .toList();
        } else {
          parsed[round] = [];
        }
      }

      questionsByRound.value = parsed;
    } catch (e) {
      error.value = e.toString().replaceAll('Exception: ', '');
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // REFRESH
  // ==========================================
  // Future<void> refresh() async => await fetchQuestions();
  Future<void> refresh() async {
    // Forcer la mise à jour
    questionsByRound.clear();
    await fetchQuestions();
  }
  // ==========================================
  // CHANGER LE ROUND ACTIF
  // ==========================================
  void setActiveRound(int round) {
    activeRound.value = round;
  }

  // ==========================================
  // QUESTIONS DU ROUND ACTIF
  // ==========================================
  List<QuestionModel> get currentQuestions =>
      questionsByRound[activeRound.value] ?? [];

  int questionsCountForRound(int round) =>
      questionsByRound[round]?.length ?? 0;

  int get totalQuestionsCount =>
      questionsByRound.values.fold(0, (sum, list) => sum + list.length);

  // ==========================================
  // MAX QUESTIONS PAR ROUND
  // ==========================================
  int maxQuestionsForRound(int round) {
    final config = {
      '3_players': {1: 9, 2: 8, 3: 6, 4: 5},
      '2_players': {1: 7, 2: 6, 3: 5, 4: 5},
      '1_player':  {1: 6, 2: 5, 3: 4, 4: 5},
      'all':       {1: 9, 2: 8, 3: 6, 4: 5},
    };
    return config[gameMode.value]?[round] ?? 9;
  }

  bool isRoundFull(int round) =>
      questionsCountForRound(round) >= maxQuestionsForRound(round);

  // ==========================================
  // SUPPRIMER UNE QUESTION
  // ==========================================
  Future<void> deleteQuestion(QuestionModel question) async {
    if (question.id == null) return;

    final confirm = await Helpers.showConfirmDialog(
      title:        'Supprimer la question',
      message:      'Supprimer cette question ?\n"${question.text}"',
      confirmText:  'Supprimer',
      confirmColor: AppColors.error,
    );

    if (!confirm) return;

    try {
      await _questionService.deleteQuestion(quizId, question.id!);
      Helpers.showSuccess('Question supprimée');
      await refresh();
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }

  // ==========================================
  // DÉPLACER VERS UN AUTRE ROUND
  // ==========================================
  Future<void> moveQuestion(QuestionModel question, int targetRound) async {
    if (question.id == null) return;

    if (isRoundFull(targetRound)) {
      Helpers.showWarning(
        'Le Round $targetRound est plein (max ${maxQuestionsForRound(targetRound)} questions)',
      );
      return;
    }

    try {
      await _questionService.moveToRound(quizId, question.id!, targetRound);
      Helpers.showSuccess(
        'Question déplacée vers ${AppConstants.roundNames[targetRound]}',
      );
      await refresh();
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }
}