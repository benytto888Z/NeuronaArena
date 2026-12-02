// lib/app/bindings/initial_binding.dart

import 'package:get/get.dart';
import '../../core/services/api_service.dart';
import '../../core/services/auth_service.dart';
import '../../core/services/storage_service.dart';
import '../../core/services/connectivity_service.dart';
import '../../core/services/quiz_service.dart';
import '../../core/services/category_service.dart';
import '../../core/services/question_service.dart';
import '../../core/services/media_service.dart';
import '../../core/services/deepseek_service.dart';
import '../../core/services/share_service.dart';

class InitialBinding extends Bindings {
  @override
  void dependencies() {
    // StorageService déjà mis dans main.dart
    // Juste s'assurer qu'il est disponible
    if (!Get.isRegistered<StorageService>()) {
      Get.put(StorageService(), permanent: true);
    }

    Get.put(ConnectivityService(), permanent: true);
    Get.put(ApiService(),          permanent: true);
    Get.put(AuthService(),         permanent: true);
    Get.put(QuizService(),         permanent: true);
    Get.put(CategoryService(),     permanent: true);
    Get.put(QuestionService(),     permanent: true);
    Get.put(MediaService(),        permanent: true);
    Get.put(DeepSeekService(),     permanent: true);
    Get.put(ShareService(),        permanent: true);
  }
}