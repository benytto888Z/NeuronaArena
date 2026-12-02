// lib/features/library/controllers/library_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../core/models/category_model.dart';
import '../../../core/services/share_service.dart';
import '../../../core/utils/helpers.dart';

class LibraryController extends GetxController {
  final ShareService _shareService = Get.find<ShareService>();

  // ==========================================
  // ÉTATS
  // ==========================================
  final RxBool isLoading       = true.obs;
  final RxBool isLoadingMore   = false.obs;
  final RxString error         = ''.obs;
  final RxList<Map<String, dynamic>> quizzes = <Map<String, dynamic>>[].obs;
  final RxList<dynamic> categories           = <dynamic>[].obs;
  final RxList<dynamic> popularQuizzes       = <dynamic>[].obs;

  // Pagination
  final RxInt currentPage = 1.obs;
  final RxBool hasMore    = true.obs;
  final RxInt totalItems  = 0.obs;

  // Filtres
  final searchController = TextEditingController();
  final RxString searchQuery      = ''.obs;
  final RxString difficultyFilter = ''.obs;
  final RxString gameModeFilter   = ''.obs;
  final RxInt? categoryFilter     = RxInt(0);
  final RxString sortBy           = 'popular'.obs;

  final ScrollController scrollController = ScrollController();

  @override
  void onInit() {
    super.onInit();
    categoryFilter?.value = 0;
    _loadInitialData();
    _setupScrollListener();

    debounce(
      searchQuery,
          (_) => refreshQuizzes(),
      time: const Duration(milliseconds: 500),
    );
  }

  void _setupScrollListener() {
    scrollController.addListener(() {
      if (scrollController.position.pixels >=
          scrollController.position.maxScrollExtent - 200) {
        loadMore();
      }
    });
  }

  // ==========================================
  // CHARGEMENT INITIAL
  // ==========================================
  Future<void> _loadInitialData() async {
    isLoading.value = true;

    try {
      // Charger en parallèle
      final results = await Future.wait([
        _shareService.getLibrary(),
        _shareService.getLibraryCategories(),
        _shareService.getPopular(),
      ]);

      // Quiz
      final libraryData = results[0] as Map<String, dynamic>;
      quizzes.value  = List<Map<String, dynamic>>.from(libraryData['data'] ?? []);
      totalItems.value = libraryData['total'] ?? 0;
      hasMore.value    = libraryData['next_page_url'] != null;

      // Catégories
      categories.value = results[1] as List;

      // Populaires
      popularQuizzes.value = results[2] as List;

    } catch (e) {
      error.value = e.toString().replaceAll('Exception: ', '');
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // CHARGER LES QUIZ
  // ==========================================
  Future<void> fetchQuizzes({int page = 1}) async {
    if (page == 1) {
      isLoading.value = true;
    } else {
      isLoadingMore.value = true;
    }

    try {
      final catId = categoryFilter?.value;

      final result = await _shareService.getLibrary(
        page:          page,
        search:        searchQuery.value.isNotEmpty ? searchQuery.value : null,
        categoryId:    catId != null && catId > 0 ? catId : null,
        difficulty:    difficultyFilter.value.isNotEmpty ? difficultyFilter.value : null,
        gameMode:      gameModeFilter.value.isNotEmpty ? gameModeFilter.value : null,
        sortBy:        sortBy.value,
      );

      final data = List<Map<String, dynamic>>.from(result['data'] ?? []);

      if (page == 1) {
        quizzes.value = data;
      } else {
        quizzes.addAll(data);
      }

      currentPage.value = result['current_page'] ?? 1;
      totalItems.value  = result['total'] ?? 0;
      hasMore.value     = result['next_page_url'] != null;

    } catch (e) {
      if (page == 1) error.value = e.toString().replaceAll('Exception: ', '');
    } finally {
      isLoading.value     = false;
      isLoadingMore.value = false;
    }
  }

  Future<void> loadMore() async {
    if (isLoadingMore.value || !hasMore.value) return;
    await fetchQuizzes(page: currentPage.value + 1);
  }

  Future<void> refreshQuizzes() async {
    currentPage.value = 1;
    hasMore.value     = true;
    await fetchQuizzes(page: 1);
  }

  // ==========================================
  // FILTRES
  // ==========================================
  void onSearchChanged(String value) => searchQuery.value = value;

  void clearSearch() {
    searchController.clear();
    searchQuery.value = '';
  }

  void setCategoryFilter(int? catId) {
    categoryFilter?.value = catId ?? 0;
    refreshQuizzes();
  }

  void setDifficultyFilter(String diff) {
    difficultyFilter.value = difficultyFilter.value == diff ? '' : diff;
    refreshQuizzes();
  }

  void setGameModeFilter(String mode) {
    gameModeFilter.value = gameModeFilter.value == mode ? '' : mode;
    refreshQuizzes();
  }

  void setSortBy(String sort) {
    sortBy.value = sort;
    refreshQuizzes();
  }

  void clearFilters() {
    searchController.clear();
    searchQuery.value      = '';
    difficultyFilter.value = '';
    gameModeFilter.value   = '';
    categoryFilter?.value  = 0;
    sortBy.value           = 'popular';
    refreshQuizzes();
  }

  bool get hasActiveFilters =>
      searchQuery.value.isNotEmpty ||
          difficultyFilter.value.isNotEmpty ||
          gameModeFilter.value.isNotEmpty ||
          (categoryFilter?.value ?? 0) > 0;

  // ==========================================
  // COPIER LE CODE
  // ==========================================
  void copyQuizId(String quizId) {
    Helpers.showSuccess('Code copié : $quizId');
  }

  @override
  void onClose() {
    searchController.dispose();
    scrollController.dispose();
    super.onClose();
  }
}