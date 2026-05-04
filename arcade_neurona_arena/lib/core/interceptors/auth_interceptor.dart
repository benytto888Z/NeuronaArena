// lib/core/interceptors/auth_interceptor.dart

import 'package:dio/dio.dart';
import 'package:get/get.dart' hide Response;
import '../services/storage_service.dart';
import '../../app/routes/app_routes.dart';

class AuthInterceptor extends Interceptor {
  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    // Ajouter le token à chaque requête
    final storage = Get.find<StorageService>();
    final token = storage.getToken();

    if (token != null && token.isNotEmpty) {
      options.headers['Authorization'] = 'Bearer $token';
    }

    // Headers par défaut
    options.headers['Accept'] = 'application/json';
    /*Options(
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
    );*/

    handler.next(options);
  }

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    if (err.response?.statusCode == 401) {
      // Token expiré ou invalide → déconnexion
      _handleUnauthorized();
    }
    handler.next(err);
  }

  void _handleUnauthorized() {
    final storage = Get.find<StorageService>();
    storage.clearAll();

    // Rediriger vers login
    if (Get.currentRoute != AppRoutes.login) {
      Get.offAllNamed(AppRoutes.login);
      Get.snackbar(
        'Session expirée',
        'Veuillez vous reconnecter.',
        snackPosition: SnackPosition.TOP,
      );
    }
  }
}