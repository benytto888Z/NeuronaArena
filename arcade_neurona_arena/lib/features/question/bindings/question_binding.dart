// lib/features/question/bindings/question_binding.dart

import 'package:get/get.dart';
import '../controllers/question_list_controller.dart';
import '../controllers/question_form_controller.dart';

class QuestionBinding extends Bindings {
  @override
  void dependencies() {
    Get.lazyPut<QuestionListController>(() => QuestionListController());
    Get.lazyPut<QuestionFormController>(() => QuestionFormController());
  }
}