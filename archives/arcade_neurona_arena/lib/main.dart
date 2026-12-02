// lib/main.dart

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'app/app.dart';
import 'core/services/storage_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // ==========================================
  // MODE IMMERSIF (pas de barre status/nav)
  // Pour mobile et tablette
  // ==========================================
  SystemChrome.setEnabledSystemUIMode(
    SystemUiMode.immersiveSticky,
  );

  // Orientation libre pour le Backoffice
  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
    DeviceOrientation.landscapeLeft,
    DeviceOrientation.landscapeRight,
  ]);

  // Initialiser SharedPreferences
  final prefs = await SharedPreferences.getInstance();
  final storageService = StorageService();
  storageService.setPrefs(prefs);
  Get.put(storageService, permanent: true);

  runApp(const NeuronaArenaApp());
}