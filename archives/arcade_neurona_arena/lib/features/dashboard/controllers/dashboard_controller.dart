// lib/features/dashboard/controllers/dashboard_controller.dart

import 'package:dio/dio.dart';
import 'package:get/get.dart' hide Response;
import '../../../core/constants/api_constants.dart';
import '../../../core/models/dashboard_model.dart';
import '../../../core/models/quiz_model.dart';
import '../../../core/services/api_service.dart';
import '../../../core/services/auth_service.dart';

class DashboardController extends GetxController {
  final ApiService  _api  = Get.find<ApiService>();
  final AuthService _auth = Get.find<AuthService>();

  final Rx<DashboardModel?> dashboard = Rx<DashboardModel?>(null);
  final RxBool isLoading = true.obs;
  final RxString error   = ''.obs;

  @override
  void onInit() {
    super.onInit();
    fetchDashboard();
  }

  // ==========================================
  // CHARGER LE DASHBOARD
  // ==========================================
  Future<void> fetchDashboard() async {
    isLoading.value = true;
    error.value     = '';

    try {
      final response = await _api.get(ApiConstants.dashboard);

      if (_api.isSuccess(response)) {
        final data = _api.extractData(response);
        dashboard.value = DashboardModel.fromJson(data);
      } else {
        error.value = _api.getMessage(response) ?? 'Erreur chargement.';
      }
    } on DioException catch (e) {
      error.value = e.message ?? 'Erreur de connexion.';
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // REFRESH
  // ==========================================
  Future<void> refresh() async => await fetchDashboard();

  // ==========================================
  // GETTERS
  // ==========================================
  String get userName => _auth.userName;
  bool get isSuperAdmin => _auth.isSuperAdmin.value;

  int get totalQuizzes     => dashboard.value?.stats.totalQuizzes ?? 0;
  int get publishedQuizzes => dashboard.value?.stats.publishedQuizzes ?? 0;
  int get draftQuizzes     => dashboard.value?.stats.draftQuizzes ?? 0;
  int get totalPlays       => dashboard.value?.stats.totalPlays ?? 0;
  int get publicQuizzes    => dashboard.value?.stats.publicQuizzes ?? 0;

  List<QuizModel> get recentQuizzes =>
      dashboard.value?.recentQuizzes ?? [];
}