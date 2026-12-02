// lib/core/services/storage_service.dart - VERSION CORRIGÉE

import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../constants/storage_constants.dart';

class StorageService extends GetxService {
  late SharedPreferences _prefs;

  void setPrefs(SharedPreferences prefs) {
    _prefs = prefs;
  }

  // Token
  Future<void> saveToken(String token) async =>
      await _prefs.setString(StorageConstants.token, token);

  String? getToken() => _prefs.getString(StorageConstants.token);

  Future<void> removeToken() async =>
      await _prefs.remove(StorageConstants.token);

  // User JSON
  Future<void> saveUser(String userJson) async =>
      await _prefs.setString(StorageConstants.user, userJson);

  String? getUser() => _prefs.getString(StorageConstants.user);

  Future<void> removeUser() async =>
      await _prefs.remove(StorageConstants.user);

  // Dark mode
  Future<void> saveDarkMode(bool value) async =>
      await _prefs.setBool(StorageConstants.isDark, value);

  bool getDarkMode() => _prefs.getBool(StorageConstants.isDark) ?? false;

  // Clear
  Future<void> clearAll() async => await _prefs.clear();

  bool get isLoggedIn {
    final token = getToken();
    return token != null && token.isNotEmpty;
  }
}