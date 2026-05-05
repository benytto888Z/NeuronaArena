import 'package:get/get.dart';

import '../../shared/services/api_service.dart';
import '../services/storage_service.dart';




class GameBinding extends Bindings {
  @override
  void dependencies() {
    // Services partagés
    if (!Get.isRegistered<StorageService>()) {
      Get.put<StorageService>(StorageService(), permanent: true);
    }

    if (!Get.isRegistered<ApiService>()) {
      Get.put<ApiService>(ApiService(), permanent: true);
    }

    // Services spécifiques au jeu
    /*Get.lazyPut<TtsService>(() => TtsService(), fenix: true);
    Get.lazyPut<WebSocketService>(() => WebSocketService(), fenix: true);

    // Contrôleurs du jeu
    Get.lazyPut<GameController>(() => GameController(), fenix: true);
    Get.lazyPut<WebSocketController>(() => WebSocketController(), fenix: true);
    Get.lazyPut<Round1SelectionController>(() => Round1SelectionController(), fenix: true);
    Get.lazyPut<Round2HotController>(() => Round2HotController(), fenix: true);
    Get.lazyPut<Round3BetController>(() => Round3BetController(), fenix: true);
    Get.lazyPut<Round4FinaleController>(() => Round4FinaleController(), fenix: true);*/
  }
}