import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';
import '../../../routes/app_pages.dart';
import '../../../shared/models/quiz_game_model.dart';
import '../controllers/game_controller.dart';
import '../../../shared/services/api_service.dart';
import '../../../core/utils/responsive.dart';
import '../../../core/values/color_values.dart';
import '../../../core/styles/app_styles.dart';

class QuizCodeScreen extends StatelessWidget {
  QuizCodeScreen({super.key});

  final TextEditingController codeController = TextEditingController();
  final RxBool isLoading = false.obs;
  final RxString errorMessage = RxString('');
  final RxString cachedQuizTitle = RxString('');
  final RxBool hasCachedQuiz = RxBool(false);

  @override
  Widget build(BuildContext context) {
    final gameController = Get.find<GameController>();
    final r = Responsive(context);
    final bool isNeonTheme = gameController.selectedTheme.value == 'neon';

    // Vérifier la présence d'un quiz en cache au démarrage
    _checkCachedQuiz();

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
              _buildHeader(r),
              Expanded(
                child: Center(
                  child: SingleChildScrollView(
                    padding: EdgeInsets.symmetric(horizontal: r.paddingXL, vertical: r.paddingLG),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(Icons.qr_code_scanner, size: r.iconSize(80), color: Colors.white70),
                        SizedBox(height: r.spaceMD),
                        Text('enter_quiz_code'.tr, style: TextStyle(fontSize: r.fontMD, color: Colors.white70)),
                        SizedBox(height: r.spaceLG),
                        _buildCodeField(r, isNeonTheme),
                        SizedBox(height: r.spaceMD),
                        // Affichage du quiz en cache (si présent)
                        Obx(() => _buildCachedQuizInfo(r, isNeonTheme)),
                        if (errorMessage.value.isNotEmpty)
                          Padding(
                            padding: EdgeInsets.only(top: r.paddingSM),
                            child: Text(errorMessage.value, style: TextStyle(color: Colors.redAccent, fontSize: r.fontSM)),
                          ),
                        SizedBox(height: r.spaceXL),
                        Obx(() => _buildMainButton(r, isNeonTheme, gameController)),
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

  Widget _buildHeader(Responsive r) => Padding(
    padding: EdgeInsets.symmetric(horizontal: r.paddingMD, vertical: r.paddingSM),
    child: Row(
      children: [
        IconButton(icon: Icon(Icons.arrow_back, size: r.iconMD, color: Colors.white), onPressed: () => Get.back()),
        const Spacer(),
        Text('quiz_code'.tr, style: TextStyle(fontSize: r.fontSize(22), fontWeight: FontWeight.bold, color: Colors.white)),
        const Spacer(),
        SizedBox(width: r.iconMD),
      ],
    ),
  );

  Widget _buildCodeField(Responsive r, bool isNeonTheme) => Container(
    width: r.scale(300),
    child: TextField(
      controller: codeController,
      textAlign: TextAlign.center,
      style: TextStyle(fontSize: r.fontSize(24), letterSpacing: 2, fontFamily: 'monospace', color: Colors.white),
      decoration: InputDecoration(
        hintText: 'NAXX1234ABCD',
        hintStyle: TextStyle(color: Colors.white38, fontSize: r.fontSM),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(r.radiusMD), borderSide: BorderSide.none),
        filled: true,
        fillColor: isNeonTheme ? Colors.white.withOpacity(0.1) : Colors.black.withOpacity(0.2),
        contentPadding: EdgeInsets.symmetric(horizontal: r.paddingMD, vertical: r.paddingSM),
      ),
      onChanged: (_) => errorMessage.value = '',
    ),
  );

  Widget _buildCachedQuizInfo(Responsive r, bool isNeonTheme) {
    if (!hasCachedQuiz.value) return const SizedBox.shrink();
    return Container(
      padding: EdgeInsets.all(r.paddingMD),
      decoration: BoxDecoration(
        color: isNeonTheme ? Colors.white.withOpacity(0.1) : Colors.black.withOpacity(0.2),
        borderRadius: BorderRadius.circular(r.radiusMD),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.check_circle, color: Colors.green, size: r.iconMD),
          SizedBox(width: r.spaceSM),
          Text('cached_quiz_present'.tr, style: TextStyle(color: Colors.white, fontSize: r.fontSM)),
          SizedBox(width: r.spaceMD),
          Text(cachedQuizTitle.value, style: TextStyle(color: Colors.white70, fontSize: r.fontSM)),
          SizedBox(width: r.spaceMD),
          IconButton(
            icon: Icon(Icons.delete, color: Colors.red, size: r.iconMD),
            onPressed: _deleteCachedQuiz,
            tooltip: 'delete'.tr,
          ),
        ],
      ),
    );
  }

  Widget _buildMainButton(Responsive r, bool isNeonTheme, GameController gameController) {
    final bool isCached = hasCachedQuiz.value;
    final String buttonText = isCached ? 'next'.tr : 'load'.tr;
    return SizedBox(
      width: r.scale(200),
      height: r.buttonHeight,
      child: ElevatedButton(
        onPressed: isLoading.value
            ? null
            : isCached
            ? () => _navigateToNext(gameController)
            : () => _loadAndStoreQuiz(gameController, r),
        style: ElevatedButton.styleFrom(
          backgroundColor: isNeonTheme ? const Color(0xFF00D2FF) : const Color(0xFFFF6B35),
          foregroundColor: isNeonTheme ? Colors.black87 : Colors.white,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(r.radiusXL)),
        ),
        child: isLoading.value
            ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
            : Text(buttonText, style: TextStyle(fontSize: r.fontLG, fontWeight: FontWeight.bold, letterSpacing: 2)),
      ),
    );
  }

  Future<void> _checkCachedQuiz() async {
    final prefs = await SharedPreferences.getInstance();
    final jsonString = prefs.getString('cached_quiz_json');
    if (jsonString != null && jsonString.isNotEmpty) {
      try {
        final Map<String, dynamic> quizJson = jsonDecode(jsonString);
        cachedQuizTitle.value = quizJson['title'] ?? 'Quiz';
        hasCachedQuiz.value = true;
      } catch (e) {
        // Si le JSON est corrompu, on le supprime
        await prefs.remove('cached_quiz_json');
        hasCachedQuiz.value = false;
      }
    } else {
      hasCachedQuiz.value = false;
    }
  }

  Future<void> _deleteCachedQuiz() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('cached_quiz_json');
    await prefs.remove('current_quiz_id');
    hasCachedQuiz.value = false;
    cachedQuizTitle.value = '';
    Get.snackbar('info'.tr, 'cached_quiz_deleted'.tr, snackPosition: SnackPosition.BOTTOM);
  }

  void _navigateToNext(GameController gameController) {
    // Utiliser le quiz en cache (déjà chargé dans gameController ou on le recharge)
    Get.toNamed(AppRoutes.GAME_ESP32_CONNECTION);
  }

  Future<void> _loadAndStoreQuiz(GameController gameController, Responsive r) async {
    final String code = codeController.text.trim().toUpperCase();
    if (code.isEmpty) {
      errorMessage.value = 'empty_code'.tr;
      return;
    }
    if (code.length != 12) {
      errorMessage.value = 'invalid_code_length'.trParams({'length': '12'});
      return;
    }
    final RegExp regex = RegExp(r'^NA[A-Z0-9]{10}$');
    if (!regex.hasMatch(code)) {
      errorMessage.value = 'invalid_code_format'.tr;
      return;
    }

    isLoading.value = true;
    errorMessage.value = '';

    try {
      final api = Get.find<ApiService>();
      final response = await api.getQuizForGame(code);
      if (response['success'] == true) {
        final data = response['data'];
        final quizJson = data['game'] ?? data;
        if (quizJson == null) throw Exception('Aucune donnée quiz');

        // Stockage
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('cached_quiz_json', jsonEncode(quizJson));
        await prefs.setString('current_quiz_id', code);

        // Mise à jour UI
        cachedQuizTitle.value = quizJson['title'] ?? 'Quiz';
        hasCachedQuiz.value = true;
        errorMessage.value = '';

        // Optionnel : mettre à jour GameController
        gameController.currentQuiz.value = QuizGameModel.fromJson(quizJson);
      } else {
        errorMessage.value = response['message'] ?? 'quiz_not_found'.tr;
      }
    } catch (e) {
      errorMessage.value = 'network_error'.tr;
      debugPrint('Erreur chargement quiz: $e');
    } finally {
      isLoading.value = false;
    }
  }
}