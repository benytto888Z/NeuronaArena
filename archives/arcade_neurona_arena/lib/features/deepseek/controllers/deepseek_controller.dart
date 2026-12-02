// lib/features/deepseek/controllers/deepseek_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/models/category_model.dart';
import '../../../core/services/category_service.dart';
import '../../../core/services/deepseek_service.dart';
import '../../../core/utils/helpers.dart';

class DeepSeekController extends GetxController {
  final DeepSeekService _deepSeekService = Get.find<DeepSeekService>();
  final CategoryService _categoryService = Get.find<CategoryService>();

  // ==========================================
  // FORM
  // ==========================================
  final titleController       = TextEditingController();
  final customTopicController = TextEditingController();

  // ==========================================
  // ÉTATS
  // ==========================================
  final RxBool isLoading            = false.obs;
  final RxBool isGenerating         = false.obs;
  final RxBool isLoadingCategories  = true.obs;
  final RxBool isTesting            = false.obs;
  final RxBool apiConnected         = false.obs;
  final RxString generationStatus   = ''.obs;
  final RxDouble generationProgress = 0.0.obs;

  // ==========================================
  // CATÉGORIES
  // ==========================================
  final RxList<CategoryModel> categories    = <CategoryModel>[].obs;
  final RxList<CategoryModel> subcategories = <CategoryModel>[].obs;
  final Rx<CategoryModel?> selectedCategory    = Rx<CategoryModel?>(null);
  final Rx<CategoryModel?> selectedSubcategory = Rx<CategoryModel?>(null);

  // ==========================================
  // OPTIONS
  // ==========================================
  final RxString selectedGameMode   = 'all'.obs;
  final RxString selectedLanguage   = 'fr'.obs;
  final RxString selectedDifficulty = 'mixed'.obs;
  final RxBool   useCustomTopic     = false.obs;

  // ==========================================
  // PREVIEW
  // ==========================================
  final Rx<Map<String, dynamic>?> previewData = Rx<Map<String, dynamic>?>(null);

  // ==========================================
  // RÉSULTAT
  // ==========================================
  final Rx<Map<String, dynamic>?> generatedQuiz = Rx<Map<String, dynamic>?>(null);

  @override
  void onInit() {
    super.onInit();
    _loadCategories();
    _testConnection();
  }

  // ==========================================
  // CHARGER LES CATÉGORIES
  // ==========================================
  Future<void> _loadCategories() async {
    isLoadingCategories.value = true;
    try {
      categories.value = await _categoryService.getCategories();
    } catch (_) {}
    isLoadingCategories.value = false;
  }

  // ==========================================
  // TESTER LA CONNEXION API
  // ==========================================
  Future<void> _testConnection() async {
    isTesting.value = true;
    try {
      final result = await _deepSeekService.testConnection();
      apiConnected.value = result['success'] == true;
    } catch (_) {
      apiConnected.value = false;
    }
    isTesting.value = false;
  }

  Future<void> retestConnection() async {
    await _testConnection();
    if (apiConnected.value) {
      Helpers.showSuccess('API DeepSeek connectée ✅');
    } else {
      Helpers.showError('API DeepSeek non disponible');
    }
  }

  // ==========================================
  // SÉLECTION CATÉGORIE
  // ==========================================
  void onCategoryChanged(CategoryModel? category) {
    selectedCategory.value    = category;
    selectedSubcategory.value = null;
    subcategories.clear();
    previewData.value = null;

    if (category != null && category.hasChildren) {
      subcategories.value = category.children;
    }
  }

  void onSubcategoryChanged(CategoryModel? sub) {
    selectedSubcategory.value = sub;
    previewData.value = null;
  }

  void toggleCustomTopic(bool value) {
    useCustomTopic.value = value;
    if (!value) customTopicController.clear();
    previewData.value = null;
  }

  // ==========================================
  // PRÉVISUALISER
  // ==========================================
  Future<void> previewGeneration() async {
    try {
      final data = await _deepSeekService.previewPrompt(
        gameMode:      selectedGameMode.value,
        categoryId:    selectedCategory.value?.id,
        subcategoryId: selectedSubcategory.value?.id,
        customTopic:   useCustomTopic.value
            ? customTopicController.text.trim()
            : null,
      );
      previewData.value = data;
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }

  // ==========================================
  // GÉNÉRER LE QUIZ
  // ==========================================
  Future<void> generateQuiz() async {
    if (!apiConnected.value) {
      Helpers.showError('API DeepSeek non connectée');
      return;
    }

    if (!useCustomTopic.value && selectedCategory.value == null) {
      Helpers.showWarning('Sélectionnez une catégorie ou un thème personnalisé');
      return;
    }

    if (useCustomTopic.value && customTopicController.text.trim().isEmpty) {
      Helpers.showWarning('Entrez un thème personnalisé');
      return;
    }

    isGenerating.value      = true;
    generationProgress.value = 0.0;
    generationStatus.value  = 'Connexion à DeepSeek...';
    generatedQuiz.value     = null;

    try {
      // Simuler la progression
      _simulateProgress();

      final result = await _deepSeekService.generateQuiz(
        gameMode:      selectedGameMode.value,
        categoryId:    selectedCategory.value?.id,
        subcategoryId: selectedSubcategory.value?.id,
        language:      selectedLanguage.value,
        difficulty:    selectedDifficulty.value,
        customTopic:   useCustomTopic.value
            ? customTopicController.text.trim()
            : null,
        title: titleController.text.trim().isNotEmpty
            ? titleController.text.trim()
            : null,
      );

      generationProgress.value = 1.0;
      generationStatus.value   = 'Quiz généré avec succès !';
      generatedQuiz.value      = result['data'];

      Helpers.showSuccess(result['message'] ?? 'Quiz généré !');
    } catch (e) {
      generationStatus.value = 'Erreur de génération';
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    } finally {
      isGenerating.value = false;
    }
  }

  void _simulateProgress() async {
    final steps = [
      {'progress': 0.1, 'status': 'Préparation du prompt...'},
      {'progress': 0.2, 'status': 'Génération Round 1 - La Sélection...'},
      {'progress': 0.4, 'status': 'Génération Round 2 - Face à Face...'},
      {'progress': 0.6, 'status': 'Génération Round 3 - Le Défi...'},
      {'progress': 0.8, 'status': 'Génération Round 4 - La Finale...'},
      {'progress': 0.9, 'status': 'Sauvegarde en base de données...'},
    ];

    for (final step in steps) {
      if (!isGenerating.value) break;
      await Future.delayed(const Duration(seconds: 3));
      if (!isGenerating.value) break;
      generationProgress.value = step['progress'] as double;
      generationStatus.value   = step['status'] as String;
    }
  }

  // ==========================================
  // NAVIGUER VERS LE QUIZ GÉNÉRÉ
  // ==========================================
  void goToGeneratedQuiz() {
    final quizId = generatedQuiz.value?['quiz_id'] ??
        generatedQuiz.value?['quiz']?['quiz_id'];
    if (quizId != null) {
      Get.toNamed(
        AppRoutes.questionList.replaceAll(':quizId', quizId),
      );
    }
  }

  void goToQuizList() => Get.offNamed(AppRoutes.quizList);

  void resetForm() {
    titleController.clear();
    customTopicController.clear();
    selectedCategory.value    = null;
    selectedSubcategory.value = null;
    subcategories.clear();
    useCustomTopic.value      = false;
    previewData.value         = null;
    generatedQuiz.value       = null;
    generationProgress.value  = 0.0;
    generationStatus.value    = '';
  }

  // ==========================================
  // GETTERS
  // ==========================================
  String get topicDisplay {
    if (useCustomTopic.value) return customTopicController.text.trim();
    if (selectedSubcategory.value != null) {
      return '${selectedCategory.value?.name} / ${selectedSubcategory.value?.name}';
    }
    return selectedCategory.value?.name ?? 'Culture Générale';
  }

  List<Map<String, String>> get gameModes   => AppConstants.gameModes;
  List<Map<String, String>> get languages   => AppConstants.languages;
  List<Map<String, String>> get difficulties => AppConstants.difficulties;

  @override
  void onClose() {
    titleController.dispose();
    customTopicController.dispose();
    super.onClose();
  }
}