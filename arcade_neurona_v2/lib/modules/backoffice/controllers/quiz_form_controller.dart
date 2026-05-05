import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../core/services/storage_service.dart';
import '../../../shared/services/api_service.dart';
import '../../../shared/models/category_model.dart';
import '../../../shared/models/quiz_model.dart';
import '../../../core/utils/helpers.dart';


class QuizFormController extends GetxController {
  final ApiService _api = Get.find();
  final StorageService _storage = Get.find();

  final formKey = GlobalKey<FormState>();

  // Controllers texte
  late final TextEditingController titleController;
  late final TextEditingController descriptionController;

  // Observables
  final isLoading = false.obs;
  final isLoadingSubcategories = false.obs;
  final selectedCategory = Rxn<int>();
  final selectedSubcategory = Rxn<int>();
  final selectedLanguage = 'fr'.obs;
  final selectedDifficulty = 'moyen'.obs;
  final selectedGameMode = '3_players'.obs;
  final isPublic = true.obs;

  // Données
  final categories = <CategoryModel>[].obs;
  final subcategories = <SubCategoryModel>[].obs;
  final quizId = ''.obs;

  @override
  void onInit() {
    super.onInit();
    _initControllers();
    loadCategories();
    final args = Get.arguments;
    if (args != null && args['quiz_id'] != null) {
      quizId.value = args['quiz_id'];
      loadQuizForEdit();
    }
  }

  void _initControllers() {
    titleController = TextEditingController();
    descriptionController = TextEditingController();
  }

  void resetControllers() {
    titleController.dispose();
    descriptionController.dispose();
    _initControllers();
    selectedCategory.value = null;
    selectedSubcategory.value = null;
    selectedLanguage.value = 'fr';
    selectedDifficulty.value = 'moyen';
    selectedGameMode.value = '3_players';
    isPublic.value = true;
    quizId.value = '';
    subcategories.clear();
  }

  @override
  void onClose() {
    titleController.dispose();
    descriptionController.dispose();
    super.onClose();
  }

  Future<void> loadCategories() async {
    try {
      categories.value = await _api.getCategories();
    } catch (e) {
      Helpers.showError('Erreur chargement catégories');
    }
  }

  Future<void> onCategoryChanged(int? catId) async {
    selectedCategory.value = catId;
    selectedSubcategory.value = null;

    if (catId != null) {
      isLoadingSubcategories.value = true;
      try {
        // Charger les sous-catégories via l'API
        subcategories.value = await _api.getSubCategories(catId);
      } catch (e) {
        print('Erreur chargement sous-catégories: $e');
        subcategories.clear();
      } finally {
        isLoadingSubcategories.value = false;
      }
    } else {
      subcategories.clear();
    }
  }

  Future<void> loadQuizForEdit() async {
    isLoading.value = true;
    try {
      final response = await _api.getQuizDetail(quizId.value);
      final quiz = QuizModel.fromJson(response['quiz']);
      titleController.text = quiz.title;
      descriptionController.text = quiz.description ?? '';
      selectedCategory.value = quiz.categoryId;

      if (quiz.categoryId != null) {
        // Charger les sous-catégories avant de sélectionner celle du quiz
        await onCategoryChanged(quiz.categoryId);
        selectedSubcategory.value = quiz.subcategoryId;
      }

      selectedLanguage.value = quiz.language;
      selectedDifficulty.value = quiz.difficulty;
      selectedGameMode.value = quiz.gameMode;
      isPublic.value = quiz.isPublic;
    } catch (e) {
      Helpers.showError('Erreur chargement quiz');
      Get.back();
    } finally {
      isLoading.value = false;
    }
  }

  Future<void> saveQuiz() async {
    if (!formKey.currentState!.validate()) return;

    if (selectedSubcategory.value != null && selectedCategory.value == null) {
      Helpers.showError('Veuillez d’abord choisir une catégorie');
      return;
    }

    isLoading.value = true;
    final data = {
      'title': titleController.text,
      'description': descriptionController.text.isEmpty ? null : descriptionController.text,
      'category_id': selectedCategory.value,
      'subcategory_id': selectedSubcategory.value,
      'language': selectedLanguage.value,
      'difficulty': selectedDifficulty.value,
      'game_mode': selectedGameMode.value,
      'is_public': isPublic.value,
    };

    try {
      if (quizId.value.isEmpty) {
        await _api.createQuiz(data);
        Helpers.showSuccess('Quiz créé');
      } else {
        await _api.updateQuiz(quizId.value, data);
        Helpers.showSuccess('Quiz modifié');
      }
      Get.back();
    } catch (e) {
      Helpers.showError('Erreur : $e');
    } finally {
      isLoading.value = false;
    }
  }
}