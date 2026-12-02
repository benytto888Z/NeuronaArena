// lib/core/utils/helpers.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:intl/intl.dart';
import '../../app/theme/app_colors.dart';

class Helpers {
  Helpers._();

  // ==========================================
  // SNACKBAR
  // ==========================================
  static void showSuccess(String message) {
    if (Get.isSnackbarOpen) Get.closeCurrentSnackbar();
    Get.snackbar(
      'Succès',
      message,
      snackPosition:    SnackPosition.TOP,
      backgroundColor:  AppColors.success.withOpacity(0.9),
      colorText:        Colors.white,
      icon:             const Icon(Icons.check_circle, color: Colors.white),
      duration:         const Duration(seconds: 3),
      margin:           const EdgeInsets.all(16),
      borderRadius:     12,
    );
  }

  static void showError(String message) {
    if (Get.isSnackbarOpen) Get.closeCurrentSnackbar();
    Get.snackbar(
      'Erreur',
      message,
      snackPosition:    SnackPosition.TOP,
      backgroundColor:  AppColors.error.withOpacity(0.9),
      colorText:        Colors.white,
      icon:             const Icon(Icons.error, color: Colors.white),
      duration:         const Duration(seconds: 4),
      margin:           const EdgeInsets.all(16),
      borderRadius:     12,
    );
  }

  static void showWarning(String message) {
    if (Get.isSnackbarOpen) Get.closeCurrentSnackbar();
    Get.snackbar(
      'Attention',
      message,
      snackPosition:    SnackPosition.TOP,
      backgroundColor:  AppColors.warning.withOpacity(0.9),
      colorText:        Colors.white,
      icon:             const Icon(Icons.warning, color: Colors.white),
      duration:         const Duration(seconds: 3),
      margin:           const EdgeInsets.all(16),
      borderRadius:     12,
    );
  }

  static void showInfo(String message) {
    if (Get.isSnackbarOpen) Get.closeCurrentSnackbar();
    Get.snackbar(
      'Info',
      message,
      snackPosition:    SnackPosition.TOP,
      backgroundColor:  AppColors.info.withOpacity(0.9),
      colorText:        Colors.white,
      icon:             const Icon(Icons.info, color: Colors.white),
      duration:         const Duration(seconds: 3),
      margin:           const EdgeInsets.all(16),
      borderRadius:     12,
    );
  }

  // ==========================================
  // DIALOGUE DE CONFIRMATION
  // ==========================================
  static Future<bool> showConfirmDialog({
    required String title,
    required String message,
    String confirmText = 'Confirmer',
    String cancelText  = 'Annuler',
    Color? confirmColor,
  }) async {
    final result = await Get.dialog<bool>(
      AlertDialog(
        title: Text(title),
        content: Text(message),
        actions: [
          TextButton(
            onPressed: () => Get.back(result: false),
            child: Text(cancelText),
          ),
          ElevatedButton(
            onPressed: () => Get.back(result: true),
            style: ElevatedButton.styleFrom(
              backgroundColor: confirmColor ?? AppColors.primary,
            ),
            child: Text(confirmText),
          ),
        ],
      ),
    );
    return result ?? false;
  }

  // ==========================================
  // FORMATAGE DATES
  // ==========================================
  static String formatDate(String? isoDate) {
    if (isoDate == null || isoDate.isEmpty) return '';
    try {
      final date = DateTime.parse(isoDate);
      return DateFormat('dd/MM/yyyy', 'fr').format(date);
    } catch (_) {
      return isoDate;
    }
  }

  static String formatDateTime(String? isoDate) {
    if (isoDate == null || isoDate.isEmpty) return '';
    try {
      final date = DateTime.parse(isoDate);
      return DateFormat('dd/MM/yyyy HH:mm', 'fr').format(date);
    } catch (_) {
      return isoDate;
    }
  }

  static String timeAgo(String? isoDate) {
    if (isoDate == null || isoDate.isEmpty) return '';
    try {
      final date = DateTime.parse(isoDate);
      final diff = DateTime.now().difference(date);

      if (diff.inDays > 365)   return 'Il y a ${diff.inDays ~/ 365} an(s)';
      if (diff.inDays > 30)    return 'Il y a ${diff.inDays ~/ 30} mois';
      if (diff.inDays > 0)     return 'Il y a ${diff.inDays} jour(s)';
      if (diff.inHours > 0)    return 'Il y a ${diff.inHours}h';
      if (diff.inMinutes > 0)  return 'Il y a ${diff.inMinutes} min';
      return 'À l\'instant';
    } catch (_) {
      return '';
    }
  }

  // ==========================================
  // COULEUR DEPUIS HEX STRING
  // ==========================================
  static Color hexToColor(String hex) {
    hex = hex.replaceAll('#', '');
    if (hex.length == 6) hex = 'FF$hex';
    return Color(int.parse(hex, radix: 16));
  }
}