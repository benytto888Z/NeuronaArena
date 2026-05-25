import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../routes/app_pages.dart';
import '../controllers/game_controller.dart';
import '../../../core/utils/responsive.dart';


class PlayerSetupScreen extends StatelessWidget {
  const PlayerSetupScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Get.find<GameController>();
    final r = Responsive(context);
    final int playerCount = controller.gameMode.value;
    final bool isNeonTheme = controller.selectedTheme.value == 'neon';

    // S'assurer que le nombre de joueurs correspond
    if (controller.players.length != playerCount) {
      controller.resetPlayers();
      for (int i = 0; i < playerCount; i++) {
        controller.addPlayer('${'player'.tr} ${i + 1}');
      }
    }

    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: BoxDecoration(
          gradient: isNeonTheme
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
          child: Column(
            children: [
              // Barre d'en-tête personnalisée
              Padding(
                padding: EdgeInsets.symmetric(horizontal: r.paddingMD, vertical: r.paddingSM),
                child: Row(
                  children: [
                    IconButton(
                      icon: Icon(Icons.arrow_back, size: r.iconMD, color: Colors.white),
                      onPressed: () => Get.back(),
                    ),
                    const Spacer(),
                    Text(
                      'enter_names'.tr,
                      style: TextStyle(fontSize: r.fontSize(22), fontWeight: FontWeight.bold, color: Colors.white),
                    ),
                    const Spacer(),
                    SizedBox(width: r.iconMD),
                  ],
                ),
              ),
              Expanded(
                child: Center(
                  child: SingleChildScrollView(
                    padding: EdgeInsets.symmetric(
                      horizontal: MediaQuery.of(context).size.width * 0.1, // 10% marge latérale
                      vertical: r.paddingLG,
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.center,
                      children: [
                        Text(
                          'enter_names_instruction'.trParams({
                            'count': playerCount.toString(),
                            's': playerCount > 1 ? 's' : ''
                          }),
                          style: TextStyle(fontSize: r.fontSize(21), color: Colors.white70),
                        ),
                        SizedBox(height: r.spaceXL),
                        _buildPlayerGrid(controller, playerCount, r, isNeonTheme),
                        SizedBox(height: r.spaceXL * 1.5),
                        // Bouton Suivant
                        SizedBox(
                          width: r.scale(200),
                          height: r.buttonHeight,
                          child: ElevatedButton(
                            onPressed: () {
                              for (var p in controller.players) {
                                if (p.name.trim().isEmpty) {
                                  Get.snackbar('error'.tr, 'fill_all_names'.tr,
                                      snackPosition: SnackPosition.BOTTOM);
                                  return;
                                }
                              }
                              Get.toNamed(AppRoutes.GAME_QUIZ_CODE);
                            },
                            style: ElevatedButton.styleFrom(
                              backgroundColor: isNeonTheme ? const Color(0xFF00D2FF) : const Color(0xFFFF6B35),
                              foregroundColor: Colors.white,
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(r.radiusXL),
                              ),
                            ),
                            child: Text(
                              'next'.tr,
                              style: TextStyle(fontSize: r.fontSize(24), fontWeight: FontWeight.bold, letterSpacing: 2),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildPlayerGrid(GameController controller, int playerCount, Responsive r, bool isNeonTheme) {
    final double fieldWidth = MediaQuery.of(Get.context!).size.width * 0.35;
    final double horizontalSpacing = r.spaceMD * 1.5;
    final double verticalSpacing = r.spaceLG * 1.5;

    switch (playerCount) {
      case 1:
        return Center(
          child: SizedBox(
            width: fieldWidth * 1.5,
            child: _buildPlayerTextField(controller, 0, r, isNeonTheme),
          ),
        );
      case 2:
        return Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 0, r, isNeonTheme)),
            SizedBox(width: horizontalSpacing),
            SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 1, r, isNeonTheme)),
          ],
        );
      case 3:
        return Column(
          children: [
            Center(
              child: SizedBox(
                width: fieldWidth,
                child: _buildPlayerTextField(controller, 0, r, isNeonTheme),
              ),
            ),
            SizedBox(height: verticalSpacing),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 1, r, isNeonTheme)),
                SizedBox(width: horizontalSpacing),
                SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 2, r, isNeonTheme)),
              ],
            ),
          ],
        );
      case 4:
        return Column(
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 0, r, isNeonTheme)),
                SizedBox(width: horizontalSpacing),
                SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 1, r, isNeonTheme)),
              ],
            ),
            SizedBox(height: verticalSpacing),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 2, r, isNeonTheme)),
                SizedBox(width: horizontalSpacing),
                SizedBox(width: fieldWidth, child: _buildPlayerTextField(controller, 3, r, isNeonTheme)),
              ],
            ),
          ],
        );
      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildPlayerTextField(GameController controller, int index, Responsive r, bool isNeonTheme) {
    final player = controller.players[index];
    return TextFormField(
      initialValue: player.name,
      onChanged: (value) => player.name = value.trim().isEmpty ? '${'player'.tr} ${index + 1}' : value,
      style: TextStyle(fontSize: r.fontSize(20), color: Colors.white),
      decoration: InputDecoration(
        labelText: '${'player'.tr} ${index + 1}',
        labelStyle: TextStyle(fontSize: r.fontSize(19), color: Colors.white70),
        prefixIcon: Icon(Icons.person, size: r.iconMD, color: Colors.white70),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(r.radiusMD),
          borderSide: BorderSide(color: Colors.white.withOpacity(0.3), width: 1.5),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(r.radiusMD),
          borderSide: BorderSide(color: Colors.white.withOpacity(0.8), width: 2),
        ),
        filled: true,
        fillColor: isNeonTheme ? Colors.white.withOpacity(0.1) : Colors.black.withOpacity(0.2),
        contentPadding: EdgeInsets.symmetric(horizontal: r.paddingMD, vertical: r.paddingSM),
      ),
    );
  }
}