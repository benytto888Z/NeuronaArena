// lib/main.dart

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'app/app.dart';
import 'app/bindings/initial_binding.dart';
import 'core/services/storage_service.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Configuration orientation
  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.landscapeLeft,
    DeviceOrientation.landscapeRight,
  ]);

  // Initialiser SharedPreferences avant tout
  final prefs = await SharedPreferences.getInstance();
  Get.put(StorageService()..setPrefs(prefs), permanent: true);

  runApp(const NeuronaArenaBackoffice());
}