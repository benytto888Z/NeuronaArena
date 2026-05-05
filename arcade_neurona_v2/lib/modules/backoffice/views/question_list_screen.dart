import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import '../../../shared/models/question_model.dart';
import '../controllers/question_controller.dart';
import '../../../core/styles/app_styles.dart';
import '../../../core/utils/dimens.dart';

class QuestionListScreen extends StatelessWidget {
  const QuestionListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Get.put(QuestionController());

    return Scaffold(
      appBar: AppBar(
        title: Text('Questions - ${controller.quizTitle}'),
        centerTitle: true,
        actions: [
          PopupMenuButton<int>(
            onSelected: (round) => controller.addQuestion(round),
            itemBuilder: (context) => [
              const PopupMenuItem(value: 1, child: Text('Round 1 - Sélection')),
              const PopupMenuItem(value: 2, child: Text('Round 2 - Hot Challenge')),
              const PopupMenuItem(value: 3, child: Text('Round 3 - Défi')),
              const PopupMenuItem(value: 4, child: Text('Round 4 - Finale')),
            ],
            child: const Icon(Icons.add),
          ),
        ],
      ),
      body: Obx(() {
        if (controller.isLoading.value) {
          return const Center(child: CircularProgressIndicator());
        }
        // Vérifier s'il y a au moins une question dans un round
        bool hasAnyQuestion = controller.questionsByRound.values.any((list) => list.isNotEmpty);
        if (!hasAnyQuestion) {
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(Icons.help_outline, size: 80, color: Colors.grey),
                SizedBox(height: Dimens.sixTeen),
                Text('Aucune question pour ce quiz', style: AppStyles.style16NormalGrey),
                SizedBox(height: Dimens.twentyFour),
                ElevatedButton(
                  onPressed: () => controller.addQuestion(1),
                  child: const Text('Ajouter une question'),
                ),
              ],
            ),
          );
        }
        // Utiliser un StatefulBuilder ou garder le DefaultTabController en dehors de l'Obx
        return DefaultTabController(
          length: 4,
          child: Column(
            children: [
              const TabBar(
                tabs: [
                  Tab(text: 'Round 1\nSélection'),
                  Tab(text: 'Round 2\nHot Challenge'),
                  Tab(text: 'Round 3\nDéfi'),
                  Tab(text: 'Round 4\nFinale'),
                ],
                labelStyle: TextStyle(fontWeight: FontWeight.bold),
              ),
              Expanded(
                child: TabBarView(
                  children: List.generate(4, (index) {
                    final roundNum = index + 1;
                    final questions = controller.questionsByRound[roundNum] ?? [];
                    return _RoundQuestionsList(
                      roundNumber: roundNum,
                      questions: questions,
                      controller: controller,
                    );
                  }),
                ),
              ),
            ],
          ),
        );
      }),
    );
  }
}

class _RoundQuestionsList extends StatelessWidget {
  final int roundNumber;
  final List<QuestionModel> questions;
  final QuestionController controller;

  const _RoundQuestionsList({
    required this.roundNumber,
    required this.questions,
    required this.controller,
  });

  @override
  Widget build(BuildContext context) {
    if (questions.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.question_mark, size: 64, color: Colors.grey),
            SizedBox(height: Dimens.sixTeen),
            Text('Aucune question pour ce round', style: AppStyles.style16NormalGrey),
            SizedBox(height: Dimens.twentyFour),
            ElevatedButton(
              onPressed: () => controller.addQuestion(roundNumber),
              child: const Text('Ajouter une question'),
            ),
          ],
        ),
      );
    }
    return ListView.builder(
      padding: EdgeInsets.all(Dimens.sixTeen),
      itemCount: questions.length,
      itemBuilder: (context, index) {
        final q = questions[index];
        return Card(
          margin: EdgeInsets.only(bottom: Dimens.twelve),
          child: ListTile(
            leading: CircleAvatar(child: Text('${index + 1}')),
            title: Text(q.text, maxLines: 2, overflow: TextOverflow.ellipsis),
            subtitle: Text(
              'Timer: ${q.timerSeconds}s • ${q.difficultyLabel} • ${q.hasMedia ? 'Média' : 'Texte'}',
              style: AppStyles.style12NormalGrey,
            ),
            trailing: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                IconButton(
                  icon: const Icon(Icons.edit, color: Colors.blue),
                  onPressed: () => controller.editQuestion(q),
                ),
                IconButton(
                  icon: const Icon(Icons.delete, color: Colors.red),
                  onPressed: () => controller.deleteQuestion(q),
                ),
              ],
            ),
            onTap: () => controller.editQuestion(q),
          ),
        );
      },
    );
  }
}