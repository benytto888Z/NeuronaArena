import 'package:arcade_neurona_v2/core/constants/app_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import '../../../routes/app_pages.dart';
import '../../../shared/models/quiz_model.dart';
import '../controllers/dashboard_controller.dart';
import '../controllers/auth_controller.dart';
import '../../../core/values/color_values.dart';
import '../../../core/styles/app_styles.dart';
import '../../../core/utils/dimens.dart';


class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final authController = Get.find<AuthController>();
    final controller = Get.find<DashboardController>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Dashboard'),
        centerTitle: true,
        actions: [
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: () => Get.toNamed(AppRoutes.BACKOFFICE_SETTINGS),
          ),
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () => authController.logout(),
          ),
        ],
      ),
      drawer: _buildDrawer(),
      body: LayoutBuilder(
        builder: (context, constraints) {
          final isLandscape = constraints.maxWidth > constraints.maxHeight;
          final isWeb = constraints.maxWidth > 800;

          return SingleChildScrollView(
            padding: EdgeInsets.all(Dimens.twenty),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Message de bienvenue
                _buildWelcomeBanner(controller, isLandscape),
                SizedBox(height: Dimens.twentyFour),

                // Statistiques
                Text(
                  'Statistiques',
                  style: AppStyles.style20Bold,
                ),
                SizedBox(height: Dimens.sixTeen),

                // Grille de statistiques responsive
                Obx(() {
                  return Wrap(
                    spacing: Dimens.twelve,
                    runSpacing: Dimens.twelve,
                    children: [
                      _StatCard(
                        title: 'Total Quiz',
                        value: controller.totalQuizzes.value.toString(),
                        icon: Icons.quiz,
                        color: ColorValues.gamePrimary,
                      ),
                      _StatCard(
                        title: 'Publiés',
                        value: controller.publishedQuizzes.value.toString(),
                        icon: Icons.public,
                        color: Colors.green,
                      ),
                      _StatCard(
                        title: 'Brouillons',
                        value: controller.draftQuizzes.value.toString(),
                        icon: Icons.edit_note,
                        color: Colors.orange,
                      ),
                      _StatCard(
                        title: 'Parties jouées',
                        value: controller.totalPlays.value.toString(),
                        icon: Icons.people,
                        color: ColorValues.gameSecondary,
                      ),
                      if (isWeb || isLandscape)
                        _StatCard(
                          title: 'Quiz publics',
                          value: controller.publicQuizzes.value.toString(),
                          icon: Icons.public,
                          color: ColorValues.gameTimer,
                        ),
                    ],
                  );
                }),
                SizedBox(height: Dimens.twentyFour),

                // Actions rapides
                Text(
                  'Actions rapides',
                  style: AppStyles.style20Bold,
                ),
                SizedBox(height: Dimens.sixTeen),

                Wrap(
                  spacing: Dimens.sixTeen,
                  runSpacing: Dimens.sixTeen,
                  children: [
                    _ActionCard(
                      title: 'Nouveau Quiz',
                      icon: Icons.add_circle_outline,
                      color: ColorValues.gamePrimary,
                      onTap: () => Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_FORM),
                    ),
                    _ActionCard(
                      title: 'Bibliothèque',
                      icon: Icons.library_books,
                      color: ColorValues.gameSecondary,
                      onTap: () => Get.toNamed('/library'),
                    ),
                    _ActionCard(
                      title: 'neurobot_ai'.tr,
                      icon: AppIcons.neuroBot,
                      color: ColorValues.gameTimer,
                      onTap: () => Get.toNamed(AppRoutes.BACKOFFICE_DEEPSEEK),
                    ),
                  ],
                ),
                SizedBox(height: Dimens.twentyFour),

                // Derniers quiz
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'Derniers quiz',
                      style: AppStyles.style20Bold,
                    ),
                    TextButton(
                      onPressed: () =>
                          Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_LIST),
                      child: const Text('Voir tout'),
                    ),
                  ],
                ),
                SizedBox(height: Dimens.sixTeen),

                Obx(() {
                  if (controller.recentQuizzes.isEmpty) {
                    return Center(
                      child: Padding(
                        padding: EdgeInsets.all(Dimens.thirtyTwo),
                        child: Text(
                          'Aucun quiz pour le moment',
                          style: AppStyles.style16NormalGrey,
                        ),
                      ),
                    );
                  }
                  return ListView.builder(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemCount: controller.recentQuizzes.length,
                    itemBuilder: (context, index) {
                      final quiz = controller.recentQuizzes[index];
                      return _QuizListItem(quiz: quiz);
                    },
                  );
                }),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _buildWelcomeBanner(DashboardController controller, bool isLandscape) {
    return Container(
      padding: EdgeInsets.all(Dimens.sixTeen),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF00D2FF), Color(0xFF7C3AED)],
        ),
        borderRadius: BorderRadius.circular(Dimens.sixTeen),
      ),
      child: Row(
        children: [
          CircleAvatar(
            radius: isLandscape ? 24.r : 28.r,
            backgroundColor: Colors.white,
            child: Text(
              controller.userName.value.isNotEmpty
                  ? controller.userName.value[0].toUpperCase()
                  : 'U',
              style: AppStyles.style20Bold.copyWith(
                color: ColorValues.gamePrimary,
              ),
            ),
          ),
          SizedBox(width: Dimens.sixTeen),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Bonjour, ${controller.userName.value}!',
                  style: AppStyles.style20Bold.copyWith(
                    color: Colors.white,
                  ),
                ),
                Text(
                  controller.isSuperAdmin.value
                      ? 'Super Administrateur'
                      : 'Créateur de quiz',
                  style: AppStyles.style14NormalWhite,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDrawer() {
    return Drawer(
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          DrawerHeader(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                colors: [Color(0xFF00D2FF), Color(0xFF7C3AED)],
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                const Icon(Icons.quiz, size: 48, color: Colors.white),
                SizedBox(height: Dimens.eight),
                Text(
                  'Neurona Arena',
                  style: AppStyles.style20Bold.copyWith(color: Colors.white),
                ),
                Text(
                  'Backoffice',
                  style: AppStyles.style14NormalWhite,
                ),
              ],
            ),
          ),
          ListTile(
            leading: const Icon(Icons.dashboard),
            title: const Text('Dashboard'),
            selected: true,
            onTap: () => Get.back(),
          ),
          ListTile(
            leading: const Icon(Icons.quiz),
            title: const Text('Mes quiz'),
            onTap: () {
              Get.back();
              Get.toNamed(AppRoutes.BACKOFFICE_QUIZ_LIST);
            },
          ),
          ListTile(
            leading: const Icon(Icons.category),
            title: const Text('Catégories'),
            onTap: () {
              Get.back();
              Get.toNamed(AppRoutes.BACKOFFICE_CATEGORIES);
            },
          ),
          ListTile(
            leading: const Icon(Icons.share),
            title: const Text('Partages'),
            onTap: () {
              Get.back();
              Get.toNamed(AppRoutes.BACKOFFICE_SHARES);
            },
          ),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.settings),
            title: const Text('Paramètres'),
            onTap: () {
              Get.back();
              Get.toNamed(AppRoutes.BACKOFFICE_SETTINGS);
            },
          ),
        ],
      ),
    );
  }
}

// ==========================================
// WIDGETS PERSONNALISÉS CORRIGÉS
// ==========================================

class _StatCard extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;
  final Color color;

  const _StatCard({
    required this.title,
    required this.value,
    required this.icon,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    // Utiliser ConstrainedBox avec une largeur minimale et maximale
    return ConstrainedBox(
      constraints: BoxConstraints(
        minWidth: 120.w,
        maxWidth: 160.w,
        minHeight: 100.h,
      ),
      child: Card(
        elevation: 2,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(Dimens.sixTeen),
        ),
        child: Padding(
          padding: EdgeInsets.all(Dimens.twelve),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            mainAxisSize: MainAxisSize.min, // Important pour éviter overflow
            children: [
              Icon(icon, size: Dimens.thirtyTwo, color: color),
              SizedBox(height: Dimens.eight),
              Text(
                value,
                style: AppStyles.style24Bold.copyWith(fontSize: 24.sp),
                textAlign: TextAlign.center,
              ),
              SizedBox(height: Dimens.four),
              Text(
                title,
                style: AppStyles.style14NormalGrey.copyWith(fontSize: 12.sp),
                textAlign: TextAlign.center,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ActionCard extends StatelessWidget {
  final String title;
  final IconData icon;
  final Color color;
  final VoidCallback onTap;

  const _ActionCard({
    required this.title,
    required this.icon,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ConstrainedBox(
      constraints: BoxConstraints(
        minWidth: 100.w,
        maxWidth: 140.w,
      ),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(Dimens.sixTeen),
        child: Card(
          elevation: 2,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(Dimens.sixTeen),
          ),
          child: Padding(
            padding: EdgeInsets.all(Dimens.sixTeen),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(icon, size: Dimens.thirtyTwo, color: color),
                SizedBox(height: Dimens.twelve),
                Text(
                  title,
                  style: AppStyles.style14Bold,
                  textAlign: TextAlign.center,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _QuizListItem extends StatelessWidget {
  final QuizModel quiz;

  const _QuizListItem({required this.quiz});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: EdgeInsets.only(bottom: Dimens.twelve),
      child: ListTile(
        leading: Container(
          width: Dimens.fifty,
          height: Dimens.fifty,
          decoration: BoxDecoration(
            color: quiz.status == 'published'
                ? Colors.green.withOpacity(0.1)
                : Colors.orange.withOpacity(0.1),
            borderRadius: BorderRadius.circular(Dimens.twelve),
          ),
          child: Icon(
            Icons.quiz,
            color: quiz.status == 'published' ? Colors.green : Colors.orange,
          ),
        ),
        title: Text(
          quiz.title,
          style: AppStyles.style16Bold,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
        ),
        subtitle: Text(
          '${quiz.questionsCount} questions • ${quiz.playCount} parties • ${quiz
              .statusLabel}',
          style: AppStyles.style12NormalGrey,
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
        ),
        trailing: Container(
          padding: EdgeInsets.symmetric(
              horizontal: Dimens.eight, vertical: Dimens.four),
          decoration: BoxDecoration(
            color: quiz.statusColor.withOpacity(0.1),
            borderRadius: BorderRadius.circular(Dimens.twenty),
          ),
          child: Text(
            quiz.statusLabel,
            style: TextStyle(
              fontSize: 12.sp,
              color: quiz.statusColor,
            ),
          ),
        ),
        onTap: () {
          Get.toNamed(
            AppRoutes.BACKOFFICE_QUIZ_EDIT,
            arguments: {'quiz_id': quiz.quizId},
          );
        },
      ),
    );
  }
}