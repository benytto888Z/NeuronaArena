// lib/features/quiz/bindings/quiz_binding.dart

import 'package:get/get.dart';
import '../controllers/quiz_list_controller.dart';
import '../controllers/quiz_form_controller.dart';

class QuizBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut<QuizListController>(() => QuizListController());
    Get.lazyPut<QuizFormController>(() => QuizFormController());
  }
}