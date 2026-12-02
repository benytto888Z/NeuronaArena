// lib/app/bindings/initial_binding.dart

import 'package:get/get.dart';
import '../../core/services/api_service.dart';
import '../../core/services/auth_service.dart';
import '../../core/services/storage_service.dart';
import '../../core/services/connectivity_service.dart';

class InitialBinding extends Bindings {
  @override
  void dependencies() {
    // Services globaux (permanents)
    Get.put(StorageService(),      permanent: true);
    Get.put(ConnectivityService(), permanent: true);
    /*Get.put(ApiService(),          permanent: true);
    Get.put(AuthService(),         permanent: true);*/
  }
}