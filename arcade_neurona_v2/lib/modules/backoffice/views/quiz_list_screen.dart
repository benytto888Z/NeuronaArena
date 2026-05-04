import 'package:flutter/material.dart';
import 'package:get/get.dart';

class QuizListScreen extends StatelessWidget {
  const QuizListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Mes Quiz')),
      body: const Center(child: Text('Liste des quiz - À venir')),
    );
  }
}