// lib/features/quiz/controllers/quiz_form_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/models/category_model.dart';
import '../../../core/models/quiz_model.dart';
import '../../../core/services/category_service.dart';
import '../../../core/services/quiz_service.dart';
import '../../../core/utils/helpers.dart';

class QuizFormController extends GetxController {
  final QuizService     _quizService     = Get.find<QuizService>();
  final CategoryService _categoryService = Get.find<CategoryService>();

  // ==========================================
  // FORM
  // ==========================================
  final formKey = GlobalKey<FormState>();
  final titleController       = TextEditingController();
  final descriptionController = TextEditingController();

  // ==========================================
  // ÉTATS
  // ==========================================
  final RxBool isLoading           = false.obs;
  final RxBool isSaving            = false.obs;
  final RxBool isLoadingCategories = true.obs;
  final RxBool isEditing           = false.obs;
  final RxString error             = ''.obs;

  // ==========================================
  // CATÉGORIES
  // ==========================================
  final RxList<CategoryModel> categories    = <CategoryModel>[].obs;
  final RxList<CategoryModel> subcategories = <CategoryModel>[].obs;
  final Rx<CategoryModel?> selectedCategory    = Rx<CategoryModel?>(null);
  final Rx<CategoryModel?> selectedSubcategory = Rx<CategoryModel?>(null);

  // ==========================================
  // OPTIONS DU QUIZ
  // ==========================================
  final RxString selectedLanguage   = 'fr'.obs;
  final RxString selectedDifficulty = 'mixed'.obs;
  final RxString selectedGameMode   = 'all'.obs;
  final RxBool   isPublic           = false.obs;

  // ==========================================
  // QUIZ EN ÉDITION
  // ==========================================
  QuizModel? editingQuiz;
  String? editingQuizId;

  @override
  void onInit() {
    super.onInit();
    _loadCategories();
    _checkIfEditing();
  }

  // ==========================================
  // VÉRIFIER SI MODE ÉDITION
  // ==========================================
  void _checkIfEditing() {
    final quizId = Get.parameters['id'];
    if (quizId != null && quizId.isNotEmpty) {
      editingQuizId = quizId;
      isEditing.value = true;
      _loadQuizForEdit(quizId);
    }
  }

  // ==========================================
  // CHARGER LES CATÉGORIES
  // ==========================================
  Future<void> _loadCategories() async {
    isLoadingCategories.value = true;

    try {
      categories.value = await _categoryService.getCategories();
    } catch (e) {
      Helpers.showError('Erreur chargement catégories');
    } finally {
      isLoadingCategories.value = false;
    }
  }

  // ==========================================
  // CHARGER UN QUIZ POUR ÉDITION
  // ==========================================
  Future<void> _loadQuizForEdit(String quizId) async {
    isLoading.value = true;

    try {
      final data = await _quizService.getQuizDetail(quizId);
      final quizData = data['quiz'] ?? data;
      editingQuiz = QuizModel.fromJson(quizData);

      // Remplir le formulaire
      titleController.text       = editingQuiz!.title;
      descriptionController.text = editingQuiz!.description ?? '';
      selectedLanguage.value     = editingQuiz!.language;
      selectedDifficulty.value   = editingQuiz!.difficulty;
      selectedGameMode.value     = editingQuiz!.gameMode;
      isPublic.value             = editingQuiz!.isPublic;

      // Catégorie
      if (editingQuiz!.category != null) {
        final catId = editingQuiz!.category!['id'];
        if (catId != null) {
          try {
            selectedCategory.value = categories.firstWhere(
                  (c) => c.id == catId,
            );
            await _loadSubcategories(catId);

            // Sous-catégorie
            if (editingQuiz!.subcategory != null) {
              final subId = editingQuiz!.subcategory!['id'];
              if (subId != null && subcategories.isNotEmpty) {
                try {
                  selectedSubcategory.value = subcategories.firstWhere(
                        (s) => s.id == subId,
                  );
                } catch (_) {}
              }
            }
          } catch (_) {}
        }
      }
    } catch (e) {
      error.value = e.toString().replaceAll('Exception: ', '');
      Helpers.showError(error.value);
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // SÉLECTION CATÉGORIE
  // ==========================================
  void onCategoryChanged(CategoryModel? category) {
    selectedCategory.value    = category;
    selectedSubcategory.value = null;
    subcategories.clear();

    if (category != null) {
      if (category.hasChildren) {
        subcategories.value = category.children;
      } else {
        _loadSubcategories(category.id);
      }
    }
  }

  Future<void> _loadSubcategories(int categoryId) async {
    try {
      final subs = await _categoryService.getSubcategories(categoryId);
      subcategories.value = subs;
    } catch (_) {}
  }

  // ==========================================
  // SÉLECTION SOUS-CATÉGORIE
  // ==========================================
  void onSubcategoryChanged(CategoryModel? subcategory) {
    selectedSubcategory.value = subcategory;
  }

  // ==========================================
  // SAUVEGARDER (CRÉER OU MODIFIER)
  // ==========================================
  Future<void> saveQuiz() async {
    if (!formKey.currentState!.validate()) return;

    isSaving.value = true;

    try {
      final data = {
        'title':          titleController.text.trim(),
        'description':    descriptionController.text.trim().isEmpty
            ? null
            : descriptionController.text.trim(),
        'category_id':    selectedCategory.value?.id,
        'subcategory_id': selectedSubcategory.value?.id,
        'language':       selectedLanguage.value,
        'difficulty':     selectedDifficulty.value,
        'game_mode':      selectedGameMode.value,
        'is_public':      isPublic.value,
      };

      if (isEditing.value && editingQuizId != null) {
        // Mode édition
        await _quizService.updateQuiz(editingQuizId!, data);
        Helpers.showSuccess('Quiz mis à jour !');
        Get.back(result: true);
      } else {
        // Mode création
        final newQuiz = await _quizService.createQuiz(
          title:          data['title'] as String,
          description:    data['description'] as String?,
          categoryId:     data['category_id'] as int?,
          subcategoryId:  data['subcategory_id'] as int?,
          language:       data['language'] as String,
          difficulty:     data['difficulty'] as String,
          gameMode:       data['game_mode'] as String,
          isPublic:       data['is_public'] as bool,
        );

        Helpers.showSuccess('Quiz créé ! Code : ${newQuiz.quizId}');

        // Naviguer vers les questions
        final goToQuestions = await Helpers.showConfirmDialog(
          title:       'Quiz créé !',
          message:     'Code du quiz : ${newQuiz.quizId}\n\nAjouter des questions maintenant ?',
          confirmText: 'Ajouter des questions',
          cancelText:  'Plus tard',
        );

        if (goToQuestions) {
          Get.offNamed(
            AppRoutes.questionList.replaceAll(':quizId', newQuiz.quizId),
          );
        } else {
          Get.offNamed(AppRoutes.quizList);
        }
      }
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    } finally {
      isSaving.value = false;
    }
  }

  // ==========================================
  // GETTERS
  // ==========================================
  String get pageTitle =>
      isEditing.value ? 'Modifier le quiz' : 'Nouveau quiz';

  List<Map<String, String>> get languages   => AppConstants.languages;
  List<Map<String, String>> get difficulties => AppConstants.difficulties;
  List<Map<String, String>> get gameModes   => AppConstants.gameModes;

  @override
  void onClose() {
    titleController.dispose();
    descriptionController.dispose();
    super.onClose();
  }
}