// lib/shared/widgets/layout/sidebar_widget.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../app/theme/app_text_styles.dart';
import '../../../app/theme/app_dimensions.dart';
import '../../../core/services/auth_service.dart';

class SidebarWidget extends StatelessWidget {
  final String currentRoute;

  const SidebarWidget({
    super.key,
    required this.currentRoute,
  });

  @override
  Widget build(BuildContext context) {
    final authService = Get.find<AuthService>();

    return Container(
      width: AppDimensions.sidebarWidth,
      decoration: const BoxDecoration(
        gradient: AppColors.sidebarGradient,
      ),
      child: Column(
        children: [
          // ==========================================
          // LOGO
          // ==========================================
          _buildLogo(),

          const SizedBox(height: 8),
          const Divider(color: Colors.white12, height: 1),
          const SizedBox(height: 8),

          // ==========================================
          // MENU ITEMS
          // ==========================================
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(
                horizontal: 12,
                vertical: 8,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Section principale
                  _buildSectionTitle('PRINCIPAL'),
                  const SizedBox(height: 8),
                  _buildMenuItem(
                    icon:     Icons.dashboard_rounded,
                    label:    'Dashboard',
                    route:    AppRoutes.dashboard,
                  ),
                  _buildMenuItem(
                    icon:     Icons.quiz_rounded,
                    label:    'Mes Quiz',
                    route:    AppRoutes.quizList,
                  ),
                  _buildMenuItem(
                    icon:     Icons.auto_awesome,
                    label:    'Générer avec IA',
                    route:    AppRoutes.generateQuiz,
                  ),

                  const SizedBox(height: 20),
                  _buildSectionTitle('COMMUNAUTÉ'),
                  const SizedBox(height: 8),
                  _buildMenuItem(
                    icon:     Icons.public_rounded,
                    label:    'Bibliothèque',
                    route:    AppRoutes.library,
                  ),
                  _buildMenuItem(
                    icon:     Icons.share_rounded,
                    label:    'Mes Partages',
                    route:    AppRoutes.myShares,
                  ),

                  const SizedBox(height: 20),
                  _buildSectionTitle('JEU'),
                  const SizedBox(height: 8),
                  _buildMenuItem(
                    icon:     Icons.sports_esports_rounded,
                    label:    'Neurona Arena',
                    route:    AppRoutes.gameHome,
                    highlight: true,
                  ),

                  // Section admin (conditionnelle)
                  Obx(() {
                    if (!authService.isSuperAdmin.value) {
                      return const SizedBox.shrink();
                    }
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const SizedBox(height: 20),
                        _buildSectionTitle('ADMINISTRATION'),
                        const SizedBox(height: 8),
                        _buildMenuItem(
                          icon:  Icons.admin_panel_settings_rounded,
                          label: 'Admin Dashboard',
                          route: AppRoutes.adminDashboard,
                        ),
                        _buildMenuItem(
                          icon:  Icons.people_rounded,
                          label: 'Utilisateurs',
                          route: AppRoutes.adminUsers,
                        ),
                        _buildMenuItem(
                          icon:  Icons.library_books_rounded,
                          label: 'Tous les Quiz',
                          route: AppRoutes.adminQuizzes,
                        ),
                      ],
                    );
                  }),
                ],
              ),
            ),
          ),

          // ==========================================
          // PROFIL UTILISATEUR EN BAS
          // ==========================================
          const Divider(color: Colors.white12, height: 1),
          _buildUserProfile(authService),
        ],
      ),
    );
  }

  // ==========================================
  // LOGO
  // ==========================================
  Widget _buildLogo() {
    return Padding(
      padding: const EdgeInsets.symmetric(
        horizontal: 20,
        vertical: 20,
      ),
      child: Row(
        children: [
          Container(
            width: 42,
            height: 42,
            decoration: BoxDecoration(
              color: AppColors.primary,
              borderRadius: BorderRadius.circular(12),
            ),
            child: const Center(
              child: Text(
                'NA',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w900,
                  color: Colors.white,
                ),
              ),
            ),
          ),
          const SizedBox(width: 12),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'NEURONA',
                style: AppTextStyles.h5.copyWith(
                  color: Colors.white,
                  letterSpacing: 2,
                  fontSize: 14,
                ),
              ),
              Text(
                'ARENA',
                style: AppTextStyles.caption.copyWith(
                  color: AppColors.sidebarText,
                  letterSpacing: 4,
                  fontSize: 10,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  // ==========================================
  // SECTION TITLE
  // ==========================================
  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(left: 12, top: 4),
      child: Text(title, style: AppTextStyles.sidebarSection),
    );
  }

  // ==========================================
  // MENU ITEM
  // ==========================================
  Widget _buildMenuItem({
    required IconData icon,
    required String label,
    required String route,
    bool highlight = false,
  }) {
    final isActive = currentRoute == route;

    return Padding(
      padding: const EdgeInsets.only(bottom: 4),
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(10),
        child: InkWell(
          onTap: () {
            if (!isActive) Get.toNamed(route);
          },
          borderRadius: BorderRadius.circular(10),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.symmetric(
              horizontal: 12,
              vertical: 11,
            ),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(10),
              color: isActive
                  ? AppColors.sidebarActive.withOpacity(0.15)
                  : highlight
                  ? AppColors.secondary.withOpacity(0.08)
                  : Colors.transparent,
              border: isActive
                  ? Border.all(
                color: AppColors.sidebarActive.withOpacity(0.3),
                width: 1,
              )
                  : null,
            ),
            child: Row(
              children: [
                Icon(
                  icon,
                  size: 20,
                  color: isActive
                      ? AppColors.sidebarActive
                      : highlight
                      ? AppColors.secondary
                      : AppColors.sidebarText,
                ),
                const SizedBox(width: 12),
                Text(
                  label,
                  style: isActive
                      ? AppTextStyles.sidebarItemActive
                      : AppTextStyles.sidebarItem.copyWith(
                    color: highlight
                        ? AppColors.secondary
                        : AppColors.sidebarText,
                  ),
                ),
                if (isActive) ...[
                  const Spacer(),
                  Container(
                    width: 6,
                    height: 6,
                    decoration: const BoxDecoration(
                      color: AppColors.sidebarActive,
                      shape: BoxShape.circle,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }

  // ==========================================
  // USER PROFILE
  // ==========================================
  Widget _buildUserProfile(AuthService authService) {
    return Obx(() => Padding(
      padding: const EdgeInsets.all(16),
      child: InkWell(
        onTap: () => Get.toNamed(AppRoutes.profile),
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.white.withOpacity(0.05),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            children: [
              CircleAvatar(
                radius: 18,
                backgroundColor: AppColors.primary,
                child: Text(
                  authService.userName.isNotEmpty
                      ? authService.userName[0].toUpperCase()
                      : '?',
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w700,
                    fontSize: 14,
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      authService.userName,
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Text(
                      authService.isSuperAdmin.value
                          ? 'Super Admin'
                          : 'Utilisateur',
                      style: TextStyle(
                        color: AppColors.sidebarText,
                        fontSize: 11,
                      ),
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: const Icon(
                  Icons.logout_rounded,
                  color: AppColors.sidebarText,
                  size: 18,
                ),
                onPressed: () => _confirmLogout(authService),
                tooltip: 'Déconnexion',
              ),
            ],
          ),
        ),
      ),
    ));
  }

  void _confirmLogout(AuthService authService) async {
    final confirm = await Get.dialog<bool>(
      AlertDialog(
        title: const Text('Déconnexion'),
        content: const Text('Voulez-vous vous déconnecter ?'),
        actions: [
          TextButton(
            onPressed: () => Get.back(result: false),
            child: const Text('Annuler'),
          ),
          ElevatedButton(
            onPressed: () => Get.back(result: true),
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.error,
            ),
            child: const Text('Déconnexion'),
          ),
        ],
      ),
    );

    if (confirm == true) {
      await authService.logout();
      Get.offAllNamed(AppRoutes.login);
    }
  }
}