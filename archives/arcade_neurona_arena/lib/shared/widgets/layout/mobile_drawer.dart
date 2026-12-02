// lib/shared/widgets/layout/mobile_drawer.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/services/auth_service.dart';

class MobileDrawer extends StatelessWidget {
  final String currentRoute;

  const MobileDrawer({
    super.key,
    required this.currentRoute,
  });

  @override
  Widget build(BuildContext context) {
    final authService = Get.find<AuthService>();

    return Drawer(
      backgroundColor: AppColors.sidebarBg,
      child: SafeArea(
        child: Column(
          children: [
            // Header
            _buildHeader(authService),
            const Divider(color: Colors.white12),

            // Menu items
            Expanded(
              child: ListView(
                padding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 8,
                ),
                children: [
                  _buildItem(Icons.dashboard_rounded, 'Dashboard',
                      AppRoutes.dashboard),
                  _buildItem(Icons.quiz_rounded, 'Mes Quiz',
                      AppRoutes.quizList),
                  _buildItem(Icons.auto_awesome, 'Générer avec IA',
                      AppRoutes.generateQuiz),
                  const SizedBox(height: 12),
                  _buildSectionLabel('COMMUNAUTÉ'),
                  _buildItem(Icons.public_rounded, 'Bibliothèque',
                      AppRoutes.library),
                  _buildItem(Icons.share_rounded, 'Mes Partages',
                      AppRoutes.myShares),
                  const SizedBox(height: 12),
                  _buildSectionLabel('JEU'),
                  _buildItem(Icons.sports_esports_rounded, 'Neurona Arena',
                      AppRoutes.gameHome, highlight: true),

                  // Admin
                  Obx(() {
                    if (!authService.isSuperAdmin.value) {
                      return const SizedBox.shrink();
                    }
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const SizedBox(height: 12),
                        _buildSectionLabel('ADMIN'),
                        _buildItem(Icons.admin_panel_settings_rounded,
                            'Admin', AppRoutes.adminDashboard),
                        _buildItem(Icons.people_rounded,
                            'Utilisateurs', AppRoutes.adminUsers),
                      ],
                    );
                  }),
                ],
              ),
            ),

            // Logout
            const Divider(color: Colors.white12),
            Padding(
              padding: const EdgeInsets.all(12),
              child: ListTile(
                leading: const Icon(
                  Icons.logout_rounded,
                  color: AppColors.error,
                  size: 22,
                ),
                title: const Text(
                  'Déconnexion',
                  style: TextStyle(
                    color: AppColors.error,
                    fontWeight: FontWeight.w600,
                    fontSize: 14,
                  ),
                ),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(10),
                ),
                onTap: () async {
                  Navigator.pop(context);
                  await authService.logout();
                  Get.offAllNamed(AppRoutes.login);
                },
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader(AuthService authService) {
    return Obx(() => Padding(
      padding: const EdgeInsets.all(20),
      child: Row(
        children: [
          CircleAvatar(
            radius: 24,
            backgroundColor: AppColors.primary,
            child: Text(
              authService.userName.isNotEmpty
                  ? authService.userName[0].toUpperCase()
                  : '?',
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w700,
                fontSize: 20,
              ),
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  authService.userName,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 2),
                Text(
                  authService.userEmail,
                  style: TextStyle(
                    color: AppColors.sidebarText,
                    fontSize: 12,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
        ],
      ),
    ));
  }

  Widget _buildSectionLabel(String label) {
    return Padding(
      padding: const EdgeInsets.only(left: 16, top: 8, bottom: 4),
      child: Text(
        label,
        style: TextStyle(
          fontSize: 10,
          fontWeight: FontWeight.w700,
          color: AppColors.sidebarText,
          letterSpacing: 1.5,
        ),
      ),
    );
  }

  Widget _buildItem(
      IconData icon,
      String label,
      String route, {
        bool highlight = false,
      }) {
    final isActive = currentRoute == route;

    return Padding(
      padding: const EdgeInsets.only(bottom: 2),
      child: ListTile(
        leading: Icon(
          icon,
          size: 22,
          color: isActive
              ? AppColors.primary
              : highlight
              ? AppColors.secondary
              : AppColors.sidebarText,
        ),
        title: Text(
          label,
          style: TextStyle(
            color: isActive
                ? Colors.white
                : highlight
                ? AppColors.secondary
                : AppColors.sidebarText,
            fontSize: 14,
            fontWeight: isActive ? FontWeight.w600 : FontWeight.w500,
          ),
        ),
        selected:  isActive,
        selectedTileColor: AppColors.primary.withOpacity(0.15),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(10),
        ),
        dense:   true,
        onTap: () {
          Navigator.pop(Get.context!); // Fermer drawer
          if (!isActive) Get.toNamed(route);
        },
      ),
    );
  }
}