// lib/features/quiz/views/quiz_list_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/models/quiz_model.dart';
import '../../../core/utils/responsive.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/quiz_list_controller.dart';
import 'widgets/quiz_card.dart';
import 'widgets/quiz_filter_bar.dart';

class QuizListView extends GetView<QuizListController> {
  const QuizListView({super.key});

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        'Mes Quiz',
      currentRoute: AppRoutes.quizList,
      actions: [
        IconButton(
          icon:      Icon(Icons.refresh, size: r.iconMD),
          onPressed: controller.refreshQuizzes,
          tooltip:   'Actualiser',
        ),
      ],
      floatingActionButton: FloatingActionButton.extended(
        onPressed:       controller.goToCreate,
        backgroundColor: AppColors.primary,
        icon: Icon(
          Icons.add,
          color: Colors.white,
          size:  r.iconSize(20),
        ),
        label: Text(
          'Nouveau Quiz',
          style: TextStyle(
            color:      Colors.white,
            fontWeight: FontWeight.w600,
            fontSize:   r.fontSM,
          ),
        ),
      ),
      body: Obx(() {
        // Loading initial
        if (controller.isLoading.value && controller.quizzes.isEmpty) {
          return const NaLoading(message: 'Chargement des quiz...');
        }

        // Erreur
        if (controller.error.value.isNotEmpty && controller.quizzes.isEmpty) {
          return _buildError(r);
        }

        // Contenu
        return RefreshIndicator(
          onRefresh: controller.refreshQuizzes,
          child: CustomScrollView(
            controller: controller.scrollController,
            physics:    const AlwaysScrollableScrollPhysics(),
            slivers: [
              // Filtres
              SliverToBoxAdapter(
                child: Padding(
                  padding: r.pagePaddingAll,
                  child: const QuizFilterBar(),
                ),
              ),

              // Espacement
              SliverToBoxAdapter(
                child: SizedBox(height: r.spaceSM),
              ),

              // Liste ou vide
              controller.quizzes.isEmpty
                  ? SliverToBoxAdapter(child: _buildEmpty(r))
                  : _buildQuizList(r),

              // Loading more
              if (controller.isLoadingMore.value)
                SliverToBoxAdapter(
                  child: Padding(
                    padding: EdgeInsets.all(r.paddingLG),
                    child: NaLoading.inline(context),
                  ),
                ),

              // Bottom spacing pour FAB
              SliverToBoxAdapter(
                child: SizedBox(height: r.paddingXXL + 40),
              ),
            ],
          ),
        );
      }),
    );
  }

  // ==========================================
  // LISTE/GRILLE RESPONSIVE
  // ==========================================
  Widget _buildQuizList(Responsive r) {
    final columns = r.gridColumns;

    // Mobile : liste simple
    if (columns <= 1) {
      return SliverPadding(
        padding: r.pagePaddingHorizontal,
        sliver: SliverList(
          delegate: SliverChildBuilderDelegate(
                (context, index) {
              final quiz = controller.quizzes[index];
              return Padding(
                padding: EdgeInsets.only(bottom: r.spaceSM + 4),
                child: _buildQuizCard(quiz),
              );
            },
            childCount: controller.quizzes.length,
          ),
        ),
      );
    }

    // Tablette/Desktop : grille
    return SliverPadding(
      padding: r.pagePaddingHorizontal,
      sliver: SliverGrid(
        gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount:  columns,
          mainAxisSpacing:  r.gridSpacing,
          crossAxisSpacing: r.gridSpacing,
          // Hauteur adaptative selon le nombre de colonnes
          mainAxisExtent: _getCardHeight(r, columns),
        ),
        delegate: SliverChildBuilderDelegate(
              (context, index) {
            final quiz = controller.quizzes[index];
            return _buildQuizCard(quiz);
          },
          childCount: controller.quizzes.length,
        ),
      ),
    );
  }

  // ==========================================
  // HAUTEUR DE CARD SELON LA GRILLE
  // ==========================================
  double _getCardHeight(Responsive r, int columns) {
    if (r.isMobilePhone) return 230;
    if (r.isTablet) {
      if (r.isLandscape) return 240;
      return 250;
    }
    if (columns >= 4) return 245;
    if (columns >= 3) return 250;
    return 260;
  }

  // ==========================================
  // QUIZ CARD
  // ==========================================
  Widget _buildQuizCard(QuizModel quiz) {
    return QuizCard(
      quiz:        quiz,
      onTap:       () => controller.goToDetail(quiz),
      onQuestions: () => controller.goToQuestions(quiz),
      onShare:     () => controller.shareQuiz(quiz),
      onPublish:   quiz.isDraft ? () => controller.publishQuiz(quiz) : null,
      onDuplicate: () => controller.duplicateQuiz(quiz),
      onDelete:    () => controller.deleteQuiz(quiz),
    );
  }

  // ==========================================
  // EMPTY STATE
  // ==========================================
  Widget _buildEmpty(Responsive r) {
    return Center(
      child: Padding(
        padding: EdgeInsets.all(r.paddingXL),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.quiz_outlined,
              size:  r.iconSize(72),
              color: AppColors.textSecondary.withOpacity(0.3),
            ),
            SizedBox(height: r.spaceLG),
            Text(
              controller.hasActiveFilters
                  ? 'Aucun quiz trouvé'
                  : 'Aucun quiz pour le moment',
              style: TextStyle(
                fontSize:   r.fontXL,
                fontWeight: FontWeight.w600,
                color:      AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
            SizedBox(height: r.spaceSM),
            Text(
              controller.hasActiveFilters
                  ? 'Essayez de modifier vos filtres'
                  : 'Créez votre premier quiz ou\ngénérez-en un avec l\'IA !',
              style: TextStyle(
                fontSize: r.fontSM,
                color:    AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
            SizedBox(height: r.spaceLG),

            if (controller.hasActiveFilters)
              SizedBox(
                width: r.scale(200),
                child: NaButton(
                  text:       'Effacer les filtres',
                  onPressed:  controller.clearFilters,
                  type:       NaButtonType.outline,
                  isFullWidth: false,
                  icon:       Icons.clear,
                  size:       NaButtonSize.small,
                ),
              )
            else
              r.isMobilePhone
                  ? _buildEmptyActionsMobile(r)
                  : _buildEmptyActionsDesktop(r),
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyActionsMobile(Responsive r) {
    return Column(
      children: [
        NaButton(
          text:      'Créer un quiz',
          onPressed: controller.goToCreate,
          icon:      Icons.add,
        ),
        SizedBox(height: r.spaceSM),
        NaButton(
          text:      'Générer avec IA',
          onPressed: () => Get.toNamed(AppRoutes.generateQuiz),
          type:      NaButtonType.secondary,
          icon:      Icons.auto_awesome,
        ),
      ],
    );
  }

  Widget _buildEmptyActionsDesktop(Responsive r) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        SizedBox(
          width: r.scale(180),
          child: NaButton(
            text:       'Créer un quiz',
            onPressed:  controller.goToCreate,
            isFullWidth: false,
            icon:       Icons.add,
          ),
        ),
        SizedBox(width: r.spaceMD),
        SizedBox(
          width: r.scale(180),
          child: NaButton(
            text:       'Générer avec IA',
            onPressed:  () => Get.toNamed(AppRoutes.generateQuiz),
            type:       NaButtonType.secondary,
            isFullWidth: false,
            icon:       Icons.auto_awesome,
          ),
        ),
      ],
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================
  Widget _buildError(Responsive r) {
    return Center(
      child: Padding(
        padding: EdgeInsets.all(r.paddingXL),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.error_outline,
              size:  r.iconSize(64),
              color: AppColors.error,
            ),
            SizedBox(height: r.spaceMD),
            Text(
              'Erreur',
              style: TextStyle(
                fontSize:   r.fontH4,
                fontWeight: FontWeight.w700,
                color:      AppColors.textPrimary,
              ),
            ),
            SizedBox(height: r.spaceSM),
            Text(
              controller.error.value,
              style: TextStyle(
                fontSize: r.fontSM,
                color:    AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
            SizedBox(height: r.spaceLG),
            SizedBox(
              width: r.scale(200),
              child: NaButton(
                text:       'Réessayer',
                onPressed:  controller.refreshQuizzes,
                icon:       Icons.refresh,
                isFullWidth: false,
              ),
            ),
          ],
        ),
      ),
    );
  }
}