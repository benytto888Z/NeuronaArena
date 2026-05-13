import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:wifi_iot/wifi_iot.dart';
import '../../../routes/app_pages.dart';
import '../controllers/game_controller.dart';
import '../../../core/utils/responsive.dart';

class Esp32ConnectionScreen extends StatefulWidget {
  const Esp32ConnectionScreen({super.key});

  @override
  State<Esp32ConnectionScreen> createState() => _Esp32ConnectionScreenState();
}

class _Esp32ConnectionScreenState extends State<Esp32ConnectionScreen> {
  final RxBool isConnecting = false.obs;
  final RxString statusMessage = ''.obs;
  final RxBool isWifiConnected = false.obs;

  @override
  void initState() {
    super.initState();
    _startAutoConnection();
  }

  Future<void> _startAutoConnection() async {
    isConnecting.value = true;
    statusMessage.value = 'connecting_to_wifi'.tr;

    // Vérifier la présence du JSON stocké
    final prefs = await SharedPreferences.getInstance();
    final hasQuiz = prefs.containsKey('cached_quiz_json');
    if (!hasQuiz) {
      statusMessage.value = 'no_quiz_found'.tr;
      isConnecting.value = false;
      return;
    }

    // Demander la connexion au réseau ESP32
    try {
      // Tenter de se connecter
      await WiFiForIoTPlugin.connect(
        "amz_neurona",
        password: "12345678",
        security: NetworkSecurity.WPA,
      );

      // Attendre que la connexion soit effective
      await Future.delayed(const Duration(seconds: 2));

      // Vérifier si on est bien connecté au bon réseau
      final currentSsid = await WiFiForIoTPlugin.getSSID();
      if (currentSsid == "amz_neurona") {
        isWifiConnected.value = true;
        statusMessage.value = 'wifi_connected'.tr;

        // Attendre 3 secondes puis naviguer
        await Future.delayed(const Duration(seconds: 3));
        if (mounted) {
          Get.offNamed(AppRoutes.GAME_ROUND1);
        }
      } else {
        statusMessage.value = 'connection_failed'.tr;
        isConnecting.value = false;
      }
    } catch (e) {
      print('Erreur connexion: $e');
      statusMessage.value = 'connection_failed'.tr;
      isConnecting.value = false;
    }
  }

  @override
  Widget build(BuildContext context) {
    final gameController = Get.find<GameController>();
    final r = Responsive(context);
    final bool isNeonTheme = gameController.selectedTheme.value == 'neon';

    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: BoxDecoration(
          gradient: isNeonTheme
              ? const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF0F172A), Color(0xFF1E1B4B)])
              : const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFFFF6B35), Color(0xFFF7931E)]),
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
                        Icon(Icons.wifi, size: r.iconSize(80), color: Colors.white70),
                        SizedBox(height: r.spaceMD),
                        Text('connect_to_hardware'.tr, style: TextStyle(fontSize: r.fontMD, color: Colors.white70)),
                        SizedBox(height: r.spaceLG),
                        _buildInfoRow(r, 'ssid_label'.tr, 'amz_neurona'),
                        _buildInfoRow(r, 'ip_label'.tr, '192.168.4.1'),
                        SizedBox(height: r.spaceMD),
                        Obx(() => _buildStatus(r)),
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
        Text('NEURONA ARENA', style: TextStyle(fontSize: r.fontSize(22), fontWeight: FontWeight.bold, color: Colors.white)),
        const Spacer(),
        SizedBox(width: r.iconMD),
      ],
    ),
  );

  Widget _buildInfoRow(Responsive r, String label, String value) => Padding(
    padding: EdgeInsets.symmetric(vertical: r.paddingXS),
    child: Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text('$label: ', style: TextStyle(color: Colors.white70, fontSize: r.fontSM)),
        Text(value, style: TextStyle(color: Colors.white, fontSize: r.fontSM, fontWeight: FontWeight.bold)),
      ],
    ),
  );

  Widget _buildStatus(Responsive r) {
    if (isConnecting.value) {
      return Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2)),
          SizedBox(width: r.spaceSM),
          Text(statusMessage.value, style: TextStyle(color: Colors.white70, fontSize: r.fontSM)),
        ],
      );
    } else if (isWifiConnected.value) {
      return Text(statusMessage.value, style: TextStyle(color: Colors.green, fontSize: r.fontSM));
    } else {
      return Text(statusMessage.value, style: TextStyle(color: Colors.red, fontSize: r.fontSM));
    }
  }
}