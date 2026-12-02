// lib/features/deepseek/bindings/deepseek_binding.dart

import 'package:get/get.dart';
import '../controllers/deepseek_controller.dart';

class DeepSeekBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut<DeepSeekController>(() => DeepSeekController());
  }
}