import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import '../../../shared/services/api_service.dart';
import '../../../shared/models/question_model.dart';
import '../../../shared/models/answer_model.dart';
import '../../../core/utils/helpers.dart';

class QuestionFormController extends GetxController {
  final ApiService _api = Get.find();
  final String quizId = Get.arguments['quiz_id'];
  final QuestionModel? existingQuestion = Get.arguments['question'];
  final int? preSelectedRound = Get.arguments['round_number'];

  final isEditing = false.obs;
  final isLoading = false.obs;

  // Formulaire
  final formKey = GlobalKey<FormState>();
  final roundNumber = 1.obs;
  final textController = TextEditingController();
  final mediaType = 'none'.obs;
  final mediaUrl = ''.obs;
  final difficulty = 'moyen'.obs;
  final timerController = TextEditingController();
  final explanationController = TextEditingController();

  // Réponses
  final answers = <AnswerModel>[].obs;

  // Upload
  final mediaFile = Rxn<XFile>();

  @override
  void onInit() {
    super.onInit();
    if (existingQuestion != null) {
      isEditing.value = true;
      _loadQuestionData();
    } else {
      roundNumber.value = preSelectedRound ?? 1;
      _initEmptyAnswers();
    }
  }

  void _loadQuestionData() {
    final q = existingQuestion!;
    roundNumber.value = q.roundNumber;
    textController.text = q.text;
    mediaType.value = q.mediaType;
    mediaUrl.value = q.mediaUrl ?? '';
    difficulty.value = q.difficulty;
    timerController.text = q.timerSeconds.toString();
    explanationController.text = q.explanation ?? '';
    answers.assignAll(q.answers);
    if (answers.length != 4) _initEmptyAnswers();
  }

  void _initEmptyAnswers() {
    answers.assignAll([
      AnswerModel(id: 0, letter: 'A', text: '', isCorrect: false),
      AnswerModel(id: 0, letter: 'B', text: '', isCorrect: false),
      AnswerModel(id: 0, letter: 'C', text: '', isCorrect: false),
      AnswerModel(id: 0, letter: 'D', text: '', isCorrect: false),
    ]);
  }

  void updateAnswerText(String letter, String text) {
    final index = answers.indexWhere((a) => a.letter == letter);
    if (index != -1) {
      final old = answers[index];
      answers[index] = AnswerModel(
        id: old.id,
        letter: old.letter,
        text: text,
        isCorrect: old.isCorrect,
      );
      answers.refresh();
    }
  }

  void setCorrectAnswer(String letter) {
    for (int i = 0; i < answers.length; i++) {
      final old = answers[i];
      answers[i] = AnswerModel(
        id: old.id,
        letter: old.letter,
        text: old.text,
        isCorrect: old.letter == letter,
      );
    }
    answers.refresh();
  }

  Future<void> pickMediaFile() async {
    final picker = ImagePicker();
    XFile? file;
    if (mediaType.value == 'image') {
      file = await picker.pickImage(source: ImageSource.gallery);
    } else if (mediaType.value == 'audio') {
      file = await picker.pickMedia();
    } else {
      return;
    }
    if (file != null) {
      mediaFile.value = file;
      Helpers.showInfo('Fichier sélectionné: ${file.name}');
    }
  }

  Future<void> saveQuestion() async {
    if (!formKey.currentState!.validate()) return;
    if (answers.any((a) => a.text.isEmpty)) {
      Helpers.showError('Les 4 réponses doivent être remplies');
      return;
    }
    if (answers.where((a) => a.isCorrect).length != 1) {
      Helpers.showError('Il doit y avoir exactement une bonne réponse');
      return;
    }

    isLoading.value = true;
    try {
      String? uploadedUrl;
      if (mediaFile.value != null) {
        if (mediaType.value == 'image') {
          final resp = await _api.uploadImage(null, mediaFile.value!.path);
          uploadedUrl = resp['data']['url'];
        } else if (mediaType.value == 'audio') {
          final resp = await _api.uploadAudio(null, mediaFile.value!.path);
          uploadedUrl = resp['data']['url'];
        }
        mediaUrl.value = uploadedUrl ?? '';
      }

      final questionData = {
        'round_number': roundNumber.value,
        'question_text': textController.text,
        'media_type': mediaType.value,
        'media_url': mediaUrl.value.isEmpty ? null : mediaUrl.value,
        'difficulty': difficulty.value,
        'timer_seconds': int.tryParse(timerController.text) ?? 15,
        'explanation': explanationController.text.isEmpty ? null : explanationController.text,
        'answers': answers.map((a) => {
          'letter': a.letter,
          'text': a.text,
          'is_correct': a.isCorrect,
        }).toList(),
      };

      if (isEditing.value) {
        await _api.updateQuestion(existingQuestion!.id, questionData);
      } else {
        await _api.addQuestion(quizId, questionData);
      }

      Helpers.showSuccess(isEditing.value ? 'Question modifiée' : 'Question ajoutée');
      Get.back(result: true);
    } catch (e) {
      Helpers.showError('Erreur: $e');
    } finally {
      isLoading.value = false;
    }
  }

  @override
  void onClose() {
    textController.dispose();
    timerController.dispose();
    explanationController.dispose();
    super.onClose();
  }
}