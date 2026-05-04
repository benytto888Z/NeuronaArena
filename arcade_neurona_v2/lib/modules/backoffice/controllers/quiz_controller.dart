import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../shared/services/api_service.dart';
import '../../../shared/models/quiz_model.dart';
import '../../../shared/models/category_model.dart';

class QuizController extends GetxController {
  final ApiService _apiService = Get.find<ApiService>();

  final quizzes = <QuizModel>[].obs;
  final isLoading = false.obs;
  final hasMore = true.obs;
  var currentPage = 1.obs;

  // Filtres
  final selectedStatus = Rx<String?>(null);
  final selectedCategoryId = Rx<int?>(null);
  final selectedSource = Rx<String?>(null);
  final searchQuery = ''.obs;
  final sortBy = 'created_at'.obs;

  final categories = <CategoryModel>[].obs;

  @override
  void onInit() {
    super.onInit();
    loadCategories();
    loadQuizzes();
  }

  Future<void> loadCategories() async {
    try {
      categories.value = await _apiService.getCategories();
    } catch (e) {
      print('Erreur chargement catégories: $e');
    }
  }

  Future<void> loadQuizzes({bool refresh = false}) async {
    if (refresh) {
      currentPage.value = 1;
      quizzes.clear();
      hasMore.value = true;
    }

    if (!hasMore.value) return;

    isLoading.value = true;
    try {
      final response = await _apiService.getQuizzes(
        status: selectedStatus.value,
        categoryId: selectedCategoryId.value,
        source: selectedSource.value,
        search: searchQuery.value.isEmpty ? null : searchQuery.value,
        sortBy: sortBy.value,
        page: currentPage.value,
      );

      final List newQuizzes = response['data'] ?? [];
      final List<QuizModel> parsedQuizzes = newQuizzes
          .map((q) => QuizModel.fromJson(q))
          .toList();

      if (refresh) {
        quizzes.value = parsedQuizzes;
      } else {
        quizzes.addAll(parsedQuizzes);
      }

      hasMore.value = parsedQuizzes.length >= 20;
      if (hasMore.value) currentPage.value++;
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de charger les quiz');
    } finally {
      isLoading.value = false;
    }
  }

  Future<void> deleteQuiz(QuizModel quiz) async {
    final confirm = await Get.dialog<bool>(
      AlertDialog(
        title: const Text('Supprimer le quiz'),
        content: Text('Voulez-vous vraiment supprimer "${quiz.title}" ?'),
        actions: [
          TextButton(onPressed: () => Get.back(result: false), child: const Text('Annuler')),
          TextButton(onPressed: () => Get.back(result: true), child: const Text('Supprimer', style: TextStyle(color: Colors.red))),
        ],
      ),
    );

    if (confirm != true) return;

    try {
      await _apiService.deleteQuiz(quiz.quizId);
      quizzes.remove(quiz);
      Get.snackbar('Succès', 'Quiz supprimé');
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de supprimer le quiz');
    }
  }

  Future<void> publishQuiz(QuizModel quiz) async {
    try {
      await _apiService.publishQuiz(quiz.quizId);
      quiz.status = 'published';
      quizzes.refresh();
      Get.snackbar('Succès', 'Quiz publié ! Code: ${quiz.quizId}');
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de publier le quiz');
    }
  }

  Future<void> duplicateQuiz(QuizModel quiz) async {
    try {
      final response = await _apiService.duplicateQuiz(quiz.quizId);
      final newQuiz = QuizModel.fromJson(response['data']['quiz']);
      quizzes.insert(0, newQuiz);
      Get.snackbar('Succès', 'Quiz dupliqué : ${newQuiz.title}');
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de dupliquer');
    }
  }

  Future<void> toggleVisibility(QuizModel quiz) async {
    try {
      await _apiService.toggleVisibility(quiz.quizId);
      quiz.isPublic = !quiz.isPublic;
      quizzes.refresh();
      Get.snackbar('Succès', quiz.isPublic ? 'Quiz public' : 'Quiz privé');
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de modifier la visibilité');
    }
  }

  void applyFilters() {
    loadQuizzes(refresh: true);
  }

  void resetFilters() {
    selectedStatus.value = null;
    selectedCategoryId.value = null;
    selectedSource.value = null;
    searchQuery.value = '';
    sortBy.value = 'created_at';
    loadQuizzes(refresh: true);
  }

  void search(String query) {
    searchQuery.value = query;
    loadQuizzes(refresh: true);
  }

  void refreshList() {
    isRefreshing.value = true;
    loadQuizzes(refresh: true);
  }

  void loadMore() {
    if (!isLoading.value && hasMore.value) {
      loadQuizzes();
    }
  }
}