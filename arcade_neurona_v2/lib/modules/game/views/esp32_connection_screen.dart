import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../../core/constants/esp32_config.dart';
import '../../../core/constants/quiz_themes.dart';
import '../../../core/utils/responsive.dart';
import '../../../routes/app_pages.dart';
import '../controllers/theme_controller.dart';
import '../controllers/websocket_controller.dart';
import 'widgets/round_theme_widgets.dart';

class Esp32ConnectionScreen extends StatefulWidget {
  const Esp32ConnectionScreen({super.key});

  @override
  State<Esp32ConnectionScreen> createState() => _Esp32ConnectionScreenState();
}

class _Esp32ConnectionScreenState extends State<Esp32ConnectionScreen> {
  final TextEditingController ipController = TextEditingController(text: Esp32Config.ip);
  final RxBool isConnecting = false.obs;
  final RxBool hasCachedQuiz = false.obs;

  @override
  void initState() {
    super.initState();
    _checkCachedQuiz();
  }

  Future<void> _checkCachedQuiz() async {
    final prefs = await SharedPreferences.getInstance();
    hasCachedQuiz.value = prefs.containsKey('cached_quiz_json');
  }

  Future<void> _connect() async {
    if (isConnecting.value) return;
    isConnecting.value = true;
    final wsController = Get.find<WebSocketController>();
     wsController.connect();

    // Petite attente pour que l'état se mette à jour
    await Future.delayed(const Duration(milliseconds: 500));
    if (wsController.isConnected.value) {
      Get.snackbar('success'.tr, 'connected_to_esp32'.tr, snackPosition: SnackPosition.BOTTOM);
    } else {
      Get.snackbar('error'.tr, 'connection_failed'.tr, snackPosition: SnackPosition.BOTTOM);
    }
    isConnecting.value = false;
  }

  @override
  Widget build(BuildContext context) {
    final themeCtrl = Get.find<ThemeController>();
    final r = Responsive(context);
    final config = themeCtrl.config;
    final wsController = Get.find<WebSocketController>();

    return Scaffold(
      backgroundColor: Colors.transparent,
      body: AnimatedBackground(
        config: config,
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: r.paddingMD, vertical: r.paddingSM),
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
                        _buildInfoRow(r, 'ssid_label'.tr, Esp32Config.wifiSSID),
                        _buildInfoRow(r, 'ip_label'.tr, ipController.text),
                        _buildInfoRow(r, 'port_label'.tr, Esp32Config.wsPort.toString()),
                        SizedBox(height: r.spaceMD),
                        Obx(() => _buildStatus(r)),
                        SizedBox(height: r.spaceMD),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Obx(() => _buildConnectButton(r, config, wsController)),
                            SizedBox(width: r.spaceMD),
                            Obx(() => _buildNextButton(r, config, wsController)),
                          ],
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

  Widget _buildHeader(Responsive r) {
    return Padding(
      padding: EdgeInsets.symmetric(horizontal: r.paddingMD, vertical: r.paddingSM),
      child: Row(
        children: [
          IconButton(
            icon: Icon(Icons.arrow_back, size: r.iconMD, color: Colors.white),
            onPressed: () => Get.back(),
          ),
          const Spacer(),
          Text(
            'NEURONA ARENA',
            style: TextStyle(fontSize: r.fontSize(22), fontWeight: FontWeight.bold, color: Colors.white),
          ),
          const Spacer(),
          SizedBox(width: r.iconMD),
        ],
      ),
    );
  }

  Widget _buildInfoRow(Responsive r, String label, String value) {
    return Padding(
      padding: EdgeInsets.symmetric(vertical: r.paddingXS),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text('$label: ', style: TextStyle(color: Colors.white70, fontSize: r.fontSM)),
          Text(value, style: TextStyle(color: Colors.white, fontSize: r.fontSM, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }

  Widget _buildStatus(Responsive r) {
    final wsController = Get.find<WebSocketController>();
    if (isConnecting.value) {
      return Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2)),
          SizedBox(width: r.spaceSM),
          Text('connecting'.tr, style: TextStyle(color: Colors.white70, fontSize: r.fontSM)),
        ],
      );
    } else if (wsController.isConnected.value) {
      return Text('connected'.tr, style: TextStyle(color: Colors.green, fontSize: r.fontSM));
    } else {
      return Text('disconnected'.tr, style: TextStyle(color: Colors.red, fontSize: r.fontSM));
    }
  }

  Widget _buildConnectButton(Responsive r, ThemeConfig config, WebSocketController wsController) {
    return ElevatedButton(
      onPressed: (isConnecting.value || wsController.isConnected.value) ? null : _connect,
      style: ElevatedButton.styleFrom(
        backgroundColor: config.accentColor,
        foregroundColor: Colors.white,
      ),
      child: Text('connect'.tr),
    );
  }

  Widget _buildNextButton(Responsive r, ThemeConfig config, WebSocketController wsController) {
    final bool canProceed = wsController.isConnected.value && hasCachedQuiz.value;
    return ElevatedButton(
      onPressed: canProceed ? () => Get.offNamed(AppRoutes.GAME_ROUND1) : null,
      style: ElevatedButton.styleFrom(
        backgroundColor: config.accentColor,
        foregroundColor: Colors.white,
      ),
      child: Text('next'.tr),
    );
  }
}