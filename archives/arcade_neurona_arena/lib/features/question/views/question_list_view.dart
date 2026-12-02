// lib/features/question/views/question_list_view.dart
// Changer de StatelessWidget à StatefulWidget pour avoir accès à context

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/models/question_model.dart';
import '../../../core/utils/responsive.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/question_list_controller.dart';
import 'widgets/question_form_dialog.dart';
import 'widgets/question_item_card.dart';
import 'widgets/round_tab.dart';

class QuestionListView extends StatefulWidget {
  const QuestionListView({super.key});

  @override
  State<QuestionListView> createState() => _QuestionListViewState();
}

class _QuestionListViewState extends State<QuestionListView> {
  QuestionListController get controller =>
      Get.find<QuestionListController>();

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        'Questions',
      currentRoute: AppRoutes.questionList,
      actions: [
        IconButton(
          icon:      Icon(Icons.refresh, size: r.iconMD),
          onPressed: controller.refresh,
        ),
      ],
      floatingActionButton: Obx(() {
        if (controller.isRoundFull(controller.activeRound.value)) {
          return const SizedBox.shrink();
        }
        return FloatingActionButton.extended(
          onPressed: () => _showAddDialog(r),
          backgroundColor: AppColors.getRoundColor(controller.activeRound.value),
          icon: Icon(Icons.add, color: Colors.white, size: r.iconSize(20)),
          label: Text(
            'Ajouter',
            style: TextStyle(
              color:      Colors.white,
              fontWeight: FontWeight.w600,
              fontSize:   r.fontSM,
            ),
          ),
        );
      }),
      body: Obx(() {
        if (controller.isLoading.value) {
          return const NaLoading(message: 'Chargement des questions...');
        }

        if (controller.error.value.isNotEmpty) {
          return _buildError(r);
        }

        return Column(
          children: [
            _buildQuizHeader(r),
            _buildRoundTabs(r),
            Expanded(child: _buildQuestionsList(r)),
          ],
        );
      }),
    );
  }

  // ==========================================
  // QUIZ HEADER
  // ==========================================
  Widget _buildQuizHeader(Responsive r) {
    return Container(
      width:   double.infinity,
      padding: EdgeInsets.symmetric(
        horizontal: r.pagePadding,
        vertical:   r.paddingSM + 4,
      ),
      decoration: const BoxDecoration(
        color: AppColors.surface,
        border: Border(bottom: BorderSide(color: AppColors.border)),
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Obx(() => Text(
                  controller.quizTitle.value,
                  style: TextStyle(
                    fontSize:   r.fontLG,
                    fontWeight: FontWeight.w700,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                )),
                SizedBox(height: r.spaceXS),
                Obx(() => Text(
                  '${controller.totalQuestionsCount} questions au total',
                  style: TextStyle(
                    fontSize: r.fontXS,
                    color:    AppColors.textSecondary,
                  ),
                )),
              ],
            ),
          ),
          Container(
            padding: EdgeInsets.symmetric(
              horizontal: r.paddingSM + 2,
              vertical:   r.paddingXS + 2,
            ),
            decoration: BoxDecoration(
              color:        AppColors.primary.withOpacity(0.1),
              borderRadius: BorderRadius.circular(r.radiusSM),
            ),
            child: Text(
              controller.quizId,
              style: TextStyle(
                fontSize:      r.quizIdFontSize,
                fontWeight:    FontWeight.w700,
                color:         AppColors.primary,
                letterSpacing: 1.5,
                fontFamily:    'monospace',
              ),
            ),
          ),
        ],
      ),
    );
  }

  // ==========================================
  // ROUND TABS
  // ==========================================
  Widget _buildRoundTabs(Responsive r) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.pagePadding,
        vertical:   r.paddingSM + 2,
      ),
      decoration: const BoxDecoration(
        color: AppColors.surface,
        border: Border(bottom: BorderSide(color: AppColors.border)),
      ),
      child: Obx(() => Row(
        children: List.generate(4, (index) {
          final round = index + 1;
          return Expanded(
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: r.spaceXS),
              child: RoundTab(
                round:         round,
                isActive:      controller.activeRound.value == round,
                questionCount: controller.questionsCountForRound(round),
                maxQuestions:  controller.maxQuestionsForRound(round),
                onTap:         () => controller.setActiveRound(round),
              ),
            ),
          );
        }),
      )),
    );
  }

  // ==========================================
  // LISTE DES QUESTIONS
  // ==========================================
  Widget _buildQuestionsList(Responsive r) {
    return Obx(() {
      final questions = controller.currentQuestions;
      final round     = controller.activeRound.value;
      final roundName = AppConstants.roundNames[round] ?? 'Round $round';
      final color     = AppColors.getRoundColor(round);

      if (questions.isEmpty) {
        return _buildEmptyRound(r, round, roundName, color);
      }

      return RefreshIndicator(
        onRefresh: controller.refresh,
        child: ListView.builder(
          padding:   EdgeInsets.all(r.pagePadding),
          itemCount: questions.length,
          itemBuilder: (context, index) {
            final question = questions[index];
            return Padding(
              padding: EdgeInsets.only(bottom: r.spaceSM + 4),
              child: QuestionItemCard(
                question: question,
                index:    index,
                onEdit:   () => _showEditDialog(r, question),
                onDelete: () => controller.deleteQuestion(question),
                onMove:   (targetRound) =>
                    controller.moveQuestion(question, targetRound),
              ),
            );
          },
        ),
      );
    });
  }

  // ==========================================
  // EMPTY ROUND
  // ==========================================
  Widget _buildEmptyRound(
      Responsive r, int round, String roundName, Color color,
      ) {
    return Center(
      child: Padding(
        padding: EdgeInsets.all(r.paddingXL),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width:  r.iconSize(80),
              height: r.iconSize(80),
              decoration: BoxDecoration(
                color:        color.withOpacity(0.1),
                borderRadius: BorderRadius.circular(r.radiusXL),
              ),
              child: Icon(
                Icons.quiz_outlined,
                size:  r.iconSize(40),
                color: color.withOpacity(0.5),
              ),
            ),
            SizedBox(height: r.spaceLG),
            Text(
              'Aucune question dans\n$roundName',
              style: TextStyle(
                fontSize:   r.fontLG,
                fontWeight: FontWeight.w600,
                color:      AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
            SizedBox(height: r.spaceSM),
            Text(
              'Ajoutez des questions pour compléter ce round',
              style: TextStyle(
                fontSize: r.fontSM,
                color:    AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
            SizedBox(height: r.spaceLG),
            SizedBox(
              width: r.scale(220),
              child: NaButton(
                text:       'Ajouter une question',
                onPressed:  () => _showAddDialog(r),
                icon:       Icons.add,
                isFullWidth: false,
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ==========================================
  // ERROR
  // ==========================================
  Widget _buildError(Responsive r) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.error_outline, size: r.iconSize(64), color: AppColors.error),
          SizedBox(height: r.spaceMD),
          Obx(() => Text(
            controller.error.value,
            style:     TextStyle(fontSize: r.fontMD),
            textAlign: TextAlign.center,
          )),
          SizedBox(height: r.spaceLG),
          SizedBox(
            width: r.scale(200),
            child: NaButton(
              text:       'Réessayer',
              onPressed:  controller.refresh,
              icon:       Icons.refresh,
              isFullWidth: false,
            ),
          ),
        ],
      ),
    );
  }

  // ==========================================
  // DIALOGS
  // ==========================================
  void _showAddDialog(Responsive r) async {
    final result = await showDialog<bool>(
      context: context,
      barrierDismissible: false,
      builder: (_) => QuestionFormDialog(
        quizId: controller.quizId,
        round:  controller.activeRound.value,
      ),
    );

    if (result == true) {
      await controller.refresh();
    }
  }

  void _showEditDialog(Responsive r, QuestionModel question) async {
    final result = await showDialog<bool>(
      context: context,
      barrierDismissible: false,
      builder: (_) => QuestionFormDialog(
        quizId:   controller.quizId,
        round:    question.roundNumber,
        question: question,
      ),
    );

    if (result == true) {
      await controller.refresh();
    }
  }
}