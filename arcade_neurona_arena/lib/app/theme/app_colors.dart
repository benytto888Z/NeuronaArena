// lib/app/theme/app_colors.dart

import 'package:flutter/material.dart';

class AppColors {
  AppColors._();

  // ==========================================
  // COULEURS PRIMAIRES NEURONA ARENA
  // ==========================================
  static const Color primary        = Color(0xFF6C63FF);
  static const Color primaryLight   = Color(0xFF9C94FF);
  static const Color primaryDark    = Color(0xFF4A42DD);

  static const Color secondary      = Color(0xFF00D2AA);
  static const Color secondaryLight = Color(0xFF4DFFE0);
  static const Color secondaryDark  = Color(0xFF00A082);

  static const Color accent         = Color(0xFFFF6B6B);
  static const Color accentLight    = Color(0xFFFF9E9E);
  static const Color accentDark     = Color(0xFFCC3333);

  // ==========================================
  // BACKGROUNDS
  // ==========================================
  static const Color background      = Color(0xFFF8F9FE);
  static const Color backgroundDark  = Color(0xFF1A1A2E);
  static const Color surface         = Color(0xFFFFFFFF);
  static const Color surfaceDark     = Color(0xFF16213E);
  static const Color cardBg          = Color(0xFFFFFFFF);
  static const Color cardBgDark      = Color(0xFF0F3460);

  // ==========================================
  // SIDEBAR
  // ==========================================
  static const Color sidebarBg      = Color(0xFF1A1A2E);
  static const Color sidebarActive  = Color(0xFF6C63FF);
  static const Color sidebarText    = Color(0xFFB0B3C6);
  static const Color sidebarTextActive = Color(0xFFFFFFFF);

  // ==========================================
  // TEXTES
  // ==========================================
  static const Color textPrimary    = Color(0xFF2D3142);
  static const Color textSecondary  = Color(0xFF9094A6);
  static const Color textHint       = Color(0xFFBDBDBD);
  static const Color textLight      = Color(0xFFFFFFFF);
  static const Color textDark       = Color(0xFF1A1A2E);

  // ==========================================
  // STATUS
  // ==========================================
  static const Color success        = Color(0xFF2ED573);
  static const Color successLight   = Color(0xFFE8FFF3);
  static const Color warning        = Color(0xFFFFBE21);
  static const Color warningLight   = Color(0xFFFFF8E7);
  static const Color error          = Color(0xFFFF4757);
  static const Color errorLight     = Color(0xFFFFEBED);
  static const Color info           = Color(0xFF1E90FF);
  static const Color infoLight      = Color(0xFFE8F4FF);

  // ==========================================
  // ROUNDS - Couleurs spécifiques
  // ==========================================
  static const Color round1         = Color(0xFF6C63FF); // La Sélection
  static const Color round2         = Color(0xFF00D2AA); // Face à Face
  static const Color round3         = Color(0xFFFFBE21); // Le Défi
  static const Color round4         = Color(0xFFFF6B6B); // La Finale

  // ==========================================
  // DIFFICULTÉ
  // ==========================================
  static const Color easy           = Color(0xFF2ED573);
  static const Color medium         = Color(0xFFFFBE21);
  static const Color hard           = Color(0xFFFF4757);

  // ==========================================
  // BORDERS & DIVIDERS
  // ==========================================
  static const Color border         = Color(0xFFE8E9F3);
  static const Color divider        = Color(0xFFF0F0F7);

  // ==========================================
  // GRADIENTS
  // ==========================================
  static const LinearGradient primaryGradient = LinearGradient(
    colors: [primary, primaryLight],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient sidebarGradient = LinearGradient(
    colors: [Color(0xFF1A1A2E), Color(0xFF16213E)],
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
  );

  static const LinearGradient successGradient = LinearGradient(
    colors: [Color(0xFF2ED573), Color(0xFF00C9A7)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient warningGradient = LinearGradient(
    colors: [Color(0xFFFFBE21), Color(0xFFFF9500)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient dangerGradient = LinearGradient(
    colors: [Color(0xFFFF6B6B), Color(0xFFFF4757)],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  // ==========================================
  // HELPER METHODS
  // ==========================================
  static Color getDifficultyColor(String difficulty) {
    return switch (difficulty) {
      'easy'   => easy,
      'medium' => medium,
      'hard'   => hard,
      _        => medium,
    };
  }

  static Color getRoundColor(int round) {
    return switch (round) {
      1 => round1,
      2 => round2,
      3 => round3,
      4 => round4,
      _ => primary,
    };
  }
}