// lib/features/quiz/controllers/quiz_list_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../core/models/quiz_model.dart';
import '../../../core/models/paginated_model.dart';
import '../../../core/services/quiz_service.dart';
import '../../../core/utils/helpers.dart';
import '../../share/controllers/share_controller.dart';

class QuizListController extends GetxController {
  final QuizService _quizService = Get.find<QuizService>();

  // ==========================================
  // ÉTATS
  // ==========================================
  final RxBool isLoading       = true.obs;
  final RxBool isLoadingMore   = false.obs;
  final RxString error         = ''.obs;
  final RxList<QuizModel> quizzes = <QuizModel>[].obs;

  // Pagination
  final RxInt currentPage = 1.obs;
  final RxInt totalPages  = 1.obs;
  final RxInt totalItems  = 0.obs;
  final RxBool hasMore    = true.obs;

  // Filtres
  final RxString searchQuery   = ''.obs;
  final RxString statusFilter  = ''.obs;
  final RxString sourceFilter  = ''.obs;
  final RxString sortBy        = 'created_at'.obs;
  final RxString sortDir       = 'desc'.obs;

  // Recherche
  final searchController = TextEditingController();
  final ScrollController scrollController = ScrollController();

  @override
  void onInit() {
    super.onInit();
    fetchQuizzes();
    _setupScrollListener();

    // Debounce recherche
    debounce(
      searchQuery,
          (_) => refreshQuizzes(),
      time: const Duration(milliseconds: 500),
    );
  }

  // ==========================================
  // ÉCOUTER LE SCROLL POUR PAGINATION
  // ==========================================
  void _setupScrollListener() {
    scrollController.addListener(() {
      if (scrollController.position.pixels >=
          scrollController.position.maxScrollExtent - 200) {
        loadMore();
      }
    });
  }

  // ==========================================
  // CHARGER LES QUIZ
  // ==========================================
  Future<void> fetchQuizzes({int page = 1}) async {
    if (page == 1) {
      isLoading.value = true;
      error.value = '';
    } else {
      isLoadingMore.value = true;
    }

    try {
      final result = await _quizService.getMyQuizzes(
        page:       page,
        perPage:    10,
        search:     searchQuery.value.isNotEmpty ? searchQuery.value : null,
        status:     statusFilter.value.isNotEmpty ? statusFilter.value : null,
        source:     sourceFilter.value.isNotEmpty ? sourceFilter.value : null,
        sortBy:     sortBy.value,
        sortDir:    sortDir.value,
      );

      if (page == 1) {
        quizzes.value = result.data;
      } else {
        quizzes.addAll(result.data);
      }

      currentPage.value = result.currentPage;
      totalPages.value  = result.lastPage;
      totalItems.value  = result.total;
      hasMore.value     = result.hasNextPage;

    } catch (e) {
      error.value = e.toString().replaceAll('Exception: ', '');
    } finally {
      isLoading.value     = false;
      isLoadingMore.value = false;
    }
  }

  // ==========================================
  // CHARGER PLUS (pagination infinie)
  // ==========================================
  Future<void> loadMore() async {
    if (isLoadingMore.value || !hasMore.value) return;
    await fetchQuizzes(page: currentPage.value + 1);
  }

  // ==========================================
  // RAFRAÎCHIR (depuis le début)
  // ==========================================
  Future<void> refreshQuizzes() async {
    currentPage.value = 1;
    hasMore.value     = true;
    await fetchQuizzes(page: 1);
  }

  // ==========================================
  // RECHERCHE
  // ==========================================
  void onSearchChanged(String value) {
    searchQuery.value = value;
  }

  void clearSearch() {
    searchController.clear();
    searchQuery.value = '';
  }

  // ==========================================
  // FILTRES
  // ==========================================
  void setStatusFilter(String status) {
    statusFilter.value = statusFilter.value == status ? '' : status;
    refreshQuizzes();
  }

  void setSourceFilter(String source) {
    sourceFilter.value = sourceFilter.value == source ? '' : source;
    refreshQuizzes();
  }

  void setSortBy(String field) {
    if (sortBy.value == field) {
      sortDir.value = sortDir.value == 'desc' ? 'asc' : 'desc';
    } else {
      sortBy.value  = field;
      sortDir.value = 'desc';
    }
    refreshQuizzes();
  }

  void clearFilters() {
    searchController.clear();
    searchQuery.value  = '';
    statusFilter.value = '';
    sourceFilter.value = '';
    sortBy.value       = 'created_at';
    sortDir.value      = 'desc';
    refreshQuizzes();
  }

  bool get hasActiveFilters =>
      searchQuery.value.isNotEmpty ||
          statusFilter.value.isNotEmpty ||
          sourceFilter.value.isNotEmpty;

  // ==========================================
  // ACTIONS SUR UN QUIZ
  // ==========================================

  void goToCreate() => Get.toNamed(AppRoutes.quizCreate);

  void goToDetail(QuizModel quiz) {
    Get.toNamed(
      AppRoutes.quizDetail.replaceAll(':id', quiz.quizId),
    );
  }

  void goToQuestions(QuizModel quiz) {
    Get.toNamed(
      AppRoutes.questionList.replaceAll(':quizId', quiz.quizId),
    );
  }

  // ==========================================
  // PUBLIER
  // ==========================================
  Future<void> publishQuiz(QuizModel quiz) async {
    final confirm = await Helpers.showConfirmDialog(
      title:       'Publier le quiz',
      message:     'Publier "${quiz.title}" ?\nIl sera accessible avec le code ${quiz.quizId}.',
      confirmText: 'Publier',
    );

    if (!confirm) return;

    try {
      final result = await _quizService.publishQuiz(quiz.quizId);

      if (result['success'] == true) {
        Helpers.showSuccess(result['message'] ?? 'Quiz publié !');
        refreshQuizzes();
      } else {
        String errorMsg = result['message'] ?? 'Erreur';
        if (result['missing'] != null) {
          errorMsg += '\n' + (result['missing'] as List).join('\n');
        }
        Helpers.showError(errorMsg);
      }
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }

  // ==========================================
  // DUPLIQUER
  // ==========================================
  Future<void> duplicateQuiz(QuizModel quiz) async {
    final confirm = await Helpers.showConfirmDialog(
      title:       'Dupliquer le quiz',
      message:     'Créer une copie de "${quiz.title}" ?',
      confirmText: 'Dupliquer',
    );

    if (!confirm) return;

    try {
      final newQuiz = await _quizService.duplicateQuiz(quiz.quizId);
      Helpers.showSuccess('Quiz dupliqué ! Code : ${newQuiz.quizId}');
      refreshQuizzes();
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }

  // ==========================================
  // SUPPRIMER
  // ==========================================
  Future<void> deleteQuiz(QuizModel quiz) async {
    final confirm = await Helpers.showConfirmDialog(
      title:        'Supprimer le quiz',
      message:      'Supprimer "${quiz.title}" ?\nCette action est irréversible.',
      confirmText:  'Supprimer',
      confirmColor: Colors.red,
    );

    if (!confirm) return;

    try {
      final msg = await _quizService.deleteQuiz(quiz.quizId);
      Helpers.showSuccess(msg);
      quizzes.removeWhere((q) => q.quizId == quiz.quizId);
      totalItems.value--;
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }

  @override
  void onClose() {
    searchController.dispose();
    scrollController.dispose();
    super.onClose();
  }

  // Ajouter cette méthode dans la classe

  // ==========================================
  // PARTAGER
  // ==========================================
  void shareQuiz(QuizModel quiz) {
    if (!quiz.isPublished) {
      Helpers.showWarning('Publiez le quiz avant de le partager.');
      return;
    }

    final shareCtrl = Get.put(ShareController());
    shareCtrl.createShare(
      quizId:    quiz.quizId,
      quizTitle: quiz.title,
    );
  }
}