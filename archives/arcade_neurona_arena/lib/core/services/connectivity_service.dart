// lib/core/services/connectivity_service.dart

import 'package:get/get.dart';

class ConnectivityService extends GetxService {
  final RxBool isConnected = true.obs;

  @override
  void onInit() {
    super.onInit();
    // Vérifier connectivité
    checkConnectivity();
  }

  Future<void> checkConnectivity() async {
    // Simple check - peut être amélioré avec connectivity_plus
    isConnected.value = true;
  }
}