// lib/features/question/controllers/question_form_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../core/models/answer_model.dart';
import '../../../core/models/question_model.dart';
import '../../../core/services/media_service.dart';
import '../../../core/services/question_service.dart';
import '../../../core/utils/helpers.dart';

class QuestionFormController extends GetxController {
  final QuestionService _questionService = Get.find<QuestionService>();

  // ==========================================
  // FORM CONTROLLERS
  // ==========================================
  final formKey                = GlobalKey<FormState>();
  final questionTextController = TextEditingController();
  final explanationController  = TextEditingController();
  final answerAController      = TextEditingController();
  final answerBController      = TextEditingController();
  final answerCController      = TextEditingController();
  final answerDController      = TextEditingController();

  // ==========================================
  // ÉTATS QUESTION
  // ==========================================
  final RxBool   isSaving      = false.obs;
  final RxBool   isEditing     = false.obs;
  final RxInt    selectedRound = 1.obs;
  final RxString correctAnswer = 'A'.obs;
  final RxString difficulty    = 'medium'.obs;
  final RxInt    timerSeconds  = 15.obs;

  // ==========================================
  // ÉTATS MÉDIA
  // ==========================================
  final RxString mediaType        = 'none'.obs;
  final RxString mediaUrl         = ''.obs;
  final RxBool   isUploading      = false.obs;
  final RxDouble uploadProgress   = 0.0.obs;

  // ==========================================
  // QUIZ INFO
  // ==========================================
  String quizId = '';
  QuestionModel? editingQuestion;

  // ==========================================
  // INIT POUR CRÉATION
  // ==========================================
  void initForCreate({
    required String quizId,
    required int round,
  }) {
    this.quizId     = quizId;
    isEditing.value = false;
    editingQuestion = null;

    selectedRound.value = round;
    correctAnswer.value = 'A';
    difficulty.value    = _defaultDifficulty(round);
    timerSeconds.value  = _defaultTimer(round);

    _clearAllFields();
  }

  // ==========================================
  // INIT POUR ÉDITION
  // ==========================================
  void initForEdit({
    required String quizId,
    required QuestionModel question,
  }) {
    this.quizId     = quizId;
    editingQuestion = question;
    isEditing.value = true;

    // Options
    selectedRound.value = question.roundNumber;
    difficulty.value    = question.difficulty;
    timerSeconds.value  = question.timerSeconds;

    // Textes
    questionTextController.text = question.text;
    explanationController.text  = question.explanation ?? '';

    // Média existant
    mediaType.value = question.mediaType;
    mediaUrl.value  = question.mediaUrl ?? '';

    // Réponses
    for (final answer in question.answers) {
      switch (answer.letter) {
        case 'A': answerAController.text = answer.text; break;
        case 'B': answerBController.text = answer.text; break;
        case 'C': answerCController.text = answer.text; break;
        case 'D': answerDController.text = answer.text; break;
      }
      if (answer.isCorrect) {
        correctAnswer.value = answer.letter;
      }
    }
  }

  // ==========================================
  // SAUVEGARDER
  // ==========================================
  Future<bool> saveQuestion() async {
    if (!formKey.currentState!.validate()) return false;

    // Vérifier que les 4 réponses sont différentes
    final answers = [
      answerAController.text.trim(),
      answerBController.text.trim(),
      answerCController.text.trim(),
      answerDController.text.trim(),
    ];

    if (answers.toSet().length != 4) {
      Helpers.showWarning('Les 4 réponses doivent être différentes');
      return false;
    }

    isSaving.value = true;

    try {
      final data = {
        'round_number':  selectedRound.value,
        'question_text': questionTextController.text.trim(),
        'difficulty':    difficulty.value,
        'timer_seconds': timerSeconds.value,
        'explanation':   explanationController.text.trim().isEmpty
            ? null
            : explanationController.text.trim(),

        // ✅ Média inclus dans la sauvegarde
        'media_type': mediaType.value,
        'media_url':  mediaUrl.value.isNotEmpty ? mediaUrl.value : null,

        'answers': [
          {
            'letter':     'A',
            'text':       answerAController.text.trim(),
            'is_correct': correctAnswer.value == 'A',
          },
          {
            'letter':     'B',
            'text':       answerBController.text.trim(),
            'is_correct': correctAnswer.value == 'B',
          },
          {
            'letter':     'C',
            'text':       answerCController.text.trim(),
            'is_correct': correctAnswer.value == 'C',
          },
          {
            'letter':     'D',
            'text':       answerDController.text.trim(),
            'is_correct': correctAnswer.value == 'D',
          },
        ],
      };

      if (isEditing.value && editingQuestion?.id != null) {
        await _questionService.updateQuestion(
          quizId, editingQuestion!.id!, data,
        );
      } else {
        await _questionService.createQuestion(quizId, data);
      }

      return true;

    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
      return false;
    } finally {
      isSaving.value = false;
    }
  }

  // ==========================================
  // UPLOAD IMAGE
  // ==========================================
  Future<void> uploadImage(String filePath) async {
    isUploading.value    = true;
    uploadProgress.value = 0.0;

    try {
      final mediaService = Get.find<MediaService>();

      final result = await mediaService.uploadImage(
        filePath:   filePath,
        questionId: editingQuestion?.id,
        onProgress: (sent, total) {
          uploadProgress.value = sent / total;
        },
      );

      mediaType.value = 'image';
      mediaUrl.value  = result['url'] ?? '';

      Helpers.showSuccess('Image uploadée avec succès !');

    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    } finally {
      isUploading.value    = false;
      uploadProgress.value = 0.0;
    }
  }

  // ==========================================
  // UPLOAD AUDIO
  // ==========================================
  Future<void> uploadAudio(String filePath) async {
    isUploading.value    = true;
    uploadProgress.value = 0.0;

    try {
      final mediaService = Get.find<MediaService>();

      final result = await mediaService.uploadAudio(
        filePath:   filePath,
        questionId: editingQuestion?.id,
        onProgress: (sent, total) {
          uploadProgress.value = sent / total;
        },
      );

      mediaType.value = 'audio';
      mediaUrl.value  = result['url'] ?? '';

      Helpers.showSuccess('Audio uploadé avec succès !');

    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    } finally {
      isUploading.value    = false;
      uploadProgress.value = 0.0;
    }
  }

  // ==========================================
  // SUPPRIMER LE MÉDIA
  // ==========================================
  void removeMedia() {
    mediaType.value = 'none';
    mediaUrl.value  = '';
  }

  // ==========================================
  // CHANGER LA BONNE RÉPONSE
  // ==========================================
  void setCorrectAnswer(String letter) {
    correctAnswer.value = letter;
  }

  // ==========================================
  // VIDER POUR NOUVELLE QUESTION
  // ==========================================
  void clearFormForNext() {
    questionTextController.clear();
    explanationController.clear();
    answerAController.clear();
    answerBController.clear();
    answerCController.clear();
    answerDController.clear();

    // Reset réponse correcte
    correctAnswer.value = 'A';

    // ✅ Reset le média
    mediaType.value = 'none';
    mediaUrl.value  = '';

    // Reset upload
    isUploading.value    = false;
    uploadProgress.value = 0.0;

    // Garder : round, difficulté, timer
    // pour faciliter l'ajout en série

    // Reset validation du formulaire
    formKey.currentState?.reset();
  }

  // ==========================================
  // HELPERS PRIVÉS
  // ==========================================
  void _clearAllFields() {
    questionTextController.clear();
    explanationController.clear();
    answerAController.clear();
    answerBController.clear();
    answerCController.clear();
    answerDController.clear();

    correctAnswer.value  = 'A';
    mediaType.value      = 'none';
    mediaUrl.value       = '';
    isUploading.value    = false;
    uploadProgress.value = 0.0;
  }

  String _defaultDifficulty(int round) {
    return switch (round) {
      1 => 'easy',
      2 => 'medium',
      3 => 'medium',
      4 => 'hard',
      _ => 'medium',
    };
  }

  int _defaultTimer(int round) {
    return switch (round) {
      1 => 15,
      2 => 8,
      3 => 12,
      4 => 15,
      _ => 15,
    };
  }

  // ==========================================
  // GETTERS UTILES
  // ==========================================
  bool get hasMedia => mediaType.value != 'none' && mediaUrl.value.isNotEmpty;
  bool get hasImage => mediaType.value == 'image';
  bool get hasAudio => mediaType.value == 'audio';

  @override
  void onClose() {
    questionTextController.dispose();
    explanationController.dispose();
    answerAController.dispose();
    answerBController.dispose();
    answerCController.dispose();
    answerDController.dispose();
    super.onClose();
  }
}