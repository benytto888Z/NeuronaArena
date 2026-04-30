// lib/features/dashboard/views/dashboard_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../app/theme/app_text_styles.dart';
import '../../../core/utils/responsive_helper.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/dashboard_controller.dart';
import 'widgets/stat_card.dart';
import 'widgets/recent_quiz_card.dart';


import '../../../core/utils/responsive.dart';

class DashboardView extends GetView<DashboardController> {
  const DashboardView({super.key});

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context); // ← Instancier ici

    return MainLayout(
      title:        'Dashboard',
      currentRoute: AppRoutes.dashboard,
      body: Obx(() {
        if (controller.isLoading.value) {
          return const NaLoading(message: 'Chargement...');
        }

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: SingleChildScrollView(
            padding: r.pagePaddingAll, // ← Responsive
            child: ConstrainedBox(
              constraints: BoxConstraints(maxWidth: r.maxContentWidth),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildWelcome(r),
                  SizedBox(height: r.spaceLG),
                  _buildStats(r),
                  SizedBox(height: r.spaceXL),
                  _buildQuickActions(r),
                  SizedBox(height: r.spaceXL),
                  _buildRecentQuizzes(r),
                  SizedBox(height: r.paddingXXL),
                ],
              ),
            ),
          ),
        );
      }),
    );
  }

  Widget _buildWelcome(Responsive r) {
    return Container(
      width: double.infinity,
      padding: EdgeInsets.all(r.paddingLG),
      decoration: BoxDecoration(
        gradient: AppColors.primaryGradient,
        borderRadius: BorderRadius.circular(r.radiusXL),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Bonjour, ${controller.userName} 👋',
            style: TextStyle(
              fontSize:   r.welcomeTitleSize,
              fontWeight: FontWeight.w800,
              color:      Colors.white,
            ),
          ),
          SizedBox(height: r.spaceSM),
          Text(
            'Créez et gérez vos quiz interactifs',
            style: TextStyle(
              fontSize: r.welcomeSubtitleSize,
              color:    Colors.white.withOpacity(0.85),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStats(Responsive r) {
    final stats = [
      StatCard(
        title: 'Quiz Total',
        value: '${controller.totalQuizzes}',
        icon: Icons.quiz_rounded,
        color: AppColors.primary,
        onTap: () => Get.toNamed(AppRoutes.quizList),
      ),
      StatCard(
        title: 'Publiés',
        value: '${controller.publishedQuizzes}',
        icon: Icons.check_circle_rounded,
        color: AppColors.success,
        onTap: () => Get.toNamed(AppRoutes.quizList),
      ),
      StatCard(
        title: 'Brouillons',
        value: '${controller.draftQuizzes}',
        icon: Icons.edit_note_rounded,
        color: AppColors.warning,
        onTap: () => Get.toNamed(AppRoutes.quizList),
      ),
      StatCard(
        title: 'Parties jouées',
        value: '${controller.totalPlays}',
        icon: Icons.sports_esports_rounded,
        color: AppColors.secondary,
      ),
    ];

    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: r.statsColumns,
        mainAxisSpacing: r.gridSpacing,
        crossAxisSpacing: r.gridSpacing,
        // ✅ Utiliser mainAxisExtent au lieu de childAspectRatio
        // pour contrôler la hauteur exacte
        mainAxisExtent: r.isMobilePhone ? 150 : 170,
      ),
      itemCount: stats.length,
      itemBuilder: (context, index) => stats[index],
    );
  }
  Widget _buildStatCard(Responsive r, Map<String, dynamic> data) {
    return Container(
      padding: EdgeInsets.all(r.cardPadding),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.cardRadius),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width:  r.statIconBoxSize,
            height: r.statIconBoxSize,
            decoration: BoxDecoration(
              color: (data['color'] as Color).withOpacity(0.1),
              borderRadius: BorderRadius.circular(r.radiusMD),
            ),
            child: Icon(
              data['icon'] as IconData,
              color: data['color'] as Color,
              size:  r.iconSize(22),
            ),
          ),
          SizedBox(height: r.spaceMD),
          Text(
            data['value'] as String,
            style: TextStyle(
              fontSize:   r.statValueSize,
              fontWeight: FontWeight.w800,
              color:      AppColors.textPrimary,
            ),
          ),
          SizedBox(height: r.spaceXS),
          Text(
            data['title'] as String,
            style: TextStyle(
              fontSize:   r.fontSM,
              fontWeight: FontWeight.w500,
              color:      AppColors.textSecondary,
            ),
          ),
        ],
      ),
    );
  }

  Map<String, dynamic> _statData(
      String title, String value, IconData icon, Color color) {
    return {
      'title': title,
      'value': value,
      'icon':  icon,
      'color': color,
    };
  }

  Widget _buildQuickActions(Responsive r) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Actions rapides',
          style: TextStyle(
            fontSize:   r.fontH4,
            fontWeight: FontWeight.w700,
          ),
        ),
        SizedBox(height: r.spaceMD),
        Wrap(
          spacing:    r.gridSpacing,
          runSpacing: r.gridSpacing,
          children: [
            _buildActionBtn(r, Icons.add_circle_outline_rounded,
                'Créer un quiz', AppColors.primary,
                    () => Get.toNamed(AppRoutes.quizCreate)),
            _buildActionBtn(r, Icons.auto_awesome,
                'Générer avec IA', AppColors.secondary,
                    () => Get.toNamed(AppRoutes.generateQuiz)),
            _buildActionBtn(r, Icons.sports_esports_rounded,
                'Lancer une partie', AppColors.accent,
                    () => Get.toNamed(AppRoutes.gameHome)),
            _buildActionBtn(r, Icons.public_rounded,
                'Bibliothèque', AppColors.info,
                    () => Get.toNamed(AppRoutes.library)),
          ],
        ),
      ],
    );
  }

  Widget _buildActionBtn(
      Responsive r,
      IconData icon,
      String label,
      Color color,
      VoidCallback onTap,
      ) {
    return InkWell(
      onTap:        onTap,
      borderRadius: BorderRadius.circular(r.radiusLG),
      child: Container(
        width:   r.quickActionWidth,
        padding: EdgeInsets.symmetric(
          horizontal: r.paddingMD,
          vertical:   r.paddingSM + 4,
        ),
        decoration: BoxDecoration(
          color:        color.withOpacity(0.08),
          borderRadius: BorderRadius.circular(r.radiusLG),
          border:       Border.all(color: color.withOpacity(0.2)),
        ),
        child: Row(
          mainAxisSize: r.isMobilePhone
              ? MainAxisSize.max
              : MainAxisSize.min,
          children: [
            Container(
              width:  r.iconSize(36),
              height: r.iconSize(36),
              decoration: BoxDecoration(
                color:        color.withOpacity(0.15),
                borderRadius: BorderRadius.circular(r.radiusSM + 2),
              ),
              child: Icon(icon, color: color, size: r.iconSize(20)),
            ),
            SizedBox(width: r.spaceMD),
            Text(
              label,
              style: TextStyle(
                fontSize:   r.fontSM + 1,
                fontWeight: FontWeight.w600,
                color:      color,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRecentQuizzes(Responsive r) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Quiz récents',
              style: TextStyle(
                fontSize:   r.fontH4,
                fontWeight: FontWeight.w700,
              ),
            ),
            TextButton(
              onPressed: () => Get.toNamed(AppRoutes.quizList),
              child: Text(
                'Voir tout',
                style: TextStyle(fontSize: r.fontSM),
              ),
            ),
          ],
        ),
        SizedBox(height: r.spaceMD),

        if (controller.recentQuizzes.isEmpty)
          _buildEmptyQuizzes(r)
        else
          ListView.separated(
            shrinkWrap: true,
            physics:    const NeverScrollableScrollPhysics(),
            itemCount:  controller.recentQuizzes.length,
            separatorBuilder: (_, __) => SizedBox(height: r.spaceSM),
            itemBuilder: (context, index) {
              return RecentQuizCard(quiz: controller.recentQuizzes[index]);
            },
          ),
      ],
    );
  }

  Widget _buildEmptyQuizzes(Responsive r) {
    return Container(
      width:   double.infinity,
      padding: EdgeInsets.all(r.paddingXL),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.cardRadius),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        children: [
          Icon(
            Icons.quiz_outlined,
            size:  r.iconSize(48),
            color: AppColors.textSecondary.withOpacity(0.5),
          ),
          SizedBox(height: r.spaceMD),
          Text(
            'Aucun quiz pour le moment',
            style: TextStyle(
              fontSize:   r.fontLG,
              fontWeight: FontWeight.w600,
              color:      AppColors.textSecondary,
            ),
          ),
        ],
      ),
    );
  }
}