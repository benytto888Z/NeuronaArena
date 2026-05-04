import 'package:flutter/material.dart';
import 'package:get/get.dart';

class QuizFormScreen extends StatelessWidget {
  const QuizFormScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final quizId = Get.arguments?['quiz_id'];

    return Scaffold(
      appBar: AppBar(title: Text(quizId != null ? 'Modifier Quiz' : 'Nouveau Quiz')),
      body: const Center(child: Text('Formulaire quiz - À venir')),
    );
  }
}