import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import '../../../routes/app_pages.dart';
import '../../../shared/models/quiz_model.dart';
import '../controllers/quiz_controller.dart';
import '../../../core/values/color_values.dart';
import '../../../core/styles/app_styles.dart';
import '../../../core/utils/dimens.dart';




class QuizListScreen extends StatefulWidget {
  const QuizListScreen({super.key});

  @override
  State<QuizListScreen> createState() => _QuizListScreenState();
}

class _QuizListScreenState extends State<QuizListScreen> {
  final QuizController controller = Get.put(QuizController());
  final ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(() {
      if (_scrollController.position.pixels >= _scrollController.position.maxScrollExtent - 200) {
        controller.loadMore();
      }
    });
  }

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Mes quiz'),
        centerTitle: true,
        actions: [
          IconButton(
            icon: const Icon(Icons.add),
            onPressed: () => Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_FORM),
          ),
          IconButton(
            icon: const Icon(Icons.filter_list),
            onPressed: () => _showFilterDialog(),
          ),
        ],
      ),
      body: Obx(() {
        if (controller.isLoading.value && controller.quizzes.isEmpty) {
          return const Center(child: CircularProgressIndicator());
        }
        if (controller.quizzes.isEmpty && !controller.isLoading.value) {
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.quiz, size: 80.w, color: Colors.grey),
                SizedBox(height: Dimens.sixTeen),
                Text(
                  'Aucun quiz',
                  style: AppStyles.style18Bold.copyWith(color: Colors.grey),
                ),
                SizedBox(height: Dimens.twelve),
                ElevatedButton(
                  onPressed: () => Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_FORM),
                  child: const Text('Créer mon premier quiz'),
                ),
              ],
            ),
          );
        }
        return RefreshIndicator(
          onRefresh: controller.refreshList,
          child: ListView.builder(
            controller: _scrollController,
            padding: EdgeInsets.all(Dimens.sixTeen),
            itemCount: controller.quizzes.length + (controller.hasMore.value ? 1 : 0),
            itemBuilder: (context, index) {
              if (index == controller.quizzes.length) {
                return const Padding(
                  padding: EdgeInsets.all(16.0),
                  child: Center(child: CircularProgressIndicator()),
                );
              }
              final quiz = controller.quizzes[index];
              return _QuizCard(quiz: quiz, controller: controller);
            },
          ),
        );
      }),
    );
  }

  void _showFilterDialog() {
    Get.bottomSheet(
      Container(
        padding: EdgeInsets.all(Dimens.twenty),
        decoration: BoxDecoration(
          color: Get.isDarkMode ? ColorValues.appSecondaryBgColor : Colors.white,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Filtres', style: AppStyles.style20Bold),
            SizedBox(height: Dimens.sixTeen),
            DropdownButtonFormField<String>(
              value: controller.selectedStatus.value,
              hint: const Text('Statut'),
              items: const [
                DropdownMenuItem(value: null, child: Text('Tous')),
                DropdownMenuItem(value: 'published', child: Text('Publié')),
                DropdownMenuItem(value: 'draft', child: Text('Brouillon')),
              ],
              onChanged: (value) {
                controller.selectedStatus.value = value;
              },
            ),
            SizedBox(height: Dimens.sixTeen),
            DropdownButtonFormField<String>(
              value: controller.selectedSource.value,
              hint: const Text('Source'),
              items: [
                DropdownMenuItem(value: null, child: Text('Toutes')),
                DropdownMenuItem(value: 'manual', child: Text('Manuel')),
                DropdownMenuItem<String>(
                  value: 'deepseek',
                  child: Text('neurobot_ai'.tr),
                ),
                DropdownMenuItem(value: 'import', child: Text('Import')),
              ],
              onChanged: (value) {
                controller.selectedSource.value = value;
              },
            ),
            SizedBox(height: Dimens.twentyFour),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: () {
                      controller.resetFilters();
                      Get.back();
                    },
                    child: const Text('Réinitialiser'),
                  ),
                ),
                SizedBox(width: Dimens.sixTeen),
                Expanded(
                  child: ElevatedButton(
                    onPressed: () {
                      controller.applyFilters();
                      Get.back();
                    },
                    child: const Text('Appliquer'),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _QuizCard extends StatelessWidget {
  final QuizModel quiz;
  final QuizController controller;

  const _QuizCard({required this.quiz, required this.controller});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: EdgeInsets.only(bottom: Dimens.twelve),
      child: InkWell(
        onTap: () => Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_EDIT, arguments: {'quiz_id': quiz.quizId}),
        borderRadius: BorderRadius.circular(Dimens.sixTeen),
        child: Padding(
          padding: EdgeInsets.all(Dimens.sixTeen),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    width: Dimens.fifty,
                    height: Dimens.fifty,
                    decoration: BoxDecoration(
                      color: quiz.statusColor.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(Dimens.twelve),
                    ),
                    child: Icon(Icons.quiz, color: quiz.statusColor),
                  ),
                  SizedBox(width: Dimens.sixTeen),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(quiz.title, style: AppStyles.style16Bold, maxLines: 1, overflow: TextOverflow.ellipsis),
                        Text(
                          '${quiz.questionsCount} questions • ${quiz.gameModeLabel} • ${quiz.difficultyLabel}',
                          style: AppStyles.style12NormalGrey,
                        ),
                      ],
                    ),
                  ),
                  Container(
                    padding: EdgeInsets.symmetric(horizontal: Dimens.eight, vertical: Dimens.four),
                    decoration: BoxDecoration(
                      color: quiz.statusColor.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(Dimens.twenty),
                    ),
                    child: Text(quiz.statusLabel, style: TextStyle(fontSize: 12.sp, color: quiz.statusColor)),
                  ),
                ],
              ),
              SizedBox(height: Dimens.twelve),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceAround,
                children: [
                  _ActionButton(
                    icon: Icons.edit,
                    label: 'Modifier',
                    onTap: () => Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_EDIT, arguments: {'quiz_id': quiz.quizId}),
                  ),
                  if (quiz.status != 'published')
                    _ActionButton(
                      icon: Icons.publish,
                      label: 'Publier',
                      onTap: () => controller.publishQuiz(quiz),
                    ),
                  _ActionButton(
                    icon: Icons.copy,
                    label: 'Dupliquer',
                    onTap: () => controller.duplicateQuiz(quiz),
                  ),
                  _ActionButton(
                    icon: quiz.isPublic ? Icons.public : Icons.lock,
                    label: quiz.isPublic ? 'Public' : 'Privé',
                    onTap: () => controller.toggleVisibility(quiz),
                  ),
                  // ✅ NOUVEAU BOUTON POUR LES QUESTIONS
                  _ActionButton(
                    icon: Icons.question_answer,
                    label: 'Questions',
                    onTap: () {
                      Get.toNamed(
                        AppRoutes.BACKOFFICE_QUESTION_LIST,
                        arguments: {
                          'quiz_id': quiz.quizId,
                          'quiz_title': quiz.title,
                        },
                      );
                    },
                  ),
                  _ActionButton(
                    icon: Icons.delete,
                    label: 'Supprimer',
                    color: Colors.red,
                    onTap: () => controller.deleteQuiz(quiz),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ActionButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;
  final Color? color;

  const _ActionButton({required this.icon, required this.label, required this.onTap, this.color});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(Dimens.twelve),
      child: Padding(
        padding: EdgeInsets.symmetric(horizontal: Dimens.eight, vertical: Dimens.eight),
        child: Column(
          children: [
            Icon(icon, size: Dimens.twenty, color: color ?? ColorValues.gamePrimary),
            SizedBox(height: Dimens.four),
            Text(label, style: TextStyle(fontSize: 10.sp, color: color ?? ColorValues.gamePrimary)),
          ],
        ),
      ),
    );
  }
}