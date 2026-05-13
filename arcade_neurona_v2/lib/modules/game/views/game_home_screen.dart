import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../routes/app_pages.dart';
import '../controllers/game_controller.dart';
import '../../../core/services/storage_service.dart';
import '../../../core/utils/responsive.dart';
import 'widgets/theme_selector.dart';


class GameHomeScreen extends StatelessWidget {
  const GameHomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // S'assurer que le GameController existe
    if (!Get.isRegistered<GameController>()) {
      Get.put(GameController(), permanent: true);
    }
    final GameController controller = Get.find<GameController>();
    final Responsive r = Responsive(context);

    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: BoxDecoration(
          gradient: controller.selectedTheme.value == 'neon'
              ? const LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF0F172A), Color(0xFF1E1B4B)],
          )
              : const LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFFFF6B35), Color(0xFFF7931E)],
          ),
        ),
        child: SafeArea(
          child: Center(
            child: SingleChildScrollView(
              padding: r.pagePaddingAll,
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  // Logo / Titre
                  ShaderMask(
                    shaderCallback: (bounds) => LinearGradient(
                      colors: controller.selectedTheme.value == 'neon'
                          ? [const Color(0xFF00D2FF), const Color(0xFF7C3AED)]
                          : [const Color(0xFFFFD700), const Color(0xFFFF6B35)],
                    ).createShader(bounds),
                    child: Text(
                      'NEURONA ARENA',
                      style: TextStyle(
                        fontSize: r.fontSize(48),
                        fontWeight: FontWeight.bold,
                        letterSpacing: 4,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  SizedBox(height: r.spaceLG),

                  // Sélecteur de thème
                  ThemeSelector(controller: controller),
                  SizedBox(height: r.spaceLG),

                  // Sélecteur de langue (drapeaux)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      _buildFlagButton(r, '🇫🇷', 'fr'),
                      SizedBox(width: r.spaceSM),
                      _buildFlagButton(r, '🇬🇧', 'en'),
                      SizedBox(width: r.spaceSM),
                      _buildFlagButton(r, '🇪🇸', 'es'),
                      SizedBox(width: r.spaceSM),
                      _buildFlagButton(r, '🇩🇪', 'de'),
                    ],
                  ),
                  SizedBox(height: r.spaceLG),

                  // Cartes des modes de jeu
                  Wrap(
                    spacing: r.gridSpacing,
                    runSpacing: r.gridSpacing,
                    alignment: WrapAlignment.center,
                    children: [
                      _buildModeCard(r, '1', '1_joueur'.tr, Icons.person, controller),
                      _buildModeCard(r, '2', '2_joueurs'.tr, Icons.people, controller),
                      _buildModeCard(r, '3', '3_joueurs'.tr, Icons.groups, controller),
                      _buildModeCard(r, '4', '4_joueurs'.tr, Icons.group, controller),
                    ],
                  ),
                  SizedBox(height: r.spaceXL),

                  // Bouton Démarrer
                  Obx(() => SizedBox(
                    width: r.scale(250),
                    height: r.buttonHeight + 10,
                    child: ElevatedButton(
                      onPressed: () {
                        if (controller.gameMode.value < 1 || controller.gameMode.value > 4) {
                          Get.snackbar('error'.tr, 'select_game_mode'.tr,
                              snackPosition: SnackPosition.BOTTOM);
                          return;
                        }
                        controller.resetPlayers();
                        for (int i = 0; i < controller.gameMode.value; i++) {
                          controller.addPlayer('${'player'.tr} ${i + 1}');
                        }
                        Get.toNamed(AppRoutes.GAME_PLAYER_SETUP);
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: controller.selectedTheme.value == 'neon'
                            ? const Color(0xFF00D2FF)
                            : const Color(0xFFFF6B35),
                        foregroundColor: Colors.white,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(r.radiusXL),
                        ),
                      ),
                      child: Text(
                        'start'.tr,
                        style: TextStyle(fontSize: r.fontLG, fontWeight: FontWeight.bold, letterSpacing: 2),
                      ),
                    ),
                  )),
                  SizedBox(height: r.spaceLG),

                  // Bouton retour
                  TextButton(
                    onPressed: () => Get.back(),
                    child: Text('←'+'back_to_backoffice'.tr,
                      style: TextStyle(fontSize: r.fontSM, color: Colors.white70),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildFlagButton(Responsive r, String flag, String langCode) {
    return InkWell(
      onTap: () {
        final locale = Locale(langCode);
        Get.updateLocale(locale);
        // Sauvegarder la préférence
        final storage = Get.find<StorageService>();
        storage.language = langCode;
      },
      borderRadius: BorderRadius.circular(r.radiusSM),
      child: Container(
        padding: EdgeInsets.all(r.paddingSM),
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.2),
          borderRadius: BorderRadius.circular(r.radiusSM),
        ),
        child: Text(
          flag,
          style: TextStyle(fontSize: r.fontSize(28)),
        ),
      ),
    );
  }

  Widget _buildModeCard(Responsive r, String mode, String label, IconData icon, GameController controller) {
    return Obx(() {
      final bool isSelected = controller.gameMode.value.toString() == mode;
      return InkWell(
        onTap: () {
          controller.setGameMode(int.parse(mode));
        },
        borderRadius: BorderRadius.circular(r.radiusXL),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          width: r.scale(160),
          padding: EdgeInsets.all(r.paddingMD),
          decoration: BoxDecoration(
            color: isSelected
                ? (controller.selectedTheme.value == 'neon' ? const Color(0xFF00D2FF) : const Color(0xFFFF6B35))
                : Colors.white.withOpacity(0.1),
            borderRadius: BorderRadius.circular(r.radiusXL),
            border: Border.all(
              color: isSelected ? Colors.white : Colors.white.withOpacity(0.3),
              width: isSelected ? 2 : 1,
            ),
          ),
          child: Column(
            children: [
              Icon(icon, size: r.iconXL, color: isSelected ? Colors.white : Colors.white70),
              SizedBox(height: r.spaceSM),
              Text(
                label,
                style: TextStyle(
                  fontSize: r.fontMD,
                  fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                  color: isSelected ? Colors.white : Colors.white70,
                ),
              ),
            ],
          ),
        ),
      );
    });
  }
}