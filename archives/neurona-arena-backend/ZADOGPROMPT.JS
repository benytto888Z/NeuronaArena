






Direct


Max


Max


ÉTAPE 11/20 - Setup Flutter Backoffice (Mobile + Web)
11.1 - Créer le projet Flutter
Bash

# Créer le projet
flutter create neurona_arena_backoffice
cd neurona_arena_backoffice

# Vérifier Flutter
flutter doctor
flutter --version
11.2 - pubspec.yaml complet
YAML

name: neurona_arena_backoffice
description: "Neurona Arena - Backoffice de création de Quiz"
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

  # ==========================================
  # STATE MANAGEMENT
  # ==========================================
  get: ^4.6.6

  # ==========================================
  # HTTP & API
  # ==========================================
  dio: ^5.4.0
  pretty_dio_logger: ^1.3.1

  # ==========================================
  # STOCKAGE LOCAL
  # ==========================================
  shared_preferences: ^2.2.2
  flutter_secure_storage: ^9.0.0

  # ==========================================
  # UI COMPONENTS
  # ==========================================
  google_fonts: ^6.1.0
  flutter_svg: ^2.0.9
  cached_network_image: ^3.3.1
  shimmer: ^3.0.0
  lottie: ^3.0.0
  fl_chart: ^0.66.2
  dropdown_search: ^5.0.6
  flutter_staggered_animations: ^1.1.1
  badges: ^3.1.2
  animated_text_kit: ^4.2.2

  # ==========================================
  # FORMULAIRES
  # ==========================================
  image_picker: ^1.0.7
  file_picker: ^6.1.1
  flutter_dropzone: ^4.0.1

  # ==========================================
  # UTILITAIRES
  # ==========================================
  intl: ^0.19.0
  timeago: ^3.6.0
  uuid: ^4.3.3
  url_launcher: ^6.2.5
  qr_flutter: ^4.1.0
  share_plus: ^7.2.2
  flutter_animate: ^4.5.0
  responsive_framework: ^1.4.0
  go_router: ^13.2.0

  # ==========================================
  # AUDIO (preview questions audio)
  # ==========================================
  audioplayers: ^6.0.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0
  build_runner: ^2.4.8

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/animations/
    - assets/icons/
  fonts:
    - family: Poppins
      fonts:
        - asset: assets/fonts/Poppins-Regular.ttf
        - asset: assets/fonts/Poppins-Medium.ttf
          weight: 500
        - asset: assets/fonts/Poppins-SemiBold.ttf
          weight: 600
        - asset: assets/fonts/Poppins-Bold.ttf
          weight: 700
Bash

flutter pub get
11.3 - Structure des dossiers
text

lib/
├── main.dart
├── app/
│   ├── app.dart
│   ├── routes/
│   │   ├── app_pages.dart
│   │   └── app_routes.dart
│   ├── theme/
│   │   ├── app_theme.dart
│   │   ├── app_colors.dart
│   │   ├── app_text_styles.dart
│   │   └── app_dimensions.dart
│   └── bindings/
│       └── initial_binding.dart
├── core/
│   ├── constants/
│   │   ├── api_constants.dart
│   │   ├── app_constants.dart
│   │   └── storage_constants.dart
│   ├── services/
│   │   ├── api_service.dart
│   │   ├── auth_service.dart
│   │   ├── storage_service.dart
│   │   └── connectivity_service.dart
│   ├── interceptors/
│   │   ├── auth_interceptor.dart
│   │   └── error_interceptor.dart
│   ├── models/
│   │   ├── user_model.dart
│   │   ├── quiz_model.dart
│   │   ├── question_model.dart
│   │   ├── answer_model.dart
│   │   ├── category_model.dart
│   │   └── api_response_model.dart
│   └── utils/
│       ├── validators.dart
│       ├── helpers.dart
│       └── responsive_helper.dart
├── features/
│   ├── auth/
│   │   ├── bindings/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── views/
│   ├── dashboard/
│   │   ├── bindings/
│   │   ├── controllers/
│   │   └── views/
│   ├── quiz/
│   │   ├── bindings/
│   │   ├── controllers/
│   │   └── views/
│   ├── question/
│   │   ├── bindings/
│   │   ├── controllers/
│   │   └── views/
│   ├── category/
│   │   ├── controllers/
│   │   └── views/
│   ├── deepseek/
│   │   ├── controllers/
│   │   └── views/
│   ├── share/
│   │   ├── controllers/
│   │   └── views/
│   ├── library/
│   │   ├── controllers/
│   │   └── views/
│   └── admin/
│       ├── controllers/
│       └── views/
└── shared/
    ├── widgets/
    │   ├── common/
    │   │   ├── na_button.dart
    │   │   ├── na_text_field.dart
    │   │   ├── na_card.dart
    │   │   ├── na_loading.dart
    │   │   ├── na_empty_state.dart
    │   │   ├── na_error_widget.dart
    │   │   ├── na_snackbar.dart
    │   │   └── na_dialog.dart
    │   ├── layout/
    │   │   ├── main_layout.dart
    │   │   ├── sidebar_widget.dart
    │   │   ├── top_bar_widget.dart
    │   │   └── mobile_drawer.dart
    │   └── responsive/
    │       ├── responsive_builder.dart
    │       └── responsive_layout.dart
    └── mixins/
        └── validation_mixin.dart
Bash

# Créer tous les dossiers
mkdir -p assets/images assets/animations assets/icons assets/fonts
11.4 - AppColors
dart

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
11.5 - AppTextStyles
dart

// lib/app/theme/app_text_styles.dart

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_colors.dart';

class AppTextStyles {
  AppTextStyles._();

  // ==========================================
  // HEADINGS
  // ==========================================
  static TextStyle h1 = GoogleFonts.poppins(
    fontSize: 32,
    fontWeight: FontWeight.w700,
    color: AppColors.textPrimary,
    height: 1.2,
  );

  static TextStyle h2 = GoogleFonts.poppins(
    fontSize: 24,
    fontWeight: FontWeight.w700,
    color: AppColors.textPrimary,
    height: 1.3,
  );

  static TextStyle h3 = GoogleFonts.poppins(
    fontSize: 20,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
    height: 1.3,
  );

  static TextStyle h4 = GoogleFonts.poppins(
    fontSize: 18,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
    height: 1.4,
  );

  static TextStyle h5 = GoogleFonts.poppins(
    fontSize: 16,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
    height: 1.4,
  );

  // ==========================================
  // BODY
  // ==========================================
  static TextStyle bodyLarge = GoogleFonts.poppins(
    fontSize: 16,
    fontWeight: FontWeight.w400,
    color: AppColors.textPrimary,
    height: 1.5,
  );

  static TextStyle bodyMedium = GoogleFonts.poppins(
    fontSize: 14,
    fontWeight: FontWeight.w400,
    color: AppColors.textPrimary,
    height: 1.5,
  );

  static TextStyle bodySmall = GoogleFonts.poppins(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: AppColors.textSecondary,
    height: 1.5,
  );

  // ==========================================
  // LABELS & CAPTIONS
  // ==========================================
  static TextStyle label = GoogleFonts.poppins(
    fontSize: 13,
    fontWeight: FontWeight.w500,
    color: AppColors.textPrimary,
    height: 1.4,
  );

  static TextStyle labelSmall = GoogleFonts.poppins(
    fontSize: 11,
    fontWeight: FontWeight.w500,
    color: AppColors.textSecondary,
    letterSpacing: 0.5,
    height: 1.4,
  );

  static TextStyle caption = GoogleFonts.poppins(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: AppColors.textSecondary,
    height: 1.4,
  );

  // ==========================================
  // BOUTONS
  // ==========================================
  static TextStyle button = GoogleFonts.poppins(
    fontSize: 14,
    fontWeight: FontWeight.w600,
    letterSpacing: 0.5,
    height: 1.2,
  );

  static TextStyle buttonSmall = GoogleFonts.poppins(
    fontSize: 12,
    fontWeight: FontWeight.w600,
    letterSpacing: 0.3,
    height: 1.2,
  );

  // ==========================================
  // SIDEBAR
  // ==========================================
  static TextStyle sidebarItem = GoogleFonts.poppins(
    fontSize: 14,
    fontWeight: FontWeight.w500,
    color: AppColors.sidebarText,
    height: 1.3,
  );

  static TextStyle sidebarItemActive = GoogleFonts.poppins(
    fontSize: 14,
    fontWeight: FontWeight.w600,
    color: AppColors.sidebarTextActive,
    height: 1.3,
  );

  static TextStyle sidebarSection = GoogleFonts.poppins(
    fontSize: 10,
    fontWeight: FontWeight.w700,
    color: AppColors.sidebarText,
    letterSpacing: 1.5,
    height: 1.3,
  );

  // ==========================================
  // QUIZ ID
  // ==========================================
  static TextStyle quizId = GoogleFonts.robotoMono(
    fontSize: 18,
    fontWeight: FontWeight.w700,
    color: AppColors.primary,
    letterSpacing: 3,
  );

  static TextStyle quizIdSmall = GoogleFonts.robotoMono(
    fontSize: 13,
    fontWeight: FontWeight.w600,
    color: AppColors.primary,
    letterSpacing: 2,
  );
}
11.6 - AppDimensions
dart

// lib/app/theme/app_dimensions.dart

class AppDimensions {
  AppDimensions._();

  // ==========================================
  // BREAKPOINTS RESPONSIVE
  // ==========================================
  static const double mobileBreakpoint  = 600;
  static const double tabletBreakpoint  = 900;
  static const double desktopBreakpoint = 1200;

  // ==========================================
  // SIDEBAR
  // ==========================================
  static const double sidebarWidth        = 260;
  static const double sidebarCollapsed    = 72;

  // ==========================================
  // TOPBAR
  // ==========================================
  static const double topBarHeight        = 64;

  // ==========================================
  // SPACING
  // ==========================================
  static const double spaceXS  = 4;
  static const double spaceSM  = 8;
  static const double spaceMD  = 16;
  static const double spaceLG  = 24;
  static const double spaceXL  = 32;
  static const double spaceXXL = 48;

  // ==========================================
  // PADDING
  // ==========================================
  static const double paddingXS  = 4;
  static const double paddingSM  = 8;
  static const double paddingMD  = 16;
  static const double paddingLG  = 24;
  static const double paddingXL  = 32;

  // ==========================================
  // PAGE PADDING
  // ==========================================
  static const double pagePaddingMobile  = 16;
  static const double pagePaddingTablet  = 24;
  static const double pagePaddingDesktop = 32;

  // ==========================================
  // CARD
  // ==========================================
  static const double cardRadius    = 16;
  static const double cardRadiusSM  = 12;
  static const double cardRadiusLG  = 20;
  static const double cardElevation = 0;
  static const double cardPadding   = 20;

  // ==========================================
  // BUTTON
  // ==========================================
  static const double buttonHeight     = 48;
  static const double buttonHeightSM   = 36;
  static const double buttonHeightLG   = 56;
  static const double buttonRadius     = 12;
  static const double buttonRadiusSM   = 8;

  // ==========================================
  // INPUT
  // ==========================================
  static const double inputHeight      = 52;
  static const double inputRadius      = 12;
  static const double inputBorderWidth = 1.5;

  // ==========================================
  // ICON
  // ==========================================
  static const double iconXS  = 16;
  static const double iconSM  = 20;
  static const double iconMD  = 24;
  static const double iconLG  = 32;
  static const double iconXL  = 48;

  // ==========================================
  // MAX WIDTHS CONTENT
  // ==========================================
  static const double maxContentWidth = 1400;
  static const double maxFormWidth    = 800;
}
11.7 - AppTheme
dart

// lib/app/theme/app_theme.dart

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_colors.dart';
import 'app_dimensions.dart';

class AppTheme {
  AppTheme._();

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,

      // ==========================================
      // COLOR SCHEME
      // ==========================================
      colorScheme: const ColorScheme.light(
        primary:          AppColors.primary,
        secondary:        AppColors.secondary,
        error:            AppColors.error,
        surface:          AppColors.surface,
        onPrimary:        Colors.white,
        onSecondary:      Colors.white,
        onSurface:        AppColors.textPrimary,
      ),

      // ==========================================
      // SCAFFOLD
      // ==========================================
      scaffoldBackgroundColor: AppColors.background,

      // ==========================================
      // TYPOGRAPHY
      // ==========================================
      textTheme: GoogleFonts.poppinsTextTheme().copyWith(
        displayLarge: GoogleFonts.poppins(
          fontSize: 32,
          fontWeight: FontWeight.w700,
          color: AppColors.textPrimary,
        ),
        headlineLarge: GoogleFonts.poppins(
          fontSize: 24,
          fontWeight: FontWeight.w700,
          color: AppColors.textPrimary,
        ),
        headlineMedium: GoogleFonts.poppins(
          fontSize: 20,
          fontWeight: FontWeight.w600,
          color: AppColors.textPrimary,
        ),
        titleLarge: GoogleFonts.poppins(
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: AppColors.textPrimary,
        ),
        bodyLarge: GoogleFonts.poppins(
          fontSize: 16,
          fontWeight: FontWeight.w400,
          color: AppColors.textPrimary,
        ),
        bodyMedium: GoogleFonts.poppins(
          fontSize: 14,
          fontWeight: FontWeight.w400,
          color: AppColors.textPrimary,
        ),
        labelLarge: GoogleFonts.poppins(
          fontSize: 14,
          fontWeight: FontWeight.w600,
        ),
      ),

      // ==========================================
      // APP BAR
      // ==========================================
      appBarTheme: AppBarTheme(
        backgroundColor:  AppColors.surface,
        elevation:        0,
        scrolledUnderElevation: 0,
        centerTitle:      false,
        titleTextStyle:   GoogleFonts.poppins(
          fontSize: 20,
          fontWeight: FontWeight.w700,
          color: AppColors.textPrimary,
        ),
        iconTheme: const IconThemeData(
          color: AppColors.textPrimary,
        ),
      ),

      // ==========================================
      // ELEVATED BUTTON
      // ==========================================
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor:   AppColors.primary,
          foregroundColor:   Colors.white,
          elevation:         0,
          shadowColor:       Colors.transparent,
          minimumSize:       const Size(double.infinity, AppDimensions.buttonHeight),
          shape:             RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(AppDimensions.buttonRadius),
          ),
          textStyle: GoogleFonts.poppins(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            letterSpacing: 0.5,
          ),
        ),
      ),

      // ==========================================
      // OUTLINED BUTTON
      // ==========================================
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.primary,
          side: const BorderSide(color: AppColors.primary, width: 1.5),
          minimumSize: const Size(double.infinity, AppDimensions.buttonHeight),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(AppDimensions.buttonRadius),
          ),
          textStyle: GoogleFonts.poppins(
            fontSize: 14,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),

      // ==========================================
      // TEXT BUTTON
      // ==========================================
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: AppColors.primary,
          textStyle: GoogleFonts.poppins(
            fontSize: 14,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),

      // ==========================================
      // INPUT DECORATION
      // ==========================================
      inputDecorationTheme: InputDecorationTheme(
        filled:          true,
        fillColor:       AppColors.background,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 14,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppDimensions.inputRadius),
          borderSide: const BorderSide(
            color: AppColors.border,
            width: AppDimensions.inputBorderWidth,
          ),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppDimensions.inputRadius),
          borderSide: const BorderSide(
            color: AppColors.border,
            width: AppDimensions.inputBorderWidth,
          ),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppDimensions.inputRadius),
          borderSide: const BorderSide(
            color: AppColors.primary,
            width: AppDimensions.inputBorderWidth,
          ),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppDimensions.inputRadius),
          borderSide: const BorderSide(
            color: AppColors.error,
            width: AppDimensions.inputBorderWidth,
          ),
        ),
        hintStyle: GoogleFonts.poppins(
          fontSize: 14,
          color: AppColors.textHint,
        ),
        labelStyle: GoogleFonts.poppins(
          fontSize: 14,
          color: AppColors.textSecondary,
        ),
        errorStyle: GoogleFonts.poppins(
          fontSize: 12,
          color: AppColors.error,
        ),
      ),

      // ==========================================
      // CARD
      // ==========================================
      cardTheme: CardThemeData(
        elevation:   0,
        color:       AppColors.cardBg,
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppDimensions.cardRadius),
          side: const BorderSide(color: AppColors.border, width: 1),
        ),
        margin: EdgeInsets.zero,
      ),

      // ==========================================
      // CHIP
      // ==========================================
      chipTheme: ChipThemeData(
        backgroundColor:  AppColors.background,
        selectedColor:    AppColors.primary.withOpacity(0.1),
        labelStyle:       GoogleFonts.poppins(fontSize: 12),
        padding:          const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: const BorderSide(color: AppColors.border),
        ),
      ),

      // ==========================================
      // SNACKBAR
      // ==========================================
      snackBarTheme: SnackBarThemeData(
        behavior:         SnackBarBehavior.floating,
        backgroundColor:  AppColors.textPrimary,
        contentTextStyle: GoogleFonts.poppins(
          fontSize: 14,
          color: Colors.white,
        ),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),

      // ==========================================
      // DIVIDER
      // ==========================================
      dividerTheme: const DividerThemeData(
        color:     AppColors.divider,
        thickness: 1,
        space:     1,
      ),

      // ==========================================
      // DIALOG
      // ==========================================
      dialogTheme: DialogThemeData(
        backgroundColor: AppColors.surface,
        elevation:       0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
        ),
        titleTextStyle: GoogleFonts.poppins(
          fontSize: 18,
          fontWeight: FontWeight.w700,
          color: AppColors.textPrimary,
        ),
      ),

      // ==========================================
      // BOTTOM SHEET
      // ==========================================
      bottomSheetTheme: const BottomSheetThemeData(
        backgroundColor: AppColors.surface,
        elevation:       0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
        ),
      ),
    );
  }
}
11.8 - AppConstants
dart

// lib/core/constants/api_constants.dart

class ApiConstants {
  ApiConstants._();

  // ==========================================
  // BASE URL - Changer selon l'environnement
  // ==========================================
  static const String baseUrl = 'http://127.0.0.1:8000/api/v1';
  // static const String baseUrl = 'https://votre-domaine.com/api/v1';

  static const int connectTimeout = 30000;  // 30s
  static const int receiveTimeout = 180000; // 180s (DeepSeek long)

  // ==========================================
  // ENDPOINTS AUTH
  // ==========================================
  static const String login    = '/login';
  static const String register = '/register';
  static const String logout   = '/logout';
  static const String user     = '/user';
  static const String profile  = '/user/profile';

  // ==========================================
  // ENDPOINTS DASHBOARD
  // ==========================================
  static const String dashboard        = '/dashboard';
  static const String dashboardQuizzes = '/dashboard/quizzes';

  // ==========================================
  // ENDPOINTS QUIZ
  // ==========================================
  static const String quizzes = '/quizzes';
  static String quizDetail(String id)  => '/quizzes/$id';
  static String quizExport(String id)  => '/quizzes/$id/export';
  static String quizPublish(String id) => '/quizzes/$id/publish';
  static String quizDuplicate(String id) => '/quizzes/$id/duplicate';
  static String quizShare(String id)   => '/quizzes/$id/share';
  static String quizMedia(String id)   => '/quizzes/$id/media';
  static String regenerateRound(String id) => '/quizzes/$id/regenerate-round';

  // ==========================================
  // ENDPOINTS QUESTIONS
  // ==========================================
  static String questions(String quizId)  => '/quizzes/$quizId/questions';
  static String questionDetail(String quizId, int qId)
      => '/quizzes/$quizId/questions/$qId';
  static String reorderQuestions(String quizId) 
      => '/quizzes/$quizId/questions/reorder';
  static String moveQuestion(String quizId, int qId)
      => '/quizzes/$quizId/questions/$qId/move';

  // ==========================================
  // ENDPOINTS RÉPONSES
  // ==========================================
  static String answers(int questionId)  => '/questions/$questionId/answers';
  static String answerDetail(int id)     => '/answers/$id';
  static String setCorrect(int id)       => '/answers/$id/set-correct';

  // ==========================================
  // ENDPOINTS CATÉGORIES
  // ==========================================
  static const String categories = '/categories';
  static String subcategories(int id) => '/categories/$id/subcategories';

  // ==========================================
  // ENDPOINTS DEEPSEEK
  // ==========================================
  static const String generateQuiz    = '/generate-quiz';
  static const String deepseekTest    = '/deepseek/test';
  static const String previewPrompt   = '/deepseek/preview-prompt';

  // ==========================================
  // ENDPOINTS MÉDIAS
  // ==========================================
  static const String uploadImage  = '/upload/image';
  static const String uploadAudio  = '/upload/audio';
  static const String uploadReplace= '/upload/replace';
  static const String deleteUpload = '/upload';

  // ==========================================
  // ENDPOINTS PARTAGE
  // ==========================================
  static const String myShares     = '/my-shares';
  static const String sharedWithMe = '/shared-with-me';
  static String shareAccess(String code) => '/shared/$code';
  static String shareDelete(String code) => '/shares/$code';

  // ==========================================
  // ENDPOINTS LIBRARY
  // ==========================================
  static const String library           = '/library';
  static const String libraryCategories = '/library/categories';
  static const String libraryPopular    = '/library/popular';
  static const String libraryRecent     = '/library/recent';

  // ==========================================
  // ENDPOINT NEURONA ARENA (game)
  // ==========================================
  static String gameByCode(String code)       => '/game/$code';
  static String gameCheck(String code)        => '/game/$code/check';

  // ==========================================
  // ENDPOINTS ADMIN
  // ==========================================
  static const String adminDashboard = '/admin/dashboard';
  static const String adminUsers     = '/admin/users';
  static const String adminQuizzes   = '/admin/quizzes';
  static String adminUserDetail(int id)  => '/admin/users/$id';
  static String adminUserToggle(int id)  => '/admin/users/$id/toggle';
  static String adminQuizDetail(String id) => '/admin/quizzes/$id';
}
dart

// lib/core/constants/storage_constants.dart

class StorageConstants {
  StorageConstants._();

  static const String token     = 'auth_token';
  static const String user      = 'auth_user';
  static const String isDark    = 'is_dark_mode';
  static const String language  = 'app_language';
  static const String baseUrl   = 'base_url';
}
dart

// lib/core/constants/app_constants.dart

class AppConstants {
  AppConstants._();

  static const String appName    = 'Neurona Arena Backoffice';
  static const String appVersion = '1.0.0';

  // Pagination
  static const int defaultPerPage = 10;
  static const int defaultPerPageWeb = 15;

  // Langues supportées
  static const List<Map<String, String>> languages = [
    {'code': 'fr', 'name': 'Français', 'flag': '🇫🇷'},
    {'code': 'en', 'name': 'English',  'flag': '🇬🇧'},
    {'code': 'es', 'name': 'Español',  'flag': '🇪🇸'},
    {'code': 'de', 'name': 'Deutsch',  'flag': '🇩🇪'},
    {'code': 'ar', 'name': 'العربية',  'flag': '🇩🇿'},
  ];

  // Difficultés
  static const List<Map<String, String>> difficulties = [
    {'value': 'easy',   'label': 'Facile'},
    {'value': 'medium', 'label': 'Moyen'},
    {'value': 'hard',   'label': 'Difficile'},
    {'value': 'mixed',  'label': 'Mixte'},
  ];

  // Modes de jeu
  static const List<Map<String, String>> gameModes = [
    {'value': '1_player',  'label': '1 Joueur',   'icon': '👤'},
    {'value': '2_players', 'label': '2 Joueurs',  'icon': '👥'},
    {'value': '3_players', 'label': '3 Joueurs',  'icon': '👨‍👩‍👦'},
    {'value': 'all',       'label': 'Tous modes', 'icon': '🌍'},
  ];

  // Noms des rounds
  static const Map<int, String> roundNames = {
    1: 'La Sélection',
    2: 'Le Face à Face Rapide',
    3: 'Le Défi',
    4: 'La Finale Ultime',
  };

  // Sources
  static const List<Map<String, String>> sources = [
    {'value': 'manual',   'label': 'Manuel'},
    {'value': 'deepseek', 'label': 'DeepSeek AI'},
  ];
}
11.9 - AppRoutes + AppPages
dart

// lib/app/routes/app_routes.dart

abstract class AppRoutes {
  // AUTH
  static const String splash   = '/splash';
  static const String login    = '/login';
  static const String register = '/register';

  // DASHBOARD
  static const String dashboard = '/dashboard';

  // QUIZ
  static const String quizList   = '/quizzes';
  static const String quizCreate = '/quizzes/create';
  static const String quizEdit   = '/quizzes/:id/edit';
  static const String quizDetail = '/quizzes/:id';

  // QUESTIONS
  static const String questionList   = '/quizzes/:quizId/questions';
  static const String questionCreate = '/quizzes/:quizId/questions/create';
  static const String questionEdit   = '/quizzes/:quizId/questions/:id/edit';

  // DEEPSEEK
  static const String generateQuiz = '/generate';

  // SHARE & LIBRARY
  static const String myShares    = '/shares';
  static const String library     = '/library';

  // PROFILE
  static const String profile     = '/profile';

  // ADMIN
  static const String adminDashboard = '/admin';
  static const String adminUsers     = '/admin/users';
  static const String adminQuizzes   = '/admin/quizzes';
}
dart

// lib/app/routes/app_pages.dart

import 'package:get/get.dart';
import '../../features/auth/bindings/auth_binding.dart';
import '../../features/auth/views/login_view.dart';
import '../../features/auth/views/register_view.dart';
import '../../features/auth/views/splash_view.dart';
import '../../features/dashboard/bindings/dashboard_binding.dart';
import '../../features/dashboard/views/dashboard_view.dart';
import '../../features/quiz/bindings/quiz_binding.dart';
import '../../features/quiz/views/quiz_list_view.dart';
import '../../features/quiz/views/quiz_create_view.dart';
import '../../features/quiz/views/quiz_detail_view.dart';
import '../../features/question/bindings/question_binding.dart';
import '../../features/question/views/question_list_view.dart';
import '../../features/deepseek/bindings/deepseek_binding.dart';
import '../../features/deepseek/views/generate_quiz_view.dart';
import '../../features/share/views/my_shares_view.dart';
import '../../features/library/views/library_view.dart';
import '../../features/admin/bindings/admin_binding.dart';
import '../../features/admin/views/admin_dashboard_view.dart';
import '../../features/admin/views/admin_users_view.dart';
import 'app_routes.dart';

class AppPages {
  AppPages._();

  static final List<GetPage> pages = [
    // ==========================================
    // SPLASH
    // ==========================================
    GetPage(
      name:        AppRoutes.splash,
      page:        () => const SplashView(),
      binding:     AuthBinding(),
      transition:  Transition.fadeIn,
    ),

    // ==========================================
    // AUTH
    // ==========================================
    GetPage(
      name:       AppRoutes.login,
      page:       () => const LoginView(),
      binding:    AuthBinding(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.register,
      page:       () => const RegisterView(),
      binding:    AuthBinding(),
      transition: Transition.fadeIn,
    ),

    // ==========================================
    // DASHBOARD
    // ==========================================
    GetPage(
      name:       AppRoutes.dashboard,
      page:       () => const DashboardView(),
      binding:    DashboardBinding(),
      transition: Transition.fadeIn,
    ),

    // ==========================================
    // QUIZ
    // ==========================================
    GetPage(
      name:       AppRoutes.quizList,
      page:       () => const QuizListView(),
      binding:    QuizBinding(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.quizCreate,
      page:       () => const QuizCreateView(),
      binding:    QuizBinding(),
      transition: Transition.rightToLeft,
    ),
    GetPage(
      name:       AppRoutes.quizDetail,
      page:       () => const QuizDetailView(),
      binding:    QuizBinding(),
      transition: Transition.rightToLeft,
    ),

    // ==========================================
    // QUESTIONS
    // ==========================================
    GetPage(
      name:       AppRoutes.questionList,
      page:       () => const QuestionListView(),
      binding:    QuestionBinding(),
      transition: Transition.rightToLeft,
    ),

    // ==========================================
    // DEEPSEEK
    // ==========================================
    GetPage(
      name:       AppRoutes.generateQuiz,
      page:       () => const GenerateQuizView(),
      binding:    DeepSeekBinding(),
      transition: Transition.rightToLeft,
    ),

    // ==========================================
    // SHARE & LIBRARY
    // ==========================================
    GetPage(
      name:       AppRoutes.myShares,
      page:       () => const MySharesView(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.library,
      page:       () => const LibraryView(),
      transition: Transition.fadeIn,
    ),

    // ==========================================
    // ADMIN
    // ==========================================
    GetPage(
      name:       AppRoutes.adminDashboard,
      page:       () => const AdminDashboardView(),
      binding:    AdminBinding(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.adminUsers,
      page:       () => const AdminUsersView(),
      binding:    AdminBinding(),
      transition: Transition.fadeIn,
    ),
  ];
}
11.10 - InitialBinding + main.dart + app.dart
dart

// lib/app/bindings/initial_binding.dart

import 'package:get/get.dart';
import '../../core/services/api_service.dart';
import '../../core/services/auth_service.dart';
import '../../core/services/storage_service.dart';
import '../../core/services/connectivity_service.dart';

class InitialBinding extends Bindings {
  @override
  void dependencies() {
    // Services globaux (permanents)
    Get.put(StorageService(),      permanent: true);
    Get.put(ConnectivityService(), permanent: true);
    Get.put(ApiService(),          permanent: true);
    Get.put(AuthService(),         permanent: true);
  }
}
dart

// lib/core/services/storage_service.dart

import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../constants/storage_constants.dart';

class StorageService extends GetxService {
  late SharedPreferences _prefs;

  @override
  void onInit() {
    super.onInit();
    _initStorage();
  }

  Future<void> _initStorage() async {
    _prefs = await SharedPreferences.getInstance();
  }

  // Token
  Future<void> saveToken(String token) async {
    await _prefs.setString(StorageConstants.token, token);
  }

  String? getToken() => _prefs.getString(StorageConstants.token);

  Future<void> removeToken() async {
    await _prefs.remove(StorageConstants.token);
  }

  // User
  Future<void> saveUser(String userJson) async {
    await _prefs.setString(StorageConstants.user, userJson);
  }

  String? getUser() => _prefs.getString(StorageConstants.user);

  Future<void> removeUser() async {
    await _prefs.remove(StorageConstants.user);
  }

  // Clear all
  Future<void> clearAll() async {
    await _prefs.clear();
  }

  bool get isLoggedIn =>
      getToken() != null && getToken()!.isNotEmpty;
}
dart

// lib/core/services/connectivity_service.dart

import 'package:get/get.dart';

class ConnectivityService extends GetxService {
  final RxBool isConnected = true.obs;

  @override
  void onInit() {
    super.onInit();
    // Vérifier connectivité
    checkConnectivity();
  }

  Future<void> checkConnectivity() async {
    // Simple check - peut être amélioré avec connectivity_plus
    isConnected.value = true;
  }
}
dart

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
dart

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
dart

// lib/app/app.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:responsive_framework/responsive_framework.dart';
import 'bindings/initial_binding.dart';
import 'routes/app_pages.dart';
import 'routes/app_routes.dart';
import 'theme/app_theme.dart';
import '../core/services/storage_service.dart';

class NeuronaArenaBackoffice extends StatelessWidget {
  const NeuronaArenaBackoffice({super.key});

  @override
  Widget build(BuildContext context) {
    final storage = Get.find<StorageService>();

    return GetMaterialApp(
      title:            'Neurona Arena Backoffice',
      debugShowCheckedModeBanner: false,
      theme:            AppTheme.lightTheme,
      defaultTransition: Transition.fadeIn,

      // ==========================================
      // RESPONSIVE FRAMEWORK
      // ==========================================
      builder: (context, child) {
        return ResponsiveBreakpoints.builder(
          child: child!,
          breakpoints: const [
            Breakpoint(start: 0,    end: 599,  name: MOBILE),
            Breakpoint(start: 600,  end: 899,  name: TABLET),
            Breakpoint(start: 900,  end: 1199, name: DESKTOP),
            Breakpoint(start: 1200, end: 1919, name: '4K'),
            Breakpoint(start: 1920, end: double.infinity, name: '8K'),
          ],
        );
      },

      // ==========================================
      // NAVIGATION
      // ==========================================
      initialRoute: AppRoutes.splash,
      getPages:     AppPages.pages,

      // ==========================================
      // INITIAL BINDING
      // ==========================================
      initialBinding: InitialBinding(),

      // ==========================================
      // LOCALE
      // ==========================================
      locale:            const Locale('fr', 'FR'),
      fallbackLocale:    const Locale('fr', 'FR'),

      // ==========================================
      // UNKNOWN ROUTE
      // ==========================================
      unknownRoute: GetPage(
        name: '/not-found',
        page: () => const Scaffold(
          body: Center(
            child: Text('Page introuvable'),
          ),
        ),
      ),
    );
  }
}
11.11 - ResponsiveHelper
dart

// lib/core/utils/responsive_helper.dart

import 'package:flutter/material.dart';
import 'package:responsive_framework/responsive_framework.dart';
import '../../app/theme/app_dimensions.dart';

class ResponsiveHelper {
  ResponsiveHelper._();

  static bool isMobile(BuildContext context) =>
      ResponsiveBreakpoints.of(context).isMobile;

  static bool isTablet(BuildContext context) =>
      ResponsiveBreakpoints.of(context).isTablet;

  static bool isDesktop(BuildContext context) =>
      ResponsiveBreakpoints.of(context).isDesktop ||
      ResponsiveBreakpoints.of(context).largerThan(TABLET);

  static bool isWeb(BuildContext context) =>
      ResponsiveBreakpoints.of(context).largerThan(MOBILE);

  // Padding responsive
  static double getPagePadding(BuildContext context) {
    if (isMobile(context))  return AppDimensions.pagePaddingMobile;
    if (isTablet(context))  return AppDimensions.pagePaddingTablet;
    return AppDimensions.pagePaddingDesktop;
  }

  // Colonnes pour grilles
  static int getGridColumns(BuildContext context) {
    if (isMobile(context)) return 1;
    if (isTablet(context)) return 2;
    return 3;
  }

  // Largeur du contenu
  static double getContentMaxWidth(BuildContext context) {
    return AppDimensions.maxContentWidth;
  }

  // Afficher la sidebar
  static bool showSidebar(BuildContext context) => isDesktop(context);

  // Afficher le drawer (mobile)
  static bool showDrawer(BuildContext context) => isMobile(context);

  // Font size responsive
  static double getH1Size(BuildContext context) {
    if (isMobile(context)) return 24;
    if (isTablet(context)) return 28;
    return 32;
  }

  static double getH2Size(BuildContext context) {
    if (isMobile(context)) return 20;
    if (isTablet(context)) return 22;
    return 24;
  }
}
11.12 - Créer les dossiers vides nécessaires
Bash

# Créer tous les fichiers placeholder nécessaires
# pour que le projet compile

# Auth
mkdir -p lib/features/auth/bindings
mkdir -p lib/features/auth/controllers
mkdir -p lib/features/auth/views

# Dashboard
mkdir -p lib/features/dashboard/bindings
mkdir -p lib/features/dashboard/controllers
mkdir -p lib/features/dashboard/views

# Quiz
mkdir -p lib/features/quiz/bindings
mkdir -p lib/features/quiz/controllers
mkdir -p lib/features/quiz/views

# Questions
mkdir -p lib/features/question/bindings
mkdir -p lib/features/question/controllers
mkdir -p lib/features/question/views

# DeepSeek
mkdir -p lib/features/deepseek/bindings
mkdir -p lib/features/deepseek/controllers
mkdir -p lib/features/deepseek/views

# Share
mkdir -p lib/features/share/controllers
mkdir -p lib/features/share/views

# Library
mkdir -p lib/features/library/controllers
mkdir -p lib/features/library/views

# Admin
mkdir -p lib/features/admin/bindings
mkdir -p lib/features/admin/controllers
mkdir -p lib/features/admin/views

# Shared widgets
mkdir -p lib/shared/widgets/common
mkdir -p lib/shared/widgets/layout
mkdir -p lib/shared/widgets/responsive
mkdir -p lib/shared/mixins

# Assets
mkdir -p assets/images assets/animations assets/icons assets/fonts
11.13 - Vérification finale
Bash

# Vérifier que tout compile
flutter pub get
flutter analyze
flutter run -d chrome  # Test web
flutter run            # Test mobile
✅ RÉCAPITULATIF ÉTAPE 11
Élément	Status
Projet Flutter créé	✅
pubspec.yaml complet (20+ packages)	✅
Structure dossiers complète	✅
AppColors (palette Neurona Arena)	✅
AppTextStyles (Google Fonts Poppins)	✅
AppDimensions (breakpoints + spacing)	✅
AppTheme (Material 3 complet)	✅
AppRoutes + AppPages (GetX)	✅
ApiConstants (tous les endpoints)	✅
StorageService (SharedPreferences)	✅
InitialBinding (services globaux)	✅
ResponsiveHelper (mobile/tablet/web)	✅
ResponsiveFramework configuré	✅
main.dart + app.dart	✅
Voulez-vous continuer avec l'Étape 12/20 : ApiService (Dio + Interceptors) + Modèles Dart + AuthService ?






ETAPE 11


Max


Analyse de la Flexibilité de l'Architecture
🟢 CE QUI EST TRÈS FLEXIBLE (Facile à faire évoluer)
1. Nombre de joueurs
text

ACTUELLEMENT : 1, 2, 3 joueurs
ÉVOLUTION POSSIBLE :
✅ 4 joueurs → Modifier uniquement :
   - mode_config dans le JSON
   - La logique d'élimination dans Flutter
   - Le hardware ESP32 (ajouter 1 buzzer + 4 boutons)
   
✅ 5, 6 joueurs → Même chose
✅ Mode équipes (2 vs 2) → Nouveau game_mode dans la DB
2. Durée du jeu / Timers
text

ACTUELLEMENT : Timers par round (8s, 12s, 15s)
ÉVOLUTION POSSIBLE :
✅ Changer timer_seconds dans la DB par question
✅ Changer les timers dans config/deepseek.php
✅ Permettre à l'utilisateur de choisir le timer
   → Juste un champ dans le formulaire de création
✅ Mode "sans timer" → timer_seconds = 0
3. Nombre de questions
text

ACTUELLEMENT : 9-8-6-5 (mode 3 joueurs)
ÉVOLUTION POSSIBLE :
✅ Modifier config/deepseek.php 
   → questions_per_round
✅ Mode "marathon" : 20-15-10-8 questions
✅ Mode "rapide" : 5-4-3-3 questions
✅ Chaque quiz peut avoir son propre count
4. Catégories et thèmes
text

✅ Ajouter des catégories → Simple insert en DB
✅ Ajouter des sous-catégories → parent_id
✅ Nouvelles langues → Ajouter dans l'enum
✅ Thèmes personnalisés → custom_topic existe déjà
5. Système de partage
text

✅ Partage par QR Code → Générer depuis share_code
✅ Partage par lien court → Simple redirect
✅ Partage par email → Ajouter notification Laravel
6. Types de médias
text

ACTUELLEMENT : image, audio, none
ÉVOLUTION POSSIBLE :
✅ Vidéo → Ajouter 'video' dans l'enum media_type
✅ GIF animé → Déjà supporté (format image)
✅ Questions avec plusieurs images → Nouveau champ JSON
🟡 CE QUI EST POSSIBLE MAIS NÉCESSITE DU TRAVAIL
1. Nouveau type de round
text

ACTUELLEMENT : buzzer_rebond, all_answer, buzzer_bet, buzzer_escalation
ÉVOLUTION : Ajouter un nouveau type de round
TRAVAIL NÉCESSAIRE :
⚙️ Ajouter le type dans le JSON (backend → simple)
⚙️ Coder la logique dans Flutter (moyen)
⚙️ Gérer dans ESP32 si buzzer différent (moyen)
Exemple : round "devinette" ou "vrai/faux"
2. Questions à réponses multiples
text

ACTUELLEMENT : 1 seule bonne réponse
ÉVOLUTION : 2 ou 3 bonnes réponses possibles
TRAVAIL NÉCESSAIRE :
⚙️ Modifier la validation (is_correct peut être multiple)
⚙️ Modifier le scoring dans Flutter
⚙️ Modifier l'interface utilisateur
3. Mode tournoi (brackets)
text

ACTUELLEMENT : Élimination simple
ÉVOLUTION : Tableau de tournoi (1/4, 1/2, finale)
TRAVAIL NÉCESSAIRE :
⚙️ Nouvelle table game_sessions plus complexe
⚙️ Logique de brackets dans Flutter
⚙️ Nouveau schéma DB pour stocker les brackets
4. Système de score global (classement en ligne)
text

ACTUELLEMENT : Top 5 local dans ESP32
ÉVOLUTION : Leaderboard en ligne
TRAVAIL NÉCESSAIRE :
⚙️ Nouvelle table leaderboard dans Laravel
⚙️ Endpoint API pour envoyer les scores
⚙️ Interface classement dans Flutter
⚙️ Reconnexion internet après la partie
5. Questions générées avec images par IA
text

ACTUELLEMENT : DeepSeek génère du texte seulement
ÉVOLUTION : Images générées par DALL-E ou Stable Diffusion
TRAVAIL NÉCESSAIRE :
⚙️ Intégrer une API image IA
⚙️ Stocker et associer les images aux questions
⚙️ Coût API plus élevé
🔴 CE QUI EST DIFFICILE À FAIRE ÉVOLUER
1. Changer la structure des 4 rounds
text

ACTUELLEMENT : 4 rounds fixes avec noms et règles définis
PROBLÈME : La logique des 4 rounds est codée dans :
- Le JSON de sortie
- La logique Flutter (4 écrans de round)
- L'ESP32
SOLUTION RECOMMANDÉE DÈS MAINTENANT :
→ Rendre le nombre de rounds configurable dans la DB
→ Ajouter un champ rounds_count dans quizzes
2. Changer le protocole de communication ESP32
text

ACTUELLEMENT : WebSocket WiFi SoftAP
DIFFICULTÉ : Bluetooth, LoRa, etc. nécessiteraient
             de refaire le code ESP32 et Flutter
3. Ajouter un vrai système de compte joueur
text

ACTUELLEMENT : Les joueurs entrent juste leur nom
DIFFICULTÉ : Système de profil joueur avec historique
             nécessite une refonte du flow de jeu
💡 MES PROPOSITIONS D'ÉVOLUTION FUTURES
Proposition 1 : Mode "Battle Royale"
text

Concept : 10+ joueurs, questions rapides, 
          éliminés à chaque mauvaise réponse
Impact backend : 
  ✅ game_mode = 'battle_royale' (simple ajout)
Impact Flutter : 
  ⚙️ Nouveau écran de jeu
Impact ESP32 : 
  ⚙️ Plus de buzzers (module I2C extensible)
Proposition 2 : Mode "Coopératif"
text

Concept : Équipes qui collaborent pour répondre
Impact : 
  ✅ game_mode = 'cooperative'
  ⚙️ Nouveau scoring côté Flutter
  ⚙️ ESP32 gère groupes de buzzers
Proposition 3 : Quiz avec indices
text

Concept : Révéler des indices progressifs
Impact backend :
  ✅ Ajouter champ hints JSON dans questions
  ✅ Migration simple ALTER TABLE
Impact Flutter :
  ⚙️ Afficher les indices progressivement
Proposition 4 : Mode "Défi du jour"
text

Concept : Quiz quotidien automatique via DeepSeek
Impact :
  ✅ Commande Artisan schedulée (déjà prête)
  ✅ Quiz généré automatiquement chaque jour
  ⚙️ Section dans Flutter "Quiz du jour"
Proposition 5 : Thèmes visuels par catégorie
text

ACTUELLEMENT : Interface unique
ÉVOLUTION : Thème visuel différent selon catégorie
  ✅ La couleur est déjà dans la DB (color field)
  ⚙️ Flutter adapte les couleurs dynamiquement
  → TRÈS SIMPLE À IMPLÉMENTER
Proposition 6 : QR Code pour rejoindre une partie
text

Concept : Afficher un QR Code avec le quiz_id
          Les autres le scannent pour charger le quiz
Impact :
  ✅ Quiz ID déjà format court (12 chars)
  ✅ Package qr_flutter dans Flutter
  → TRÈS SIMPLE À IMPLÉMENTER
Proposition 7 : Statistiques avancées par quiz
text

Concept : Taux de réussite par question,
          questions les plus difficiles, etc.
Impact backend :
  ⚙️ Nouvelle table question_stats
  ⚙️ Neurona Arena envoie les stats après partie
Impact Flutter :
  ⚙️ Dashboard avec graphiques
📊 TABLEAU DE FLEXIBILITÉ
text

FEATURE                          FLEXIBILITÉ   EFFORT
─────────────────────────────────────────────────────
Ajouter un mode 4 joueurs        🟢 Très facile  1 jour
Changer les timers               🟢 Très facile  1h
Ajouter des questions            🟢 Très facile  1h
Nouvelles catégories             🟢 Très facile  30min
QR Code pour partager            🟢 Très facile  2h
Thèmes visuels par catégorie     🟢 Très facile  1 jour
Quiz du jour automatique         🟢 Facile       2 jours
Mode vrai/faux                   🟡 Moyen        3 jours
Leaderboard en ligne             🟡 Moyen        5 jours
Indices progressifs              🟡 Moyen        3 jours
Mode coopératif                  🟡 Moyen        5 jours
Battle Royale 10+ joueurs        🟡 Moyen        1 sem.
Rounds configurables             🔴 Difficile    2 sem.
Questions multi-réponses         🔴 Difficile    1 sem.
Images IA                        🔴 Difficile    2 sem.
Bluetooth ESP32                  🔴 Très dur     1 mois
✅ CE QUE JE RECOMMANDE D'AJOUTER MAINTENANT
Avant de passer au Flutter, voici 3 petites modifications backend très simples qui rendront l'évolution BEAUCOUP plus facile :

Modification 1 : Rendre les rounds configurables
PHP

// Ajouter dans la migration quizzes OU dans le JSON :
// Un champ rounds_config JSON pour personnaliser chaque round

// Dans quizzes table :
$table->json('rounds_config')->nullable()
      ->comment('Config personnalisée des rounds');

// Exemple de valeur :
{
  "round1": {"count": 9, "timer": 15, "enabled": true},
  "round2": {"count": 8, "timer": 8,  "enabled": true},
  "round3": {"count": 6, "timer": 12, "enabled": true},
  "round4": {"count": 5, "timer": 15, "enabled": true}
}
// Si null → utiliser la config par défaut
Modification 2 : Ajouter le support 4 joueurs
PHP

// Dans quizzes migration, modifier l'enum game_mode :
$table->enum('game_mode', [
    '1_player',
    '2_players', 
    '3_players',
    '4_players', // ← Ajouter
    'all'
])->default('all');

// Dans config/deepseek.php ajouter :
'4_players' => [
    1 => 9,
    2 => 8,
    3 => 6,
    4 => 5,
],
Modification 3 : Ajouter hints (indices) aux questions
PHP

// Dans questions table :
$table->json('hints')->nullable()
      ->comment('Indices progressifs pour la question');

// Exemple :
["Indice 1 : C'est un pays d'Amérique du Sud",
 "Indice 2 : Sa capitale est Buenos Aires"]
🚀 PASSAGE AU FLUTTER BACKOFFICE
Maintenant que le backend est validé et que nous avons analysé la flexibilité, voici le plan pour les 10 étapes du Flutter Backoffice :

text

Étape 11 : Setup projet Flutter, GetX, thème, 
           routing, structure dossiers
           
Étape 12 : Service API (Dio + Interceptors) + 
           Modèles Dart + AuthService
           
Étape 13 : Écrans Auth (Login/Register) 
           responsive mobile + web
           
Étape 14 : Dashboard principal responsive
           (stats + quiz récents)
           
Étape 15 : Liste et gestion de mes Quiz
           (CRUD + filtres + recherche)
           
Étape 16 : Création/Édition d'un Quiz
           (métadonnées + catégories)
           
Étape 17 : Gestion des Questions + Réponses
           (éditeur par round)
           
Étape 18 : Upload médias (images + audio) +
           Génération DeepSeek
           
Étape 19 : Partage de Quiz + Bibliothèque
           publique
           
Étape 20 : Interface SuperAdmin + 
           Finalisation responsive
Voulez-vous commencer l'Étape 11 : Setup Flutter Backoffice ?





Tout est ok . Le backend a été parfaitement testé . Juste une question avant de continuer sur flutter . Est ce que l'architecture de ce projet permet facilement une évolution ? par exemple :

1- Commencer une partie avec 4 joueurs jusqu'à lafinale
2- Augmenter le temps de jeu.
3- Ajouter plus de question
etc... Dis moi ce qui est plus flexible . Ce qui est possible de faire évoluer ou pas
Fais moi d'autres propositions. Ensuite nous passerons à l'étape Flutter Backoffice du backend en mobile responsive et en flutter web responsive .
en 10 étapes.


Max


Correction - Enregistrer la commande Artisan
🔍 DIAGNOSTIC
text

Laravel 11 ne détecte pas automatiquement les commandes 
dans certains cas. Il faut les enregistrer.
✅ SOLUTION 1 - Vérifier le namespace et le fichier
Bash

# Vérifier que le fichier existe
dir app\Console\Commands\TestDeepSeek.php
✅ SOLUTION 2 - Enregistrer dans routes/console.php
PHP

<?php
// routes/console.php

use Illuminate\Support\Facades\Schedule;

// Enregistrer les commandes manuellement
\Illuminate\Support\Facades\Artisan::command('test', function () {
    // placeholder
});
✅ SOLUTION 3 (RECOMMANDÉE) - Enregistrer dans AppServiceProvider
PHP

<?php
// app/Providers/AppServiceProvider.php

namespace App\Providers;

use App\Services\DeepSeekService;
use App\Services\MediaService;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(MediaService::class, function ($app) {
            return new MediaService();
        });

        $this->app->singleton(DeepSeekService::class, function ($app) {
            return new DeepSeekService();
        });

        // ✅ Enregistrer les commandes Artisan
        $this->commands([
            \App\Console\Commands\TestDeepSeek::class,
            \App\Console\Commands\HealthCheck::class,
            \App\Console\Commands\CleanupData::class,
        ]);
    }

    public function boot(): void
    {
        //
    }
}
✅ SOLUTION 4 - Vérifier le fichier TestDeepSeek.php
PHP

<?php
// app/Console/Commands/TestDeepSeek.php
// Vérifier que le fichier est EXACTEMENT comme ceci :

namespace App\Console\Commands;

use App\Services\DeepSeekService;
use Illuminate\Console\Command;

class TestDeepSeek extends Command
{
    protected $signature   = 'deepseek:test';
    protected $description = 'Tester la connexion API DeepSeek';

    public function handle(DeepSeekService $deepSeekService): void
    {
        $this->info('🔄 Test de connexion DeepSeek...');
        $this->newLine();

        $this->table(
            ['Paramètre', 'Valeur'],
            [
                ['API URL',    config('deepseek.api_url')],
                ['Model',      config('deepseek.model')],
                ['Max Tokens', config('deepseek.max_tokens')],
                ['Timeout',    config('deepseek.timeout') . 's'],
                ['API Key',    !empty(config('deepseek.api_key'))
                                ? substr(config('deepseek.api_key'), 0, 8) . '...'
                                : 'MANQUANTE'],
            ]
        );

        $this->newLine();

        if (empty(config('deepseek.api_key'))) {
            $this->error('❌ DEEPSEEK_API_KEY manquante dans .env');
            return;
        }

        $result = $deepSeekService->testConnection();

        if ($result['success']) {
            $this->info('✅ ' . $result['message']);
        } else {
            $this->error('❌ ' . $result['message']);
            $this->newLine();
            $this->warn('Solutions :');
            $this->line('1. Vérifiez DEEPSEEK_API_KEY dans .env');
            $this->line('2. Vérifiez votre connexion internet');
            $this->line('3. php artisan config:clear');
        }
    }
}
✅ Commandes de vérification
Bash

# 1. Vider le cache
php artisan config:clear
php artisan cache:clear
php artisan clear-compiled

# 2. Regénérer l'autoload
composer dump-autoload

# 3. Vérifier que la commande est détectée
php artisan list | findstr deepseek

# 4. Lancer le test
php artisan deepseek:test

# 5. Vérifier les autres commandes aussi
php artisan neurona:health
php artisan neurona:cleanup
Essayez composer dump-autoload puis php artisan deepseek:test et dites-moi le résultat !





λ php artisan deepseek:test

ERROR There are no commands defined in the "deepseek" namespace.


Max


ÉTAPE 10/10 - Tests + Seeds + Finalisation Backend
10.1 - Seeder complet de données de test
PHP

<?php
// database/seeders/DatabaseSeeder.php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            SuperAdminSeeder::class,
            CategorySeeder::class,
            TestUsersSeeder::class,
            TestQuizSeeder::class,
        ]);
    }
}
10.2 - SuperAdminSeeder (déjà créé, vérifié)
PHP

<?php
// database/seeders/SuperAdminSeeder.php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'superadmin@neurona-arena.com'],
            [
                'name'      => 'Super Admin',
                'password'  => Hash::make('NeuronaAdmin@2025!'),
                'role'      => 'superadmin',
                'is_active' => true,
            ]
        );

        $this->command->info('✅ SuperAdmin créé');
    }
}
10.3 - TestUsersSeeder
PHP

<?php
// database/seeders/TestUsersSeeder.php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name'      => 'Jean Dupont',
                'email'     => 'jean@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => true,
            ],
            [
                'name'      => 'Marie Martin',
                'email'     => 'marie@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => true,
            ],
            [
                'name'      => 'Pierre Bernard',
                'email'     => 'pierre@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => true,
            ],
            [
                'name'      => 'Compte Inactif',
                'email'     => 'inactif@test.com',
                'password'  => Hash::make('password123'),
                'role'      => 'user',
                'is_active' => false,
            ],
        ];

        foreach ($users as $userData) {
            User::firstOrCreate(
                ['email' => $userData['email']],
                $userData
            );
        }

        $this->command->info('✅ Utilisateurs de test créés');
    }
}
10.4 - TestQuizSeeder (quiz manuels complets)
PHP

<?php
// database/seeders/TestQuizSeeder.php

namespace Database\Seeders;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TestQuizSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'jean@test.com')->first();
        if (!$user) {
            $this->command->error('❌ User jean@test.com introuvable');
            return;
        }

        $sportCat    = Category::where('slug', 'sport')->first();
        $footballSub = Category::where('slug', 'football')->first();

        if (!$sportCat || !$footballSub) {
            $this->command->error('❌ Catégories Sport/Football introuvables');
            return;
        }

        DB::beginTransaction();
        try {
            // =====================================================
            // QUIZ 1 : Quiz Football complet (publié, public)
            // =====================================================
            $quiz1 = Quiz::create([
                'title'          => 'Quiz Football - Les Bases',
                'description'    => 'Testez vos connaissances sur le football !',
                'user_id'        => $user->id,
                'category_id'    => $sportCat->id,
                'subcategory_id' => $footballSub->id,
                'language'       => 'fr',
                'source'         => 'manual',
                'status'         => 'published',
                'difficulty'     => 'mixed',
                'game_mode'      => 'all',
                'is_public'      => true,
            ]);

            $this->createFootballQuestions($quiz1);
            $this->command->info("✅ Quiz 1 créé : {$quiz1->quiz_id}");

            // =====================================================
            // QUIZ 2 : Quiz Culture Générale (publié, public)
            // =====================================================
            $cultureCat = Category::where('slug', 'culture-generale')->first();

            $quiz2 = Quiz::create([
                'title'          => 'Quiz Culture Générale',
                'description'    => 'Un peu de tout pour tester vos connaissances !',
                'user_id'        => $user->id,
                'category_id'    => $cultureCat?->id,
                'language'       => 'fr',
                'source'         => 'manual',
                'status'         => 'published',
                'difficulty'     => 'mixed',
                'game_mode'      => 'all',
                'is_public'      => true,
            ]);

            $this->createCultureQuestions($quiz2);
            $this->command->info("✅ Quiz 2 créé : {$quiz2->quiz_id}");

            // =====================================================
            // QUIZ 3 : Quiz brouillon (draft, privé)
            // =====================================================
            $user2 = User::where('email', 'marie@test.com')->first();

            $quiz3 = Quiz::create([
                'title'          => 'Quiz Sciences (brouillon)',
                'description'    => 'Quiz en cours de création',
                'user_id'        => $user2->id,
                'category_id'    => Category::where('slug', 'sciences')->first()?->id,
                'language'       => 'fr',
                'source'         => 'manual',
                'status'         => 'draft',
                'difficulty'     => 'hard',
                'game_mode'      => '2_players',
                'is_public'      => false,
            ]);

            // Ajouter seulement quelques questions (incomplet)
            $this->createPartialQuestions($quiz3);
            $this->command->info("✅ Quiz 3 brouillon créé : {$quiz3->quiz_id}");

            DB::commit();

            $this->command->newLine();
            $this->command->info('📋 QUIZ IDS POUR TESTER :');
            $this->command->table(
                ['Quiz', 'ID', 'Status', 'Questions'],
                [
                    [$quiz1->title, $quiz1->quiz_id, 'published',
                     $quiz1->questions()->count()],
                    [$quiz2->title, $quiz2->quiz_id, 'published',
                     $quiz2->questions()->count()],
                    [$quiz3->title, $quiz3->quiz_id, 'draft',
                     $quiz3->questions()->count()],
                ]
            );

        } catch (\Exception $e) {
            DB::rollBack();
            $this->command->error('❌ Erreur : ' . $e->getMessage());
        }
    }

    // =========================================================
    // CRÉER LES QUESTIONS FOOTBALL (28 questions - 4 rounds)
    // =========================================================
    private function createFootballQuestions(Quiz $quiz): void
    {
        $questions = [
            // ================== ROUND 1 : La Sélection (9 questions) ==================
            [1, 1, "Combien de joueurs composent une équipe de football sur le terrain ?",
             "easy", 15, "Chaque équipe aligne 11 joueurs.",
             ["A" => ["10", false], "B" => ["11", true], "C" => ["12", false], "D" => ["9", false]]],

            [1, 2, "Quelle est la durée réglementaire d'un match de football ?",
             "easy", 15, "Un match dure 90 minutes (2x45 min).",
             ["A" => ["80 minutes", false], "B" => ["90 minutes", true], "C" => ["100 minutes", false], "D" => ["120 minutes", false]]],

            [1, 3, "Quel pays a remporté la Coupe du Monde 2022 ?",
             "easy", 15, "L'Argentine a battu la France en finale.",
             ["A" => ["France", false], "B" => ["Brésil", false], "C" => ["Argentine", true], "D" => ["Croatie", false]]],

            [1, 4, "Quel joueur est surnommé 'La Pulga' ?",
             "medium", 15, "Lionel Messi est surnommé La Pulga (la puce).",
             ["A" => ["Ronaldo", false], "B" => ["Neymar", false], "C" => ["Mbappé", false], "D" => ["Messi", true]]],

            [1, 5, "Combien de remplacements sont autorisés en match officiel FIFA ?",
             "medium", 15, "La FIFA autorise 5 remplacements depuis 2020.",
             ["A" => ["3", false], "B" => ["4", false], "C" => ["5", true], "D" => ["6", false]]],

            [1, 6, "Quel club a remporté le plus de Ligues des Champions ?",
             "medium", 15, "Le Real Madrid a remporté 15 Ligues des Champions.",
             ["A" => ["Barcelona", false], "B" => ["Real Madrid", true], "C" => ["AC Milan", false], "D" => ["Liverpool", false]]],

            [1, 7, "En quelle année le premier Mondial de football a-t-il eu lieu ?",
             "medium", 15, "La première Coupe du Monde s'est tenue en Uruguay en 1930.",
             ["A" => ["1928", false], "B" => ["1930", true], "C" => ["1934", false], "D" => ["1950", false]]],

            [1, 8, "Quel est le nom du stade du FC Barcelone ?",
             "easy", 15, "Le Camp Nou est le stade du FC Barcelone.",
             ["A" => ["Santiago Bernabéu", false], "B" => ["Camp Nou", true], "C" => ["San Siro", false], "D" => ["Anfield", false]]],

            [1, 9, "Quel pays a gagné le plus de Coupes du Monde ?",
             "easy", 15, "Le Brésil a remporté 5 Coupes du Monde.",
             ["A" => ["Allemagne", false], "B" => ["Italie", false], "C" => ["Brésil", true], "D" => ["Argentine", false]]],

            // ================== ROUND 2 : Face à Face Rapide (8 questions) ==================
            [2, 1, "Qui est le meilleur buteur de l'histoire de la Ligue des Champions ?",
             "medium", 8, "Cristiano Ronaldo détient le record.",
             ["A" => ["Messi", false], "B" => ["Ronaldo", true], "C" => ["Lewandowski", false], "D" => ["Benzema", false]]],

            [2, 2, "Quelle équipe a remporté l'Euro 2020 ?",
             "easy", 8, "L'Italie a gagné l'Euro 2020 face à l'Angleterre.",
             ["A" => ["Angleterre", false], "B" => ["Espagne", false], "C" => ["Italie", true], "D" => ["France", false]]],

            [2, 3, "Combien de cartons jaunes entraînent une exclusion ?",
             "easy", 8, "Deux cartons jaunes = un carton rouge.",
             ["A" => ["1", false], "B" => ["2", true], "C" => ["3", false], "D" => ["4", false]]],

            [2, 4, "Quel gardien a remporté le Ballon d'Or en 1963 ?",
             "hard", 8, "Lev Yachine est le seul gardien à avoir gagné le Ballon d'Or.",
             ["A" => ["Gordon Banks", false], "B" => ["Lev Yachine", true], "C" => ["Dino Zoff", false], "D" => ["Peter Shilton", false]]],

            [2, 5, "Quel pays organise la Coupe du Monde 2026 ?",
             "medium", 8, "La Coupe du Monde 2026 sera organisée par les USA, Canada et Mexique.",
             ["A" => ["USA/Canada/Mexique", true], "B" => ["Australie", false], "C" => ["Japon/Corée", false], "D" => ["Angleterre", false]]],

            [2, 6, "Quel joueur détient le record de buts en sélection nationale ?",
             "hard", 8, "Cristiano Ronaldo avec le Portugal.",
             ["A" => ["Ali Daei", false], "B" => ["Ronaldo", true], "C" => ["Messi", false], "D" => ["Pelé", false]]],

            [2, 7, "Quelle est la dimension standard d'un but de football ?",
             "medium", 8, "Un but mesure 7,32m x 2,44m.",
             ["A" => ["7,32m x 2,44m", true], "B" => ["8m x 2,5m", false], "C" => ["7m x 2m", false], "D" => ["6,5m x 2,44m", false]]],

            [2, 8, "Quel club est surnommé 'Les Reds' ?",
             "easy", 8, "Liverpool FC est surnommé Les Reds.",
             ["A" => ["Manchester United", false], "B" => ["Arsenal", false], "C" => ["Liverpool", true], "D" => ["Bayern Munich", false]]],

            // ================== ROUND 3 : Le Défi (6 questions) ==================
            [3, 1, "En quelle année Zinédine Zidane a-t-il donné son coup de tête en finale ?",
             "medium", 12, "Le coup de tête de Zidane a eu lieu en finale 2006.",
             ["A" => ["2002", false], "B" => ["2006", true], "C" => ["2010", false], "D" => ["1998", false]]],

            [3, 2, "Quel est le record de buts de Pelé en carrière professionnelle ?",
             "hard", 12, "Pelé a marqué 1281 buts (matchs officiels et non officiels).",
             ["A" => ["1000", false], "B" => ["1100", false], "C" => ["1281", true], "D" => ["900", false]]],

            [3, 3, "Quel pays a accueilli la première Coupe du Monde féminine ?",
             "hard", 12, "La Chine a accueilli la première Coupe du Monde féminine en 1991.",
             ["A" => ["USA", false], "B" => ["Chine", true], "C" => ["Suède", false], "D" => ["Japon", false]]],

            [3, 4, "Combien de fois l'Allemagne a-t-elle remporté la Coupe du Monde ?",
             "medium", 12, "L'Allemagne a gagné 4 Coupes du Monde.",
             ["A" => ["3", false], "B" => ["4", true], "C" => ["5", false], "D" => ["2", false]]],

            [3, 5, "Quel est le plus grand stade de football au monde ?",
             "hard", 12, "Le Rungrado May Day en Corée du Nord (114 000 places).",
             ["A" => ["Camp Nou", false], "B" => ["Maracanã", false], "C" => ["Rungrado May Day", true], "D" => ["Wembley", false]]],

            [3, 6, "Quel entraîneur a remporté 3 Ligues des Champions consécutives ?",
             "hard", 12, "Zinédine Zidane avec le Real Madrid (2016-2018).",
             ["A" => ["Guardiola", false], "B" => ["Ancelotti", false], "C" => ["Zidane", true], "D" => ["Ferguson", false]]],

            // ================== ROUND 4 : La Finale Ultime (5 questions) ==================
            [4, 1, "Quel joueur a marqué le but 'Main de Dieu' en 1986 ?",
             "hard", 15, "Diego Maradona contre l'Angleterre en quart de finale.",
             ["A" => ["Pelé", false], "B" => ["Maradona", true], "C" => ["Zidane", false], "D" => ["Ronaldo", false]]],

            [4, 2, "En quelle année le VAR a-t-il été utilisé pour la première fois en Coupe du Monde ?",
             "hard", 15, "Le VAR a été introduit lors de la Coupe du Monde 2018 en Russie.",
             ["A" => ["2014", false], "B" => ["2018", true], "C" => ["2022", false], "D" => ["2010", false]]],

            [4, 3, "Quel club a réalisé le 'Triplé' européen le premier ?",
             "hard", 15, "Le Celtic Glasgow en 1967.",
             ["A" => ["Real Madrid", false], "B" => ["Ajax", false], "C" => ["Celtic Glasgow", true], "D" => ["Inter Milan", false]]],

            [4, 4, "Combien de Ballons d'Or Lionel Messi a-t-il remportés ?",
             "medium", 15, "Messi a remporté 8 Ballons d'Or.",
             ["A" => ["6", false], "B" => ["7", false], "C" => ["8", true], "D" => ["5", false]]],

            [4, 5, "Quel pays détient le record de participations en Coupe du Monde ?",
             "hard", 15, "Le Brésil a participé à toutes les éditions.",
             ["A" => ["Allemagne", false], "B" => ["Argentine", false], "C" => ["Italie", false], "D" => ["Brésil", true]]],
        ];

        $this->insertQuestions($quiz, $questions);
    }

    // =========================================================
    // CRÉER LES QUESTIONS CULTURE GÉNÉRALE (28 questions)
    // =========================================================
    private function createCultureQuestions(Quiz $quiz): void
    {
        $questions = [
            // ROUND 1 (9)
            [1, 1, "Quelle est la capitale de l'Australie ?",
             "easy", 15, "Canberra est la capitale, pas Sydney.",
             ["A" => ["Sydney", false], "B" => ["Melbourne", false], "C" => ["Canberra", true], "D" => ["Brisbane", false]]],

            [1, 2, "Combien y a-t-il de continents ?",
             "easy", 15, "Il y a 7 continents.",
             ["A" => ["5", false], "B" => ["6", false], "C" => ["7", true], "D" => ["8", false]]],

            [1, 3, "Qui a peint La Joconde ?",
             "easy", 15, "Léonard de Vinci a peint La Joconde.",
             ["A" => ["Michel-Ange", false], "B" => ["Léonard de Vinci", true], "C" => ["Raphaël", false], "D" => ["Botticelli", false]]],

            [1, 4, "Quel est le plus grand océan du monde ?",
             "easy", 15, "L'océan Pacifique est le plus grand.",
             ["A" => ["Atlantique", false], "B" => ["Indien", false], "C" => ["Pacifique", true], "D" => ["Arctique", false]]],

            [1, 5, "En quelle année l'homme a-t-il marché sur la Lune ?",
             "easy", 15, "Neil Armstrong en 1969.",
             ["A" => ["1965", false], "B" => ["1969", true], "C" => ["1972", false], "D" => ["1968", false]]],

            [1, 6, "Quel est l'élément chimique symbolisé par O ?",
             "easy", 15, "O est le symbole de l'oxygène.",
             ["A" => ["Or", false], "B" => ["Osmium", false], "C" => ["Oxygène", true], "D" => ["Oganesson", false]]],

            [1, 7, "Combien de côtés a un hexagone ?",
             "easy", 15, "Un hexagone a 6 côtés.",
             ["A" => ["5", false], "B" => ["6", true], "C" => ["7", false], "D" => ["8", false]]],

            [1, 8, "Quel est le plus long fleuve du monde ?",
             "medium", 15, "Le Nil avec environ 6 650 km.",
             ["A" => ["Amazone", false], "B" => ["Nil", true], "C" => ["Mississippi", false], "D" => ["Yangtsé", false]]],

            [1, 9, "Qui a écrit 'Les Misérables' ?",
             "easy", 15, "Victor Hugo a écrit Les Misérables.",
             ["A" => ["Zola", false], "B" => ["Hugo", true], "C" => ["Balzac", false], "D" => ["Flaubert", false]]],

            // ROUND 2 (8)
            [2, 1, "Quelle planète est la plus proche du Soleil ?",
             "easy", 8, "Mercure est la plus proche du Soleil.",
             ["A" => ["Vénus", false], "B" => ["Mercure", true], "C" => ["Mars", false], "D" => ["Terre", false]]],

            [2, 2, "Quel gaz les plantes absorbent-elles ?",
             "easy", 8, "Les plantes absorbent le CO2.",
             ["A" => ["Oxygène", false], "B" => ["Azote", false], "C" => ["CO2", true], "D" => ["Hydrogène", false]]],

            [2, 3, "Combien y a-t-il d'os dans le corps humain adulte ?",
             "medium", 8, "Le corps adulte a 206 os.",
             ["A" => ["186", false], "B" => ["206", true], "C" => ["226", false], "D" => ["256", false]]],

            [2, 4, "Quel pays a la plus grande superficie ?",
             "easy", 8, "La Russie avec 17,1 millions de km².",
             ["A" => ["Canada", false], "B" => ["Chine", false], "C" => ["USA", false], "D" => ["Russie", true]]],

            [2, 5, "Qui a inventé l'ampoule électrique ?",
             "medium", 8, "Thomas Edison a breveté l'ampoule.",
             ["A" => ["Tesla", false], "B" => ["Edison", true], "C" => ["Bell", false], "D" => ["Watt", false]]],

            [2, 6, "Quelle est la monnaie du Japon ?",
             "easy", 8, "Le Yen est la monnaie japonaise.",
             ["A" => ["Won", false], "B" => ["Yuan", false], "C" => ["Yen", true], "D" => ["Ringgit", false]]],

            [2, 7, "Quel est le plus petit pays du monde ?",
             "medium", 8, "Le Vatican avec 0,44 km².",
             ["A" => ["Monaco", false], "B" => ["Vatican", true], "C" => ["Nauru", false], "D" => ["Malte", false]]],

            [2, 8, "En quelle année a débuté la Seconde Guerre mondiale ?",
             "easy", 8, "La Seconde Guerre mondiale a débuté en 1939.",
             ["A" => ["1937", false], "B" => ["1938", false], "C" => ["1939", true], "D" => ["1940", false]]],

            // ROUND 3 (6)
            [3, 1, "Quel scientifique a formulé la théorie de la relativité ?",
             "medium", 12, "Albert Einstein en 1905 et 1915.",
             ["A" => ["Newton", false], "B" => ["Einstein", true], "C" => ["Hawking", false], "D" => ["Bohr", false]]],

            [3, 2, "Combien de symphonies Beethoven a-t-il composées ?",
             "hard", 12, "Beethoven a composé 9 symphonies.",
             ["A" => ["7", false], "B" => ["8", false], "C" => ["9", true], "D" => ["10", false]]],

            [3, 3, "Quel est le point le plus profond des océans ?",
             "hard", 12, "La fosse des Mariannes à 10 994 m.",
             ["A" => ["Fosse de Porto Rico", false], "B" => ["Fosse des Mariannes", true], "C" => ["Fosse de Java", false], "D" => ["Fosse des Tonga", false]]],

            [3, 4, "Qui a fondé Microsoft ?",
             "medium", 12, "Bill Gates et Paul Allen en 1975.",
             ["A" => ["Steve Jobs", false], "B" => ["Bill Gates", true], "C" => ["Jeff Bezos", false], "D" => ["Mark Zuckerberg", false]]],

            [3, 5, "Quel animal possède le plus long cou ?",
             "easy", 12, "La girafe possède le plus long cou.",
             ["A" => ["Autruche", false], "B" => ["Girafe", true], "C" => ["Chameau", false], "D" => ["Cygne", false]]],

            [3, 6, "Combien de dents un adulte a-t-il normalement ?",
             "medium", 12, "Un adulte a 32 dents.",
             ["A" => ["28", false], "B" => ["30", false], "C" => ["32", true], "D" => ["34", false]]],

            // ROUND 4 (5)
            [4, 1, "Quelle est la vitesse de la lumière ?",
             "hard", 15, "Environ 300 000 km/s.",
             ["A" => ["150 000 km/s", false], "B" => ["300 000 km/s", true], "C" => ["450 000 km/s", false], "D" => ["600 000 km/s", false]]],

            [4, 2, "Quel est le plus ancien empire de l'histoire ?",
             "hard", 15, "L'Empire d'Akkad fondé par Sargon vers 2334 av. J.-C.",
             ["A" => ["Empire romain", false], "B" => ["Empire d'Akkad", true], "C" => ["Empire égyptien", false], "D" => ["Empire perse", false]]],

            [4, 3, "Combien de faces a un icosaèdre ?",
             "hard", 15, "Un icosaèdre a 20 faces triangulaires.",
             ["A" => ["12", false], "B" => ["16", false], "C" => ["20", true], "D" => ["24", false]]],

            [4, 4, "Quel est le nom du premier satellite artificiel ?",
             "hard", 15, "Spoutnik 1 lancé par l'URSS en 1957.",
             ["A" => ["Explorer 1", false], "B" => ["Vostok 1", false], "C" => ["Spoutnik 1", true], "D" => ["Apollo 1", false]]],

            [4, 5, "Qui a découvert la pénicilline ?",
             "medium", 15, "Alexander Fleming en 1928.",
             ["A" => ["Pasteur", false], "B" => ["Fleming", true], "C" => ["Koch", false], "D" => ["Jenner", false]]],
        ];

        $this->insertQuestions($quiz, $questions);
    }

    // =========================================================
    // CRÉER QUELQUES QUESTIONS (quiz incomplet - brouillon)
    // =========================================================
    private function createPartialQuestions(Quiz $quiz): void
    {
        $questions = [
            [1, 1, "Quel est le symbole chimique de l'eau ?",
             "easy", 15, "H2O",
             ["A" => ["HO2", false], "B" => ["H2O", true], "C" => ["H3O", false], "D" => ["OH", false]]],

            [1, 2, "Combien de protons a l'hydrogène ?",
             "easy", 15, "L'hydrogène a 1 proton.",
             ["A" => ["0", false], "B" => ["1", true], "C" => ["2", false], "D" => ["3", false]]],

            [1, 3, "Quelle est la formule de l'énergie selon Einstein ?",
             "medium", 15, "E = mc²",
             ["A" => ["E = mv²", false], "B" => ["E = mc²", true], "C" => ["E = mc", false], "D" => ["E = m²c", false]]],
        ];

        $this->insertQuestions($quiz, $questions);
    }

    // =========================================================
    // INSÉRER LES QUESTIONS ET RÉPONSES
    // =========================================================
    private function insertQuestions(Quiz $quiz, array $questions): void
    {
        foreach ($questions as $qData) {
            [$round, $order, $text, $difficulty, $timer, $explanation, $answers] = $qData;

            $question = Question::create([
                'quiz_id'        => $quiz->id,
                'round_number'   => $round,
                'question_order' => $order,
                'question_text'  => $text,
                'media_type'     => 'none',
                'media_url'      => null,
                'difficulty'     => $difficulty,
                'timer_seconds'  => $timer,
                'explanation'    => $explanation,
            ]);

            foreach ($answers as $letter => $answerData) {
                [$answerText, $isCorrect] = $answerData;

                Answer::create([
                    'question_id' => $question->id,
                    'letter'      => $letter,
                    'answer_text' => $answerText,
                    'is_correct'  => $isCorrect,
                ]);
            }
        }
    }
}
10.5 - Commande Artisan de vérification santé
PHP

<?php
// app/Console/Commands/HealthCheck.php

namespace App\Console\Commands;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class HealthCheck extends Command
{
    protected $signature   = 'neurona:health';
    protected $description = 'Vérifier la santé du backend Neurona Arena';

    public function handle(): void
    {
        $this->info('🏥 NEURONA ARENA - Health Check');
        $this->newLine();

        // DB connexion
        try {
            DB::connection()->getPdo();
            $this->info('✅ Base de données : Connectée');
        } catch (\Exception $e) {
            $this->error('❌ Base de données : ' . $e->getMessage());
            return;
        }

        // Statistiques
        $this->table(
            ['Élément', 'Nombre'],
            [
                ['Utilisateurs',       User::count()],
                ['SuperAdmins',        User::where('role', 'superadmin')->count()],
                ['Users actifs',       User::where('role', 'user')->where('is_active', true)->count()],
                ['Catégories racines', Category::whereNull('parent_id')->count()],
                ['Sous-catégories',    Category::whereNotNull('parent_id')->count()],
                ['Quiz total',         Quiz::count()],
                ['Quiz publiés',       Quiz::where('status', 'published')->count()],
                ['Quiz brouillons',    Quiz::where('status', 'draft')->count()],
                ['Quiz publics',       Quiz::where('is_public', true)->count()],
                ['Quiz DeepSeek',      Quiz::where('source', 'deepseek')->count()],
                ['Quiz manuels',       Quiz::where('source', 'manual')->count()],
                ['Questions total',    Question::count()],
                ['Réponses total',     Answer::count()],
                ['Parties jouées',     Quiz::sum('play_count')],
            ]
        );

        $this->newLine();

        // Vérifier l'intégrité des données
        $this->info('🔍 Vérification intégrité...');

        // Questions sans 4 réponses
        $badQuestions = Question::select('questions.id', 'questions.quiz_id')
            ->leftJoin('answers', 'questions.id', '=', 'answers.question_id')
            ->groupBy('questions.id', 'questions.quiz_id')
            ->havingRaw('COUNT(answers.id) != 4')
            ->count();

        if ($badQuestions > 0) {
            $this->warn("⚠️  {$badQuestions} questions n'ont pas exactement 4 réponses");
        } else {
            $this->info('✅ Toutes les questions ont 4 réponses');
        }

        // Questions sans bonne réponse
        $noCorrect = Question::whereDoesntHave('answers', function ($q) {
            $q->where('is_correct', true);
        })->count();

        if ($noCorrect > 0) {
            $this->warn("⚠️  {$noCorrect} questions sans bonne réponse");
        } else {
            $this->info('✅ Toutes les questions ont une bonne réponse');
        }

        // Storage
        $this->newLine();
        $storageLink = public_path('storage');
        if (file_exists($storageLink)) {
            $this->info('✅ Lien storage : OK');
        } else {
            $this->warn('⚠️  Lien storage manquant → php artisan storage:link');
        }

        // DeepSeek
        $apiKey = config('deepseek.api_key');
        if (!empty($apiKey)) {
            $this->info('✅ DeepSeek API Key : Configurée');
        } else {
            $this->warn('⚠️  DeepSeek API Key : Non configurée');
        }

        // Quiz publiés prêts pour Neurona Arena
        $this->newLine();
        $this->info('📋 Quiz disponibles pour Neurona Arena :');

        $publishedQuizzes = Quiz::where('status', 'published')
            ->with(['category:id,name'])
            ->withCount('questions')
            ->get();

        if ($publishedQuizzes->isEmpty()) {
            $this->warn('   Aucun quiz publié');
        } else {
            $rows = $publishedQuizzes->map(fn($q) => [
                $q->quiz_id,
                $q->title,
                $q->category?->name ?? 'Général',
                $q->questions_count,
                $q->game_mode,
                $q->play_count,
            ])->toArray();

            $this->table(
                ['Quiz ID', 'Titre', 'Catégorie', 'Questions', 'Mode', 'Parties'],
                $rows
            );
        }

        $this->newLine();
        $this->info('✅ Health Check terminé');
    }
}
10.6 - Commande de nettoyage
PHP

<?php
// app/Console/Commands/CleanupData.php

namespace App\Console\Commands;

use App\Models\Quiz;
use App\Models\QuizShare;
use Illuminate\Console\Command;

class CleanupData extends Command
{
    protected $signature   = 'neurona:cleanup {--force}';
    protected $description = 'Nettoyer les données obsolètes';

    public function handle(): void
    {
        $this->info('🧹 Nettoyage des données...');

        // Partages expirés
        $expiredShares = QuizShare::where('expires_at', '<', now())
                                  ->where('is_active', true)
                                  ->count();

        if ($expiredShares > 0) {
            QuizShare::where('expires_at', '<', now())
                     ->where('is_active', true)
                     ->update(['is_active' => false]);

            $this->info("✅ {$expiredShares} partages expirés désactivés");
        }

        // Quiz brouillons vieux de plus de 90 jours
        $oldDrafts = Quiz::where('status', 'draft')
                         ->where('created_at', '<', now()->subDays(90))
                         ->count();

        if ($oldDrafts > 0 && $this->option('force')) {
            Quiz::where('status', 'draft')
                ->where('created_at', '<', now()->subDays(90))
                ->delete();
            $this->info("✅ {$oldDrafts} brouillons anciens supprimés");
        } elseif ($oldDrafts > 0) {
            $this->warn("⚠️  {$oldDrafts} brouillons > 90 jours (--force pour supprimer)");
        }

        $this->info('✅ Nettoyage terminé');
    }
}
10.7 - Exception Handler personnalisé
PHP

<?php
// bootstrap/app.php - Mise à jour avec gestion des exceptions API

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use App\Http\Middleware\IsSuperAdmin;
use App\Http\Middleware\IsActiveUser;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->alias([
            'superadmin'  => IsSuperAdmin::class,
            'active.user' => IsActiveUser::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {

        // 401 - Non authentifié
        $exceptions->render(function (AuthenticationException $e, $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Non authentifié. Veuillez vous connecter.',
                    'code'    => 'UNAUTHENTICATED',
                ], 401);
            }
        });

        // 403 - Accès refusé
        $exceptions->render(function (AccessDeniedHttpException $e, $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => $e->getMessage() ?: 'Accès refusé.',
                    'code'    => 'FORBIDDEN',
                ], 403);
            }
        });

        // 404 - Non trouvé
        $exceptions->render(function (NotFoundHttpException $e, $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Ressource introuvable.',
                    'code'    => 'NOT_FOUND',
                ], 404);
            }
        });

        // 422 - Validation
        $exceptions->render(function (ValidationException $e, $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Erreur de validation.',
                    'errors'  => $e->errors(),
                    'code'    => 'VALIDATION_ERROR',
                ], 422);
            }
        });
    })->create();
10.8 - Lancer tout
Bash

# 1. Repartir de zéro avec les seeds
php artisan migrate:fresh --seed

# 2. Vérifier la santé
php artisan neurona:health

# 3. Tester DeepSeek
php artisan deepseek:test

# 4. Storage link
php artisan storage:link

# 5. Vider tous les caches
php artisan config:clear
php artisan cache:clear
php artisan route:clear

# 6. Lancer le serveur
php artisan serve
10.9 - Tests Postman - Scénario complet
Bash

# =====================================================
# SCÉNARIO COMPLET DE TEST
# =====================================================

# 1. LOGIN SuperAdmin
POST http://127.0.0.1:8000/api/v1/login
Body: {"email":"superadmin@neurona-arena.com","password":"NeuronaAdmin@2025!"}
# → token

# 2. LOGIN User normal
POST http://127.0.0.1:8000/api/v1/login
Body: {"email":"jean@test.com","password":"password123"}
# → token

# 3. Dashboard user
GET http://127.0.0.1:8000/api/v1/dashboard
Authorization: Bearer {user_token}

# 4. Mes quiz
GET http://127.0.0.1:8000/api/v1/dashboard/quizzes
Authorization: Bearer {user_token}

# 5. Catégories
GET http://127.0.0.1:8000/api/v1/categories

# 6. Bibliothèque publique
GET http://127.0.0.1:8000/api/v1/library
GET http://127.0.0.1:8000/api/v1/library/popular
GET http://127.0.0.1:8000/api/v1/library/categories

# 7. Vérifier un quiz_id
GET http://127.0.0.1:8000/api/v1/game/{QUIZ_ID}/check

# 8. ⭐ Récupérer le JSON complet (Neurona Arena)
GET http://127.0.0.1:8000/api/v1/game/{QUIZ_ID}

# 9. Générer un quiz via DeepSeek
POST http://127.0.0.1:8000/api/v1/generate-quiz
Authorization: Bearer {token}
Body: {
    "game_mode":"3_players",
    "category_id":2,
    "subcategory_id":10,
    "language":"fr",
    "difficulty":"mixed"
}

# 10. Publier le quiz généré
PATCH http://127.0.0.1:8000/api/v1/quizzes/{NEW_QUIZ_ID}/publish
Authorization: Bearer {token}

# 11. Partager le quiz
POST http://127.0.0.1:8000/api/v1/quizzes/{QUIZ_ID}/share
Authorization: Bearer {token}
Body: {"permission":"duplicate","max_uses":10}

# 12. Admin - voir tous les users
GET http://127.0.0.1:8000/api/v1/admin/dashboard
Authorization: Bearer {admin_token}

# 13. Admin - voir tous les quiz
GET http://127.0.0.1:8000/api/v1/admin/quizzes
Authorization: Bearer {admin_token}

# 14. User inactif (doit échouer)
POST http://127.0.0.1:8000/api/v1/login
Body: {"email":"inactif@test.com","password":"password123"}
# → 403 Compte désactivé
10.10 - Structure finale du projet
text

neurona-arena-backend/
├── app/
│   ├── Console/Commands/
│   │   ├── CleanupData.php
│   │   ├── HealthCheck.php
│   │   └── TestDeepSeek.php
│   ├── Http/
│   │   ├── Controllers/Api/
│   │   │   ├── AnswerController.php
│   │   │   ├── AuthController.php
│   │   │   ├── CategoryController.php
│   │   │   ├── DeepSeekController.php
│   │   │   ├── GameController.php
│   │   │   ├── MediaController.php
│   │   │   ├── PublicQuizController.php
│   │   │   ├── QuestionController.php
│   │   │   ├── QuizController.php
│   │   │   ├── ShareController.php
│   │   │   ├── SuperAdminController.php
│   │   │   └── UserDashboardController.php
│   │   ├── Middleware/
│   │   │   ├── IsActiveUser.php
│   │   │   └── IsSuperAdmin.php
│   │   └── Requests/Auth/
│   │       ├── LoginRequest.php
│   │       └── RegisterRequest.php
│   ├── Models/
│   │   ├── Answer.php
│   │   ├── Category.php
│   │   ├── Question.php
│   │   ├── Quiz.php
│   │   ├── QuizShare.php
│   │   └── User.php
│   ├── Providers/
│   │   └── AppServiceProvider.php
│   └── Services/
│       ├── DeepSeekService.php
│       └── MediaService.php
├── bootstrap/
│   └── app.php
├── config/
│   ├── deepseek.php
│   └── media.php
├── database/
│   ├── migrations/
│   │   ├── 0001_create_users_table.php
│   │   ├── 2024_create_categories_table.php
│   │   ├── 2024_create_quizzes_table.php
│   │   ├── 2024_create_questions_table.php
│   │   ├── 2024_create_answers_table.php
│   │   └── 2024_create_quiz_shares_table.php
│   └── seeders/
│       ├── CategorySeeder.php
│       ├── DatabaseSeeder.php
│       ├── SuperAdminSeeder.php
│       ├── TestQuizSeeder.php
│       └── TestUsersSeeder.php
├── routes/
│   └── api.php
└── storage/app/public/
    └── questions/
        ├── images/
        └── audio/
✅ RÉCAPITULATIF COMPLET BACKEND LARAVEL
Étape	Élément	Status
1	Setup + Migrations (6 tables)	✅
2	Modèles Eloquent + Relations	✅
3	Auth Sanctum + SuperAdmin + Middleware	✅
4	CategoryController + QuizController	✅
5	QuestionController + AnswerController	✅
6	MediaController (images + audio)	✅
7	DeepSeek génération automatique	✅
8	GameController - Export JSON Neurona Arena	✅
9	Partage + Bibliothèque publique	✅
10	Seeds + Tests + Commandes + Finition	✅
🎉 BACKEND LARAVEL TERMINÉ !
text

✅ 12 Controllers API
✅ 6 Modèles Eloquent
✅ 6 Migrations
✅ 2 Services (DeepSeek + Media)
✅ 2 Middlewares (SuperAdmin + ActiveUser)
✅ 3 Commandes Artisan
✅ 4 Seeders
✅ 40+ endpoints API
✅ Gestion erreurs personnalisée
✅ Système de partage complet
✅ Bibliothèque publique
📋 PROCHAINE PHASE
text

PHASE 2 : Frontend Flutter Quiz Creator (10 étapes)
├── Étape 11 : Setup projet Flutter, GetX, routing, thème
├── Étape 12 : Écrans auth (login/register) responsive
├── Étape 13 : Dashboard et liste des quiz
├── ...
└── Étape 20 : Responsive Web + finitions
Voulez-vous commencer la Phase 2 - Étape 11/30 : Setup du projet Flutter Quiz Creator ?





ETAPE 10


Max


ÉTAPE 9/10 - Système de Partage + Quiz Publics + Bibliothèque
9.1 - Migration quiz_shares (Partage de quiz entre utilisateurs)
PHP

<?php
// database/migrations/2024_01_01_000005_create_quiz_shares_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_shares', function (Blueprint $table) {
            $table->id();

            // Quiz partagé
            $table->unsignedBigInteger('quiz_id');
            $table->foreign('quiz_id')
                  ->references('id')
                  ->on('quizzes')
                  ->onDelete('cascade');

            // Qui partage
            $table->unsignedBigInteger('shared_by');
            $table->foreign('shared_by')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            // À qui (nullable = lien public)
            $table->unsignedBigInteger('shared_to')->nullable();
            $table->foreign('shared_to')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            // Code de partage unique 8 caractères
            $table->string('share_code', 8)->unique();

            // Permissions
            $table->enum('permission', ['play', 'duplicate', 'edit'])
                  ->default('play')
                  ->comment('play=jouer seulement, duplicate=peut copier, edit=peut modifier');

            // Limites
            $table->integer('max_uses')
                  ->nullable()
                  ->comment('NULL = illimité');
            $table->integer('use_count')->default(0);

            // Expiration
            $table->timestamp('expires_at')->nullable();

            $table->boolean('is_active')->default(true);

            $table->timestamps();

            $table->index('share_code');
            $table->index(['quiz_id', 'is_active']);
            $table->index('shared_to');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_shares');
    }
};
Bash

php artisan migrate
9.2 - Modèle QuizShare
PHP

<?php
// app/Models/QuizShare.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class QuizShare extends Model
{
    protected $fillable = [
        'quiz_id',
        'shared_by',
        'shared_to',
        'share_code',
        'permission',
        'max_uses',
        'use_count',
        'expires_at',
        'is_active',
    ];

    protected $casts = [
        'is_active'  => 'boolean',
        'max_uses'   => 'integer',
        'use_count'  => 'integer',
        'expires_at' => 'datetime',
    ];

    // =========================================================
    // BOOT : générer share_code automatiquement
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (QuizShare $share) {
            if (empty($share->share_code)) {
                $share->share_code = self::generateShareCode();
            }
        });
    }

    // =========================================================
    // GÉNÉRER UN CODE DE PARTAGE UNIQUE 8 CARACTÈRES
    // =========================================================
    public static function generateShareCode(): string
    {
        $chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

        do {
            $code = '';
            for ($i = 0; $i < 8; $i++) {
                $code .= $chars[random_int(0, strlen($chars) - 1)];
            }
        } while (self::where('share_code', $code)->exists());

        return $code;
    }

    // =========================================================
    // RELATIONS
    // =========================================================

    public function quiz(): BelongsTo
    {
        return $this->belongsTo(Quiz::class);
    }

    public function sharedByUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'shared_by');
    }

    public function sharedToUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'shared_to');
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeValid($query)
    {
        return $query->active()
                     ->where(function ($q) {
                         $q->whereNull('expires_at')
                           ->orWhere('expires_at', '>', now());
                     })
                     ->where(function ($q) {
                         $q->whereNull('max_uses')
                           ->orWhereRaw('use_count < max_uses');
                     });
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    public function getIsExpiredAttribute(): bool
    {
        if (is_null($this->expires_at)) {
            return false;
        }
        return $this->expires_at->isPast();
    }

    public function getIsMaxedAttribute(): bool
    {
        if (is_null($this->max_uses)) {
            return false;
        }
        return $this->use_count >= $this->max_uses;
    }

    public function getIsValidAttribute(): bool
    {
        return $this->is_active
            && !$this->is_expired
            && !$this->is_maxed;
    }

    public function getRemainingUsesAttribute(): ?int
    {
        if (is_null($this->max_uses)) {
            return null; // Illimité
        }
        return max(0, $this->max_uses - $this->use_count);
    }

    // =========================================================
    // MÉTHODES
    // =========================================================

    public function incrementUseCount(): void
    {
        $this->increment('use_count');
    }

    public function deactivate(): void
    {
        $this->update(['is_active' => false]);
    }
}
9.3 - Mise à jour Modèle Quiz (relation shares)
PHP

<?php
// app/Models/Quiz.php
// AJOUTER ces relations dans le modèle Quiz existant

use App\Models\QuizShare;

// Dans la classe Quiz, ajouter :

    /**
     * Partages de ce quiz
     */
    public function shares(): HasMany
    {
        return $this->hasMany(QuizShare::class);
    }

    /**
     * Partages actifs et valides
     */
    public function activeShares(): HasMany
    {
        return $this->hasMany(QuizShare::class)
                    ->where('is_active', true)
                    ->where(function ($q) {
                        $q->whereNull('expires_at')
                          ->orWhere('expires_at', '>', now());
                    });
    }
9.4 - ShareController
PHP

<?php
// app/Http/Controllers/Api/ShareController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\QuizShare;
use App\Models\Answer;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShareController extends Controller
{
    // =========================================================
    // CRÉER UN LIEN DE PARTAGE
    // POST /api/v1/quizzes/{quiz}/share
    // =========================================================
    public function createShare(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Le quiz doit être publié
        if ($quiz->status !== 'published') {
            return response()->json([
                'success' => false,
                'message' => 'Le quiz doit être publié avant de pouvoir être partagé.',
            ], 422);
        }

        $validated = $request->validate([
            'permission'  => 'nullable|in:play,duplicate,edit',
            'max_uses'    => 'nullable|integer|min:1|max:1000',
            'expires_in'  => 'nullable|integer|min:1|max:365',
            'shared_to_email' => 'nullable|email|exists:users,email',
        ], [
            'permission.in'         => 'Permission invalide : play, duplicate ou edit.',
            'max_uses.min'          => 'Minimum 1 utilisation.',
            'expires_in.max'        => 'Maximum 365 jours.',
            'shared_to_email.exists'=> 'Cet utilisateur n\'existe pas.',
        ]);

        // Chercher l'utilisateur cible si email fourni
        $sharedTo = null;
        if (!empty($validated['shared_to_email'])) {
            $sharedTo = \App\Models\User::where(
                'email',
                $validated['shared_to_email']
            )->first();
        }

        // Calculer expiration
        $expiresAt = null;
        if (!empty($validated['expires_in'])) {
            $expiresAt = now()->addDays($validated['expires_in']);
        }

        $share = QuizShare::create([
            'quiz_id'    => $quiz->id,
            'shared_by'  => $request->user()->id,
            'shared_to'  => $sharedTo?->id,
            'permission' => $validated['permission'] ?? 'play',
            'max_uses'   => $validated['max_uses'] ?? null,
            'expires_at' => $expiresAt,
        ]);

        $shareUrl = config('app.url') . '/api/v1/shared/' . $share->share_code;

        return response()->json([
            'success' => true,
            'message' => 'Lien de partage créé !',
            'data'    => [
                'share_code'   => $share->share_code,
                'share_url'    => $shareUrl,
                'quiz_id'      => $quiz->quiz_id,
                'permission'   => $share->permission,
                'max_uses'     => $share->max_uses,
                'expires_at'   => $share->expires_at?->toIso8601String(),
                'shared_to'    => $sharedTo
                    ? ['id' => $sharedTo->id, 'name' => $sharedTo->name]
                    : null,
            ],
        ], 201);
    }

    // =========================================================
    // ACCÉDER À UN QUIZ VIA SHARE CODE
    // GET /api/v1/shared/{shareCode}
    // =========================================================
    public function accessShare(string $shareCode): JsonResponse
    {
        $share = QuizShare::where('share_code', strtoupper(trim($shareCode)))
                          ->with([
                              'quiz' => function ($q) {
                                  $q->with([
                                      'category:id,name,icon,color',
                                      'subcategory:id,name',
                                  ]);
                              },
                              'sharedByUser:id,name',
                          ])
                          ->first();

        if (!$share) {
            return response()->json([
                'success' => false,
                'message' => 'Code de partage invalide.',
            ], 404);
        }

        // Vérifier validité
        if (!$share->is_valid) {
            $reason = '';
            if (!$share->is_active)  $reason = 'Ce partage a été désactivé.';
            if ($share->is_expired)  $reason = 'Ce partage a expiré.';
            if ($share->is_maxed)    $reason = 'Nombre maximum d\'utilisations atteint.';

            return response()->json([
                'success' => false,
                'message' => $reason,
            ], 410);
        }

        $quiz = $share->quiz;

        if (!$quiz || $quiz->status !== 'published') {
            return response()->json([
                'success' => false,
                'message' => 'Ce quiz n\'est plus disponible.',
            ], 404);
        }

        // Incrémenter le compteur d'utilisations
        $share->incrementUseCount();

        return response()->json([
            'success' => true,
            'data'    => [
                'share_info' => [
                    'share_code'     => $share->share_code,
                    'permission'     => $share->permission,
                    'shared_by'      => $share->sharedByUser?->name ?? 'Anonyme',
                    'remaining_uses' => $share->remaining_uses,
                    'expires_at'     => $share->expires_at?->toIso8601String(),
                ],
                'quiz' => [
                    'quiz_id'     => $quiz->quiz_id,
                    'title'       => $quiz->title,
                    'description' => $quiz->description,
                    'category'    => $quiz->category?->name ?? 'Culture Générale',
                    'subcategory' => $quiz->subcategory?->name,
                    'difficulty'  => $quiz->difficulty,
                    'game_mode'   => $quiz->game_mode,
                    'language'    => $quiz->language,
                    'play_count'  => $quiz->play_count,
                    'question_count' => $quiz->questions()->count(),
                ],
            ],
        ]);
    }

    // =========================================================
    // DUPLIQUER UN QUIZ VIA SHARE CODE
    // POST /api/v1/shared/{shareCode}/duplicate
    // =========================================================
    public function duplicateFromShare(
        Request $request,
        string  $shareCode
    ): JsonResponse {
        $share = QuizShare::where('share_code', strtoupper(trim($shareCode)))
                          ->first();

        if (!$share || !$share->is_valid) {
            return response()->json([
                'success' => false,
                'message' => 'Code de partage invalide ou expiré.',
            ], 404);
        }

        // Vérifier la permission
        if (!in_array($share->permission, ['duplicate', 'edit'])) {
            return response()->json([
                'success' => false,
                'message' => 'Ce partage ne permet pas la duplication.',
            ], 403);
        }

        $originalQuiz = $share->quiz;

        if (!$originalQuiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz original introuvable.',
            ], 404);
        }

        DB::beginTransaction();
        try {
            // Créer la copie
            $newQuiz = Quiz::create([
                'title'          => $originalQuiz->title . ' (copie)',
                'description'    => $originalQuiz->description,
                'user_id'        => $request->user()->id,
                'category_id'    => $originalQuiz->category_id,
                'subcategory_id' => $originalQuiz->subcategory_id,
                'language'       => $originalQuiz->language,
                'difficulty'     => $originalQuiz->difficulty,
                'game_mode'      => $originalQuiz->game_mode,
                'is_public'      => false,
                'source'         => $originalQuiz->source,
                'status'         => 'draft',
            ]);

            // Copier toutes les questions et réponses
            foreach ($originalQuiz->questions()->with('answers')->get() as $q) {
                $newQuestion = Question::create([
                    'quiz_id'        => $newQuiz->id,
                    'round_number'   => $q->round_number,
                    'question_order' => $q->question_order,
                    'question_text'  => $q->question_text,
                    'media_type'     => $q->media_type,
                    'media_url'      => $q->media_url,
                    'difficulty'     => $q->difficulty,
                    'timer_seconds'  => $q->timer_seconds,
                    'explanation'    => $q->explanation,
                ]);

                foreach ($q->answers as $a) {
                    Answer::create([
                        'question_id' => $newQuestion->id,
                        'letter'      => $a->letter,
                        'answer_text' => $a->answer_text,
                        'is_correct'  => $a->is_correct,
                    ]);
                }
            }

            DB::commit();

            $share->incrementUseCount();

            return response()->json([
                'success' => true,
                'message' => 'Quiz dupliqué avec succès !',
                'data'    => [
                    'quiz_id'         => $newQuiz->quiz_id,
                    'title'           => $newQuiz->title,
                    'status'          => $newQuiz->status,
                    'questions_count' => $newQuiz->questions()->count(),
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // LISTER MES PARTAGES
    // GET /api/v1/my-shares
    // =========================================================
    public function myShares(Request $request): JsonResponse
    {
        $shares = QuizShare::where('shared_by', $request->user()->id)
            ->with([
                'quiz:id,quiz_id,title,status,play_count',
                'sharedToUser:id,name,email',
            ])
            ->latest()
            ->paginate($request->per_page ?? 10);

        $shares->getCollection()->transform(function ($share) {
            return [
                'id'             => $share->id,
                'share_code'     => $share->share_code,
                'permission'     => $share->permission,
                'max_uses'       => $share->max_uses,
                'use_count'      => $share->use_count,
                'remaining_uses' => $share->remaining_uses,
                'expires_at'     => $share->expires_at?->toIso8601String(),
                'is_active'      => $share->is_active,
                'is_valid'       => $share->is_valid,
                'is_expired'     => $share->is_expired,
                'quiz'           => $share->quiz
                    ? [
                        'quiz_id'    => $share->quiz->quiz_id,
                        'title'      => $share->quiz->title,
                        'status'     => $share->quiz->status,
                        'play_count' => $share->quiz->play_count,
                    ]
                    : null,
                'shared_to'      => $share->sharedToUser
                    ? [
                        'name'  => $share->sharedToUser->name,
                        'email' => $share->sharedToUser->email,
                    ]
                    : 'Public',
                'created_at'     => $share->created_at->toIso8601String(),
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => $shares,
        ]);
    }

    // =========================================================
    // LISTER LES QUIZ PARTAGÉS AVEC MOI
    // GET /api/v1/shared-with-me
    // =========================================================
    public function sharedWithMe(Request $request): JsonResponse
    {
        $shares = QuizShare::where('shared_to', $request->user()->id)
            ->valid()
            ->with([
                'quiz' => function ($q) {
                    $q->with([
                        'category:id,name,icon,color',
                        'subcategory:id,name',
                    ])->withCount('questions');
                },
                'sharedByUser:id,name',
            ])
            ->latest()
            ->paginate($request->per_page ?? 10);

        $shares->getCollection()->transform(function ($share) {
            return [
                'share_code' => $share->share_code,
                'permission' => $share->permission,
                'shared_by'  => $share->sharedByUser?->name ?? 'Anonyme',
                'expires_at' => $share->expires_at?->toIso8601String(),
                'quiz'       => $share->quiz
                    ? [
                        'quiz_id'        => $share->quiz->quiz_id,
                        'title'          => $share->quiz->title,
                        'category'       => $share->quiz->category?->name,
                        'subcategory'    => $share->quiz->subcategory?->name,
                        'difficulty'     => $share->quiz->difficulty,
                        'game_mode'      => $share->quiz->game_mode,
                        'question_count' => $share->quiz->questions_count,
                    ]
                    : null,
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => $shares,
        ]);
    }

    // =========================================================
    // DÉSACTIVER UN PARTAGE
    // DELETE /api/v1/shares/{shareCode}
    // =========================================================
    public function deleteShare(Request $request, string $shareCode): JsonResponse
    {
        $share = QuizShare::where('share_code', strtoupper(trim($shareCode)))
                          ->first();

        if (!$share) {
            return response()->json([
                'success' => false,
                'message' => 'Code de partage introuvable.',
            ], 404);
        }

        // Seul le propriétaire ou superadmin peut supprimer
        if ($share->shared_by !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $share->deactivate();

        return response()->json([
            'success' => true,
            'message' => 'Partage désactivé.',
        ]);
    }
}
9.5 - PublicQuizController (Bibliothèque publique)
PHP

<?php
// app/Http/Controllers/Api/PublicQuizController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicQuizController extends Controller
{
    // =========================================================
    // BIBLIOTHÈQUE DE QUIZ PUBLICS
    // GET /api/v1/library
    // =========================================================
    public function library(Request $request): JsonResponse
    {
        $query = Quiz::where('is_public', true)
                     ->where('status', 'published')
                     ->with([
                         'user:id,name',
                         'category:id,name,icon,color',
                         'subcategory:id,name',
                     ])
                     ->withCount('questions');

        // Filtre par catégorie
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Filtre par sous-catégorie
        if ($request->subcategory_id) {
            $query->where('subcategory_id', $request->subcategory_id);
        }

        // Filtre par difficulté
        if ($request->difficulty) {
            $query->where('difficulty', $request->difficulty);
        }

        // Filtre par mode de jeu
        if ($request->game_mode) {
            $query->whereIn('game_mode', [$request->game_mode, 'all']);
        }

        // Filtre par langue
        if ($request->language) {
            $query->where('language', $request->language);
        }

        // Recherche par titre
        if ($request->search) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        // Tri
        $sortBy = match ($request->sort_by) {
            'popular' => 'play_count',
            'newest'  => 'created_at',
            'title'   => 'title',
            default   => 'play_count',
        };
        $sortDir = $request->sort_dir === 'asc' ? 'asc' : 'desc';

        $quizzes = $query->orderBy($sortBy, $sortDir)
                         ->paginate($request->per_page ?? 12);

        // Transformer les résultats
        $quizzes->getCollection()->transform(function ($quiz) {
            return [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'description'    => $quiz->description,
                'author'         => $quiz->user?->name ?? 'Anonyme',
                'category'       => $quiz->category
                    ? [
                        'name'  => $quiz->category->name,
                        'icon'  => $quiz->category->icon,
                        'color' => $quiz->category->color,
                    ]
                    : null,
                'subcategory'    => $quiz->subcategory?->name,
                'difficulty'     => $quiz->difficulty,
                'game_mode'      => $quiz->game_mode,
                'language'       => $quiz->language,
                'question_count' => $quiz->questions_count,
                'play_count'     => $quiz->play_count,
                'created_at'     => $quiz->created_at->toIso8601String(),
            ];
        });

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // CATÉGORIES AVEC COMPTEUR DE QUIZ
    // GET /api/v1/library/categories
    // =========================================================
    public function categories(): JsonResponse
    {
        $categories = Category::whereNull('parent_id')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->with(['children' => function ($q) {
                $q->where('is_active', true)
                  ->orderBy('sort_order')
                  ->orderBy('name')
                  ->withCount([
                      'quizzesAsSubcategory as quiz_count' => function ($q) {
                          $q->where('is_public', true)
                            ->where('status', 'published');
                      }
                  ]);
            }])
            ->withCount([
                'quizzes as quiz_count' => function ($q) {
                    $q->where('is_public', true)
                      ->where('status', 'published');
                }
            ])
            ->get()
            ->map(function ($cat) {
                // Total = quiz de la catégorie + quiz de ses sous-catégories
                $childrenCount = $cat->children->sum('quiz_count');

                return [
                    'id'          => $cat->id,
                    'name'        => $cat->name,
                    'slug'        => $cat->slug,
                    'icon'        => $cat->icon,
                    'color'       => $cat->color,
                    'quiz_count'  => $cat->quiz_count + $childrenCount,
                    'children'    => $cat->children->map(fn($sub) => [
                        'id'         => $sub->id,
                        'name'       => $sub->name,
                        'slug'       => $sub->slug,
                        'icon'       => $sub->icon,
                        'quiz_count' => $sub->quiz_count,
                    ]),
                ];
            });

        return response()->json([
            'success' => true,
            'data'    => $categories,
        ]);
    }

    // =========================================================
    // QUIZ POPULAIRES (TOP 10)
    // GET /api/v1/library/popular
    // =========================================================
    public function popular(): JsonResponse
    {
        $quizzes = Quiz::where('is_public', true)
            ->where('status', 'published')
            ->with([
                'user:id,name',
                'category:id,name,icon,color',
                'subcategory:id,name',
            ])
            ->withCount('questions')
            ->orderByDesc('play_count')
            ->take(10)
            ->get()
            ->map(fn($quiz) => [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'author'         => $quiz->user?->name,
                'category'       => $quiz->category?->name,
                'difficulty'     => $quiz->difficulty,
                'question_count' => $quiz->questions_count,
                'play_count'     => $quiz->play_count,
            ]);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // QUIZ RÉCENTS
    // GET /api/v1/library/recent
    // =========================================================
    public function recent(): JsonResponse
    {
        $quizzes = Quiz::where('is_public', true)
            ->where('status', 'published')
            ->with([
                'user:id,name',
                'category:id,name,icon,color',
                'subcategory:id,name',
            ])
            ->withCount('questions')
            ->latest()
            ->take(10)
            ->get()
            ->map(fn($quiz) => [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'author'         => $quiz->user?->name,
                'category'       => $quiz->category?->name,
                'difficulty'     => $quiz->difficulty,
                'question_count' => $quiz->questions_count,
                'play_count'     => $quiz->play_count,
                'created_at'     => $quiz->created_at->toIso8601String(),
            ]);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }
}
9.6 - Routes API complètes
PHP

<?php
// routes/api.php - Ajouter les nouvelles routes

use App\Http\Controllers\Api\ShareController;
use App\Http\Controllers\Api\PublicQuizController;

Route::prefix('v1')->group(function () {

    // =========================================================
    // ROUTES PUBLIQUES
    // =========================================================

    // Auth
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);

    // ⭐ Game endpoint (Neurona Arena)
    Route::get('/game/{quizId}',       [GameController::class, 'getByCode']);
    Route::get('/game/{quizId}/check', [GameController::class, 'checkCode']);

    // Catégories publiques
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{category}/subcategories',
               [CategoryController::class, 'subcategories']);

    // Bibliothèque publique
    Route::prefix('library')->group(function () {
        Route::get('/',            [PublicQuizController::class, 'library']);
        Route::get('/categories',  [PublicQuizController::class, 'categories']);
        Route::get('/popular',     [PublicQuizController::class, 'popular']);
        Route::get('/recent',      [PublicQuizController::class, 'recent']);
    });

    // Accéder à un quiz partagé (public)
    Route::get('/shared/{shareCode}', [ShareController::class, 'accessShare']);

    // =========================================================
    // ROUTES AUTHENTIFIÉES
    // =========================================================
    Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

        // Auth
        Route::post('/logout',      [AuthController::class, 'logout']);
        Route::get('/user',         [AuthController::class, 'user']);
        Route::put('/user/profile', [AuthController::class, 'updateProfile']);

        // Dashboard
        Route::get('/dashboard',         [UserDashboardController::class, 'index']);
        Route::get('/dashboard/quizzes', [UserDashboardController::class, 'myQuizzes']);

        // Quiz CRUD
        Route::apiResource('/quizzes', QuizController::class);
        Route::get('/quizzes/{quiz}/export',      [QuizController::class, 'exportJson']);
        Route::post('/quizzes/{quiz}/duplicate',   [QuizController::class, 'duplicate']);
        Route::patch('/quizzes/{quiz}/publish',    [QuizController::class, 'publish']);

        // Questions
        Route::get('/quizzes/{quiz}/questions',
                   [QuestionController::class, 'index']);
        Route::post('/quizzes/{quiz}/questions',
                    [QuestionController::class, 'store']);
        Route::get('/quizzes/{quiz}/questions/{question}',
                   [QuestionController::class, 'show']);
        Route::put('/quizzes/{quiz}/questions/{question}',
                   [QuestionController::class, 'update']);
        Route::delete('/quizzes/{quiz}/questions/{question}',
                      [QuestionController::class, 'destroy']);
        Route::post('/quizzes/{quiz}/questions/reorder',
                    [QuestionController::class, 'reorder']);
        Route::patch('/quizzes/{quiz}/questions/{question}/move',
                     [QuestionController::class, 'moveToRound']);

        // Réponses
        Route::post('/questions/{question}/answers',
                    [AnswerController::class, 'storeAll']);
        Route::put('/answers/{answer}',
                   [AnswerController::class, 'update']);
        Route::patch('/answers/{answer}/text',
                     [AnswerController::class, 'updateText']);
        Route::patch('/answers/{answer}/set-correct',
                     [AnswerController::class, 'setCorrect']);
        Route::delete('/answers/{answer}',
                      [AnswerController::class, 'destroy']);

        // DeepSeek
        Route::post('/generate-quiz',
                    [DeepSeekController::class, 'generateQuiz']);
        Route::post('/quizzes/{quiz}/regenerate-round',
                    [DeepSeekController::class, 'regenerateRound']);
        Route::get('/deepseek/test',
                   [DeepSeekController::class, 'testConnection']);
        Route::post('/deepseek/preview-prompt',
                    [DeepSeekController::class, 'previewPrompt']);

        // Médias
        Route::post('/upload/image',   [MediaController::class, 'uploadImage']);
        Route::post('/upload/audio',   [MediaController::class, 'uploadAudio']);
        Route::post('/upload/replace', [MediaController::class, 'replaceMedia']);
        Route::delete('/upload',       [MediaController::class, 'deleteMedia']);
        Route::get('/quizzes/{quiz}/media',
                   [MediaController::class, 'listQuizMedia']);

        // Partage
        Route::post('/quizzes/{quiz}/share',
                    [ShareController::class, 'createShare']);
        Route::get('/my-shares',
                   [ShareController::class, 'myShares']);
        Route::get('/shared-with-me',
                   [ShareController::class, 'sharedWithMe']);
        Route::delete('/shares/{shareCode}',
                      [ShareController::class, 'deleteShare']);
        Route::post('/shared/{shareCode}/duplicate',
                    [ShareController::class, 'duplicateFromShare']);

        // Catégories (lecture)
        Route::get('/categories/{category}',
                   [CategoryController::class, 'show']);

        // =====================================================
        // SUPERADMIN
        // =====================================================
        Route::middleware('superadmin')->prefix('admin')->group(function () {

            Route::get('/dashboard',
                       [SuperAdminController::class, 'dashboard']);

            Route::get('/users',
                       [SuperAdminController::class, 'listUsers']);
            Route::get('/users/{user}',
                       [SuperAdminController::class, 'showUser']);
            Route::put('/users/{user}',
                       [SuperAdminController::class, 'updateUser']);
            Route::delete('/users/{user}',
                          [SuperAdminController::class, 'deleteUser']);
            Route::patch('/users/{user}/toggle',
                         [SuperAdminController::class, 'toggleUserStatus']);

            Route::get('/quizzes',
                       [SuperAdminController::class, 'listAllQuizzes']);
            Route::put('/quizzes/{quiz}',
                       [SuperAdminController::class, 'updateQuiz']);
            Route::delete('/quizzes/{quiz}',
                          [SuperAdminController::class, 'deleteQuiz']);

            Route::post('/categories',
                        [CategoryController::class, 'store']);
            Route::put('/categories/{category}',
                       [CategoryController::class, 'update']);
            Route::delete('/categories/{category}',
                          [CategoryController::class, 'destroy']);
        });
    });
});
9.7 - Test Postman
Bash

# =====================================================
# FLUX COMPLET DE PARTAGE
# =====================================================

# 1. PUBLIER un quiz d'abord
PATCH http://127.0.0.1:8000/api/v1/quizzes/NASP3847KM5R/publish
Authorization: Bearer {token}

# 2. CRÉER un lien de partage
POST http://127.0.0.1:8000/api/v1/quizzes/NASP3847KM5R/share
Authorization: Bearer {token}
Body: {
    "permission": "duplicate",
    "max_uses": 50,
    "expires_in": 30
}
# → Récupérer share_code (ex: ABCD1234)

# 3. ACCÉDER au quiz partagé (sans auth)
GET http://127.0.0.1:8000/api/v1/shared/ABCD1234

# 4. DUPLIQUER depuis un partage
POST http://127.0.0.1:8000/api/v1/shared/ABCD1234/duplicate
Authorization: Bearer {token}

# 5. LISTER mes partages
GET http://127.0.0.1:8000/api/v1/my-shares
Authorization: Bearer {token}

# 6. BIBLIOTHÈQUE publique
GET http://127.0.0.1:8000/api/v1/library
GET http://127.0.0.1:8000/api/v1/library/popular
GET http://127.0.0.1:8000/api/v1/library/recent
GET http://127.0.0.1:8000/api/v1/library/categories
GET http://127.0.0.1:8000/api/v1/library?category_id=2&difficulty=hard
✅ RÉCAPITULATIF ÉTAPE 9
Élément	Status
Migration quiz_shares	✅
Modèle QuizShare avec validité	✅
Code de partage 8 caractères unique	✅
Permissions play/duplicate/edit	✅
Limite d'utilisations max_uses	✅
Expiration configurable	✅
ShareController complet	✅
Accès public via share_code	✅
Duplication depuis partage	✅
Liste mes partages	✅
Quiz partagés avec moi	✅
Désactivation de partage	✅
PublicQuizController - Bibliothèque	✅
Quiz populaires / récents	✅
Filtres catégorie, difficulté, mode	✅
Routes complètes réorganisées	✅
Voulez-vous continuer avec l'Étape 10/10 : Tests + Seeds de données + Finalisation du backend ?





ETAPE 9


Max


🎉 Excellent ! La génération round par round fonctionne !
✅ RÉCAPITULATIF ÉTAPE 7 - VALIDÉE
text

✅ DeepSeek génère les 28 questions correctement
✅ Round 1 : 9 questions (La Sélection)
✅ Round 2 : 8 questions (Le Face à Face Rapide)
✅ Round 3 : 6 questions (Le Défi)
✅ Round 4 : 5 questions (La Finale Ultime)
✅ Chaque question a 4 réponses (A, B, C, D)
✅ Exactement 1 bonne réponse par question
✅ JSON parsé correctement
✅ Sauvegarde en DB réussie
📊 Progression Backend Laravel
text

Étape 1  : Setup + Migrations                    ✅
Étape 2  : Modèles Eloquent + Relations          ✅
Étape 3  : Auth + SuperAdmin + Dashboard          ✅
Étape 4  : CategoryController + QuizController    ✅
Étape 5  : QuestionController + AnswerController  ✅
Étape 6  : MediaController (images + audio)       ✅
Étape 7  : DeepSeek - Génération automatique      ✅
Étape 8  : Export JSON pour Neurona Arena          ← SUIVANT
Étape 9  : Game ID public + partage               
Étape 10 : Tests + Seeds + Finalisation           
🚀 ÉTAPE 8/10 - Export JSON Final pour Neurona Arena
L'endpoint le plus critique : GET /api/v1/game/{quiz_id} qui retourne le JSON complet prêt à jouer.

8.1 - GameController
PHP

<?php
// app/Http/Controllers/Api/GameController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GameController extends Controller
{
    // =========================================================
    // NOMS DES ROUNDS
    // =========================================================
    const ROUND_NAMES = [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ];

    // =========================================================
    // RÉCUPÉRER LE JSON COMPLET D'UNE PARTIE
    // GET /api/v1/game/{quiz_id}
    //
    // ⭐ ENDPOINT CRITIQUE POUR NEURONA ARENA
    // L'app Flutter appelle cet endpoint avec le quiz_id,
    // récupère le JSON, puis se déconnecte du backend
    // et se connecte au WiFi ESP32 pour jouer
    // =========================================================
    public function getByCode(string $quizId): JsonResponse
    {
        // Chercher le quiz par son code 12 caractères
        $quiz = Quiz::where('quiz_id', strtoupper(trim($quizId)))
            ->where('status', 'published')
            ->with([
                'category:id,name,icon,color',
                'subcategory:id,name',
                'questions' => function ($q) {
                    $q->orderBy('round_number')
                      ->orderBy('question_order')
                      ->with(['answers' => function ($a) {
                          $a->orderBy('letter');
                      }]);
                },
            ])
            ->first();

        // Quiz introuvable
        if (!$quiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz introuvable. Vérifiez le code et réessayez.',
                'code'    => 'QUIZ_NOT_FOUND',
            ], 404);
        }

        // Vérifier que le quiz a assez de questions
        $questionCount = $quiz->questions->count();
        if ($questionCount < 15) {
            return response()->json([
                'success' => false,
                'message' => "Ce quiz n'a que {$questionCount} questions. "
                           . "Minimum 15 requises pour jouer.",
                'code'    => 'QUIZ_INCOMPLETE',
            ], 422);
        }

        // Incrémenter le compteur de parties
        $quiz->increment('play_count');

        // Construire et retourner le JSON complet
        return response()->json([
            'success' => true,
            'data'    => $this->buildGameJson($quiz),
        ]);
    }

    // =========================================================
    // VÉRIFIER SI UN QUIZ EXISTE (sans charger tout le JSON)
    // GET /api/v1/game/{quiz_id}/check
    // =========================================================
    public function checkCode(string $quizId): JsonResponse
    {
        $quiz = Quiz::where('quiz_id', strtoupper(trim($quizId)))
            ->first();

        if (!$quiz) {
            return response()->json([
                'success' => false,
                'exists'  => false,
                'message' => 'Code introuvable.',
            ], 404);
        }

        if ($quiz->status !== 'published') {
            return response()->json([
                'success' => false,
                'exists'  => true,
                'message' => 'Ce quiz n\'est pas encore publié.',
                'status'  => $quiz->status,
            ], 422);
        }

        $questionCount = $quiz->questions()->count();

        return response()->json([
            'success' => true,
            'exists'  => true,
            'data'    => [
                'quiz_id'        => $quiz->quiz_id,
                'title'          => $quiz->title,
                'category'       => $quiz->category?->name ?? 'Culture Générale',
                'subcategory'    => $quiz->subcategory?->name,
                'difficulty'     => $quiz->difficulty,
                'game_mode'      => $quiz->game_mode,
                'language'       => $quiz->language,
                'question_count' => $questionCount,
                'play_count'     => $quiz->play_count,
                'is_ready'       => $questionCount >= 15,
            ],
        ]);
    }

    // =========================================================
    // CONSTRUIRE LE JSON COMPLET POUR NEURONA ARENA
    // =========================================================
    private function buildGameJson(Quiz $quiz): array
    {
        $questionsByRound = $quiz->questions->groupBy('round_number');

        return [
            'game' => [
                // Métadonnées
                'id'          => $quiz->quiz_id,
                'title'       => $quiz->title,
                'description' => $quiz->description,
                'category'    => $quiz->category?->name ?? 'Culture Générale',
                'subcategory' => $quiz->subcategory?->name,
                'language'    => $quiz->language,
                'difficulty'  => $quiz->difficulty,
                'game_mode'   => $quiz->game_mode,
                'created_at'  => $quiz->created_at->toIso8601String(),

                // Les 4 rounds
                'rounds' => [
                    'round1' => $this->buildRound(
                        roundNumber: 1,
                        type:        'buzzer_rebond',
                        scoring: [
                            'correct_buzz'   => 2,
                            'wrong_buzz'     => -1,
                            'correct_rebond' => 1,
                        ],
                        defaultTimer: 15,
                        questions:    $questionsByRound->get(1, collect())
                    ),

                    'round2' => $this->buildRound(
                        roundNumber: 2,
                        type:        'all_answer',
                        scoring: [
                            'fastest_correct' => 3,
                            'second_correct'  => 1,
                            'wrong'           => -1,
                        ],
                        defaultTimer: 8,
                        questions:    $questionsByRound->get(2, collect())
                    ),

                    'round3' => $this->buildRound(
                        roundNumber: 3,
                        type:        'buzzer_bet',
                        scoring: [
                            'bet_options'        => [1, 2, 3],
                            'correct_multiplier' => 2,
                            'wrong_loses_bet'    => true,
                        ],
                        defaultTimer: 12,
                        questions:    $questionsByRound->get(3, collect())
                    ),

                    'round4' => $this->buildRound(
                        roundNumber: 4,
                        type:        'buzzer_escalation',
                        scoring: [
                            'points_sequence'     => [2, 4, 6, 8, 10],
                            'target_score'        => 16,
                            'wrong_penalty_ratio' => 0.5,
                        ],
                        defaultTimer: 15,
                        questions:    $questionsByRound->get(4, collect())
                    ),
                ],

                // Configuration des modes de jeu
                'mode_config' => [
                    '1_player' => [
                        'round1_min_score' => 10,
                        'round2_min_score' => 20,
                        'round3_min_score' => 30,
                        'round4_target'    => 20,
                        'top5_enabled'     => true,
                    ],
                    '2_players' => [
                        'round1_elimination' => false,
                        'round2_elimination' => false,
                    ],
                    '3_players' => [
                        'round1_elimination' => true,
                        'round2_elimination' => true,
                        'finalist_count'     => 2,
                    ],
                ],

                // Statistiques
                'stats' => [
                    'total_questions'  => $quiz->questions->count(),
                    'questions_round1' => $questionsByRound->get(1, collect())->count(),
                    'questions_round2' => $questionsByRound->get(2, collect())->count(),
                    'questions_round3' => $questionsByRound->get(3, collect())->count(),
                    'questions_round4' => $questionsByRound->get(4, collect())->count(),
                    'play_count'       => $quiz->play_count,
                ],
            ],
        ];
    }

    // =========================================================
    // CONSTRUIRE UN ROUND
    // =========================================================
    private function buildRound(
        int    $roundNumber,
        string $type,
        array  $scoring,
        int    $defaultTimer,
               $questions
    ): array {
        return [
            'round_number'  => $roundNumber,
            'name'          => self::ROUND_NAMES[$roundNumber],
            'type'          => $type,
            'timer_seconds' => $defaultTimer,
            'scoring'       => $scoring,
            'total_questions'=> $questions->count(),
            'questions'     => $questions
                ->values()
                ->map(function ($q) {
                    return [
                        'id'            => $q->id,
                        'order'         => $q->question_order,
                        'text'          => $q->question_text,
                        'media_type'    => $q->media_type,
                        'media_url'     => $q->media_url,
                        'difficulty'    => $q->difficulty,
                        'timer_seconds' => $q->timer_seconds,
                        'explanation'   => $q->explanation,
                        'answers'       => $q->answers
                            ->values()
                            ->map(fn($a) => [
                                'letter'     => $a->letter,
                                'text'       => $a->answer_text,
                                'is_correct' => $a->is_correct,
                            ]),
                    ];
                }),
        ];
    }
}
8.2 - Routes API mise à jour
PHP

<?php
// routes/api.php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\DeepSeekController;
use App\Http\Controllers\Api\GameController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\QuestionController;
use App\Http\Controllers\Api\QuizController;
use App\Http\Controllers\Api\SuperAdminController;
use App\Http\Controllers\Api\UserDashboardController;
use App\Http\Controllers\Api\AnswerController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // =========================================================
    // ROUTES PUBLIQUES (sans auth)
    // =========================================================

    // Auth
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);

    // ⭐ ENDPOINT CRITIQUE NEURONA ARENA
    // Récupérer le JSON complet d'une partie par quiz_id
    Route::get('/game/{quizId}',       [GameController::class, 'getByCode']);
    Route::get('/game/{quizId}/check', [GameController::class, 'checkCode']);

    // Catégories publiques
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{category}/subcategories',
               [CategoryController::class, 'subcategories']);

    // Quiz publics
    Route::get('/quizzes/public', [QuizController::class, 'publicIndex']);

    // =========================================================
    // ROUTES AUTHENTIFIÉES
    // =========================================================
    Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

        // Auth
        Route::post('/logout',      [AuthController::class, 'logout']);
        Route::get('/user',         [AuthController::class, 'user']);
        Route::put('/user/profile', [AuthController::class, 'updateProfile']);

        // Dashboard
        Route::get('/dashboard',         [UserDashboardController::class, 'index']);
        Route::get('/dashboard/quizzes', [UserDashboardController::class, 'myQuizzes']);

        // Quiz CRUD
        Route::apiResource('/quizzes', QuizController::class);
        Route::get('/quizzes/{quiz}/export',     [QuizController::class, 'exportJson']);
        Route::post('/quizzes/{quiz}/duplicate',  [QuizController::class, 'duplicate']);

        // Questions
        Route::get('/quizzes/{quiz}/questions',
                   [QuestionController::class, 'index']);
        Route::post('/quizzes/{quiz}/questions',
                    [QuestionController::class, 'store']);
        Route::get('/quizzes/{quiz}/questions/{question}',
                   [QuestionController::class, 'show']);
        Route::put('/quizzes/{quiz}/questions/{question}',
                   [QuestionController::class, 'update']);
        Route::delete('/quizzes/{quiz}/questions/{question}',
                      [QuestionController::class, 'destroy']);
        Route::post('/quizzes/{quiz}/questions/reorder',
                    [QuestionController::class, 'reorder']);
        Route::patch('/quizzes/{quiz}/questions/{question}/move',
                     [QuestionController::class, 'moveToRound']);

        // Réponses
        Route::post('/questions/{question}/answers',
                    [AnswerController::class, 'storeAll']);
        Route::put('/answers/{answer}',
                   [AnswerController::class, 'update']);
        Route::patch('/answers/{answer}/text',
                     [AnswerController::class, 'updateText']);
        Route::patch('/answers/{answer}/set-correct',
                     [AnswerController::class, 'setCorrect']);
        Route::delete('/answers/{answer}',
                      [AnswerController::class, 'destroy']);

        // DeepSeek
        Route::post('/generate-quiz',
                    [DeepSeekController::class, 'generateQuiz']);
        Route::post('/quizzes/{quiz}/regenerate-round',
                    [DeepSeekController::class, 'regenerateRound']);
        Route::get('/deepseek/test',
                   [DeepSeekController::class, 'testConnection']);
        Route::post('/deepseek/preview-prompt',
                    [DeepSeekController::class, 'previewPrompt']);

        // Médias
        Route::post('/upload/image',   [MediaController::class, 'uploadImage']);
        Route::post('/upload/audio',   [MediaController::class, 'uploadAudio']);
        Route::post('/upload/replace', [MediaController::class, 'replaceMedia']);
        Route::delete('/upload',       [MediaController::class, 'deleteMedia']);
        Route::get('/quizzes/{quiz}/media',
                   [MediaController::class, 'listQuizMedia']);

        // Catégories (lecture)
        Route::get('/categories/{category}',
                   [CategoryController::class, 'show']);

        // =====================================================
        // SUPERADMIN
        // =====================================================
        Route::middleware('superadmin')->prefix('admin')->group(function () {

            Route::get('/dashboard',
                       [SuperAdminController::class, 'dashboard']);

            // Users
            Route::get('/users',
                       [SuperAdminController::class, 'listUsers']);
            Route::get('/users/{user}',
                       [SuperAdminController::class, 'showUser']);
            Route::put('/users/{user}',
                       [SuperAdminController::class, 'updateUser']);
            Route::delete('/users/{user}',
                          [SuperAdminController::class, 'deleteUser']);
            Route::patch('/users/{user}/toggle',
                         [SuperAdminController::class, 'toggleUserStatus']);

            // Tous les quiz
            Route::get('/quizzes',
                       [SuperAdminController::class, 'listAllQuizzes']);
            Route::put('/quizzes/{quiz}',
                       [SuperAdminController::class, 'updateQuiz']);
            Route::delete('/quizzes/{quiz}',
                          [SuperAdminController::class, 'deleteQuiz']);

            // Catégories CRUD
            Route::post('/categories',
                        [CategoryController::class, 'store']);
            Route::put('/categories/{category}',
                       [CategoryController::class, 'update']);
            Route::delete('/categories/{category}',
                          [CategoryController::class, 'destroy']);
        });
    });
});
8.3 - Publier un quiz (pour qu'il soit accessible via game endpoint)
PHP

<?php
// Ajouter dans QuizController.php

// =========================================================
// PUBLIER UN QUIZ
// PATCH /api/v1/quizzes/{quiz}/publish
// =========================================================
public function publish(Request $request, Quiz $quiz): JsonResponse
{
    if ($quiz->user_id !== $request->user()->id
        && $request->user()->role !== 'superadmin') {
        return response()->json([
            'success' => false,
            'message' => 'Accès non autorisé.',
        ], 403);
    }

    // Vérifier que le quiz est complet
    if (!$quiz->is_complete) {
        $mode    = $quiz->game_mode === 'all' ? '3_players' : $quiz->game_mode;
        $required = [
            '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
            '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
            '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        ];

        $config = $required[$mode] ?? $required['3_players'];
        $counts = $quiz->questions
                       ->groupBy('round_number')
                       ->map->count();

        $missing = [];
        for ($r = 1; $r <= 4; $r++) {
            $current = $counts->get($r, 0);
            $need    = $config[$r];
            if ($current < $need) {
                $missing[] = "Round {$r}: {$current}/{$need}";
            }
        }

        return response()->json([
            'success' => false,
            'message' => 'Quiz incomplet. Questions manquantes :',
            'missing' => $missing,
        ], 422);
    }

    // Vérifier que chaque question a 4 réponses avec 1 correcte
    $problems = [];
    foreach ($quiz->questions()->with('answers')->get() as $question) {
        $answerCount  = $question->answers->count();
        $correctCount = $question->answers->where('is_correct', true)->count();

        if ($answerCount !== 4) {
            $problems[] = "Q#{$question->id}: {$answerCount} réponses au lieu de 4";
        }
        if ($correctCount !== 1) {
            $problems[] = "Q#{$question->id}: {$correctCount} bonne(s) réponse(s) au lieu de 1";
        }
    }

    if (!empty($problems)) {
        return response()->json([
            'success'  => false,
            'message'  => 'Problèmes détectés dans les questions :',
            'problems' => $problems,
        ], 422);
    }

    // Publier
    $quiz->update(['status' => 'published']);

    return response()->json([
        'success' => true,
        'message' => 'Quiz publié avec succès ! Code : ' . $quiz->quiz_id,
        'data'    => [
            'quiz_id' => $quiz->quiz_id,
            'status'  => 'published',
            'url'     => config('app.url') . '/api/v1/game/' . $quiz->quiz_id,
        ],
    ]);
}
PHP

// Ajouter la route dans routes/api.php (groupe auth)

Route::patch('/quizzes/{quiz}/publish', [QuizController::class, 'publish']);
8.4 - Test Postman complet
Bash

# =====================================================
# FLUX COMPLET : Création → Publication → Récupération
# =====================================================

# 1. LOGIN
POST http://127.0.0.1:8000/api/v1/login
Body: {
    "email": "superadmin@neurona-arena.com",
    "password": "NeuronaAdmin@2025!"
}
# → Récupérer le token

# 2. GÉNÉRER UN QUIZ
POST http://127.0.0.1:8000/api/v1/generate-quiz
Authorization: Bearer {token}
Body: {
    "game_mode": "3_players",
    "category_id": 2,
    "subcategory_id": 10,
    "language": "fr",
    "difficulty": "mixed",
    "title": "Quiz Football"
}
# → Récupérer le quiz_id (ex: NASP3847KM5R)

# 3. PUBLIER LE QUIZ
PATCH http://127.0.0.1:8000/api/v1/quizzes/NASP3847KM5R/publish
Authorization: Bearer {token}
# → "Quiz publié avec succès !"

# 4. ⭐ RÉCUPÉRER LE JSON POUR NEURONA ARENA (sans auth !)
GET http://127.0.0.1:8000/api/v1/game/NASP3847KM5R
# → JSON complet avec les 4 rounds et 28 questions

# 5. VÉRIFIER UN CODE (sans charger tout)
GET http://127.0.0.1:8000/api/v1/game/NASP3847KM5R/check
# → Infos résumées du quiz
8.5 - Exemple de réponse JSON complète
JSON

{
    "success": true,
    "data": {
        "game": {
            "id": "NASP3847KM5R",
            "title": "Quiz Football",
            "description": "Généré automatiquement sur : Sport / Football",
            "category": "Sport",
            "subcategory": "Football",
            "language": "fr",
            "difficulty": "mixed",
            "game_mode": "3_players",
            "created_at": "2025-04-26T10:30:00+00:00",
            "rounds": {
                "round1": {
                    "round_number": 1,
                    "name": "La Sélection",
                    "type": "buzzer_rebond",
                    "timer_seconds": 15,
                    "scoring": {
                        "correct_buzz": 2,
                        "wrong_buzz": -1,
                        "correct_rebond": 1
                    },
                    "total_questions": 9,
                    "questions": [
                        {
                            "id": 1,
                            "order": 1,
                            "text": "Combien de joueurs composent une équipe ?",
                            "media_type": "none",
                            "media_url": null,
                            "difficulty": "easy",
                            "timer_seconds": 15,
                            "explanation": "11 joueurs par équipe.",
                            "answers": [
                                {"letter": "A", "text": "10", "is_correct": false},
                                {"letter": "B", "text": "11", "is_correct": true},
                                {"letter": "C", "text": "12", "is_correct": false},
                                {"letter": "D", "text": "9",  "is_correct": false}
                            ]
                        }
                    ]
                },
                "round2": {
                    "round_number": 2,
                    "name": "Le Face à Face Rapide",
                    "type": "all_answer",
                    "timer_seconds": 8,
                    "scoring": {
                        "fastest_correct": 3,
                        "second_correct": 1,
                        "wrong": -1
                    },
                    "total_questions": 8,
                    "questions": []
                },
                "round3": {
                    "round_number": 3,
                    "name": "Le Défi",
                    "type": "buzzer_bet",
                    "timer_seconds": 12,
                    "scoring": {
                        "bet_options": [1, 2, 3],
                        "correct_multiplier": 2,
                        "wrong_loses_bet": true
                    },
                    "total_questions": 6,
                    "questions": []
                },
                "round4": {
                    "round_number": 4,
                    "name": "La Finale Ultime",
                    "type": "buzzer_escalation",
                    "timer_seconds": 15,
                    "scoring": {
                        "points_sequence": [2, 4, 6, 8, 10],
                        "target_score": 16,
                        "wrong_penalty_ratio": 0.5
                    },
                    "total_questions": 5,
                    "questions": []
                }
            },
            "mode_config": {
                "1_player": {
                    "round1_min_score": 10,
                    "round2_min_score": 20,
                    "round3_min_score": 30,
                    "round4_target": 20,
                    "top5_enabled": true
                },
                "2_players": {
                    "round1_elimination": false,
                    "round2_elimination": false
                },
                "3_players": {
                    "round1_elimination": true,
                    "round2_elimination": true,
                    "finalist_count": 2
                }
            },
            "stats": {
                "total_questions": 28,
                "questions_round1": 9,
                "questions_round2": 8,
                "questions_round3": 6,
                "questions_round4": 5,
                "play_count": 1
            }
        }
    }
}
✅ RÉCAPITULATIF ÉTAPE 8
Élément	Status
GameController complet	✅
GET /game/{quiz_id} - JSON complet	✅
GET /game/{quiz_id}/check - vérification rapide	✅
JSON structuré 4 rounds + scoring + mode_config	✅
Validation quiz complet avant publication	✅
PATCH /quizzes/{quiz}/publish	✅
Routes publiques (sans auth) pour Neurona Arena	✅
Routes complètes réorganisées	✅
Compteur play_count incrémenté	✅
Voulez-vous continuer avec l'Étape 9/10 : Système de partage (Game ID public) + Quiz publics ?





La CORRECTION 2 : Générer par ROUND au lieu de TOUT d'un coup a marché. Nous avons les 28 questions générées.


Max


Correction - Erreur de serveur PHP
🔍 DIAGNOSTIC
text

L'erreur indique que le fichier server.php est manquant.
Cela se produit quand les fichiers Laravel sont corrompus ou incomplets.
✅ SOLUTION 1 - Utiliser le bon serveur
Bash

# Arrêtez le serveur actuel (Ctrl+C)

# Au lieu de :
php artisan serve

# Utilisez :
php -S localhost:8000 -t public
✅ SOLUTION 2 - Réparer les fichiers Laravel (Recommandé)
Bash

# Étape 1 : Supprimer le dossier vendor
# Windows CMD :
rmdir /s /q vendor

# Ou PowerShell :
Remove-Item -Recurse -Force vendor

# Étape 2 : Supprimer le cache composer
composer clear-cache

# Étape 3 : Réinstaller les dépendances
composer install

# Étape 4 : Vider les caches Laravel
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear

# Étape 5 : Relancer le serveur
php artisan serve
✅ SOLUTION 3 - Si ça persiste encore
Bash

# Vérifier que server.php existe
# Le fichier devrait être ici :
# vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php

# Si le fichier n'existe pas :
composer update laravel/framework

# Ou forcer la réinstallation complète :
composer install --no-cache
✅ SOLUTION 4 - Créer server.php manuellement
PHP

<?php
// Créer le fichier : vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php

/**
 * Laravel - A PHP Framework For Web Artisans
 * @package  Laravel
 * @author   Taylor Otwell <taylor@laravel.com>
 */

$uri = urldecode(
    parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? ''
);

// This file allows us to emulate Apache's "mod_rewrite" functionality from the
// built-in PHP web server. This provides a convenient way to test a Laravel
// application without having installed a "real" web server software here.
if ($uri !== '/' && file_exists(__DIR__.'/../../../../../public'.$uri)) {
    return false;
}

require_once __DIR__.'/../../../../../public/index.php';
✅ SOLUTION 5 - Utiliser XAMPP directement (Alternative)
Bash

# Si vous avez XAMPP :

# 1. Déplacer le projet vers htdocs
# C:\xampp\htdocs\neurona-arena-backend

# 2. Créer un Virtual Host ou accéder via :
# http://localhost/neurona-arena-backend/public/api/v1/login
📋 Commandes à exécuter dans l'ordre
Bash

# 1.
rmdir /s /q vendor

# 2.
del composer.lock

# 3.
composer install

# 4.
php artisan config:clear

# 5.
php artisan serve

# Si erreur persiste, utiliser :
php -S localhost:8000 -t public
Essayez ces solutions dans l'ordre et dites-moi laquelle fonctionne !





on request for login i have this: <br />
<b>Warning</b>: Unknown: Failed to open stream: No such file or directory in <b>Unknown</b> on line <b>0</b><br />
<br />
<b>Fatal error</b>: Failed opening required 'C:\Users\hxbeo\Documents\cours\neurona_arena\neurona-arena-backend\vendor\laravel\framework\src\Illuminate\Foundation\Console/../resources/server.php' (include_path='C:\xampp\php\PEAR') in <b>Unknown</b> on line <b>0</b><br />↵


Max


Correction - Ajouter les configurations manquantes
✅ Fichier config/deepseek.php COMPLET
PHP

<?php
// config/deepseek.php

return [
    // =========================================================
    // CONNEXION API
    // =========================================================
    'api_key' => env('DEEPSEEK_API_KEY', ''),

    'api_url' => env('DEEPSEEK_API_URL', 'https://api.deepseek.com/chat/completions'),

    'model' => env('DEEPSEEK_MODEL', 'deepseek-chat'),

    // =========================================================
    // PARAMÈTRES DE GÉNÉRATION
    // =========================================================
    'max_tokens' => (int) env('DEEPSEEK_MAX_TOKENS', 4096),

    'temperature' => (float) env('DEEPSEEK_TEMPERATURE', 0.7),

    'timeout' => (int) env('DEEPSEEK_TIMEOUT', 180),

    // =========================================================
    // NOMBRE DE QUESTIONS PAR ROUND SELON LE MODE DE JEU
    // =========================================================
    'questions_per_round' => [
        '3_players' => [
            1 => 9,  // Round 1 - La Sélection
            2 => 8,  // Round 2 - Le Face à Face Rapide
            3 => 6,  // Round 3 - Le Défi
            4 => 5,  // Round 4 - La Finale Ultime
        ],
        '2_players' => [
            1 => 7,
            2 => 6,
            3 => 5,
            4 => 5,
        ],
        '1_player' => [
            1 => 6,
            2 => 5,
            3 => 4,
            4 => 5,
        ],
        'all' => [
            1 => 9,
            2 => 8,
            3 => 6,
            4 => 5,
        ],
    ],

    // =========================================================
    // NOMS DES ROUNDS
    // =========================================================
    'round_names' => [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ],

    // =========================================================
    // DIFFICULTÉ PAR ROUND
    // =========================================================
    'round_difficulty' => [
        1 => 'facile à moyen',
        2 => 'moyen',
        3 => 'moyen à difficile',
        4 => 'difficile',
    ],
];
✅ Vérifier votre .env
env

# DeepSeek API Configuration
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
DEEPSEEK_API_URL=https://api.deepseek.com/chat/completions
DEEPSEEK_MODEL=deepseek-chat
DEEPSEEK_MAX_TOKENS=4096
DEEPSEEK_TEMPERATURE=0.7
DEEPSEEK_TIMEOUT=180
✅ Vider le cache de config
Bash

php artisan config:clear
php artisan config:cache
php artisan cache:clear
✅ Tester que la config fonctionne
Bash

php artisan tinker
PHP

// Dans tinker :
config('deepseek.api_key');
// Devrait afficher : "sk-xxxxx..."

config('deepseek.questions_per_round.3_players');
// Devrait afficher : [1 => 9, 2 => 8, 3 => 6, 4 => 5]

config('deepseek.round_names.1');
// Devrait afficher : "La Sélection"

config('deepseek.round_difficulty.2');
// Devrait afficher : "moyen"

exit
✅ Résultat attendu
text

Si toutes les commandes tinker affichent les bonnes valeurs,
la config est OK.

Ensuite relancez :
php artisan serve

Et testez :
POST http://127.0.0.1:8000/api/v1/generate-quiz
Testez maintenant et dites-moi si ça passe !





this not exist in config :
$config = config(
"deepseek.questions_per_round.{$validated['game_mode']}",
config('deepseek.questions_per_round.all')
); 'name' => config("deepseek.round_names.{$r}"),


Max


Diagnostic et Correction - 2 problèmes identifiés
🔍 PROBLÈME 1 : JSON tronqué (timeout 30s trop court)
text

DeepSeek renvoie 28 questions → réponse longue (~7604 chars)
Mais le timeout est à 30 secondes → la réponse est COUPÉE
→ JSON incomplet → Parse Error "Syntax error"
🔍 PROBLÈME 2 : Timeout PHP global trop court
text

max_execution_time = 60 secondes dans php.ini
DeepSeek met ~30-60s pour générer 28 questions
+ Fallback cURL = encore 30s
→ Dépasse les 60s → Fatal Error
✅ CORRECTION 1 - Augmenter les timeouts
php.ini
ini

; Trouver votre php.ini :
; php --ini (dans le terminal)
; Modifier :

max_execution_time = 300
Bash

# Redémarrer le serveur après modification
php artisan serve
.env
env

DEEPSEEK_API_KEY=sk-a19c393xxxxxxxxxxxxxxxx
DEEPSEEK_API_URL=https://api.deepseek.com/chat/completions
DEEPSEEK_MODEL=deepseek-v4-flash
DEEPSEEK_MAX_TOKENS=8192
DEEPSEEK_TEMPERATURE=0.7
DEEPSEEK_TIMEOUT=180
Bash

php artisan config:clear
✅ CORRECTION 2 - Générer par ROUND au lieu de TOUT d'un coup
Le vrai fix : au lieu de demander 28 questions en une seule requête, on demande round par round (9 + 8 + 6 + 5). Chaque requête est plus courte et le JSON n'est jamais tronqué.

DeepSeekService CORRIGÉ
PHP

<?php
// app/Services/DeepSeekService.php

namespace App\Services;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class DeepSeekService
{
    private string $apiKey;
    private string $apiUrl;
    private string $model;
    private int    $maxTokens;
    private float  $temperature;
    private int    $timeout;

    public function __construct()
    {
        $this->apiKey      = config('deepseek.api_key', '');
        $this->apiUrl      = config('deepseek.api_url',
                              'https://api.deepseek.com/chat/completions');
        $this->model       = config('deepseek.model', 'deepseek-chat');
        $this->maxTokens   = (int) config('deepseek.max_tokens', 4096);
        $this->temperature = (float) config('deepseek.temperature', 0.7);
        $this->timeout     = (int) config('deepseek.timeout', 180);
    }

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET - ROUND PAR ROUND
    // =========================================================
    public function generateFullQuiz(
        int     $userId,
        string  $gameMode,
        ?int    $categoryId = null,
        ?int    $subcategoryId = null,
        string  $language = 'fr',
        string  $difficulty = 'mixed',
        ?string $customTopic = null
    ): array {
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        // Déterminer le thème
        $categoryName    = 'Culture Générale';
        $subcategoryName = null;

        if ($categoryId) {
            $category = Category::find($categoryId);
            if ($category) $categoryName = $category->name;
        }
        if ($subcategoryId) {
            $subcategory = Category::find($subcategoryId);
            if ($subcategory) $subcategoryName = $subcategory->name;
        }

        $topic = $customTopic ?? ($subcategoryName
            ? "{$categoryName} / {$subcategoryName}"
            : $categoryName);

        // Questions par round
        $questionsConfig = config(
            "deepseek.questions_per_round.{$gameMode}",
            config('deepseek.questions_per_round.all')
        );

        $totalQuestions = array_sum($questionsConfig);

        Log::info('DeepSeek: Début génération quiz', [
            'topic' => $topic,
            'total' => $totalQuestions,
            'mode'  => $gameMode,
        ]);

        // =====================================================
        // ✅ CRÉER LE QUIZ D'ABORD (vide)
        // =====================================================
        DB::beginTransaction();
        try {
            $quiz = Quiz::create([
                'title'           => "Quiz {$topic}",
                'description'     => "Généré automatiquement sur : {$topic}",
                'user_id'         => $userId,
                'category_id'     => $categoryId,
                'subcategory_id'  => $subcategoryId,
                'language'        => $language,
                'source'          => 'deepseek',
                'status'          => 'draft',
                'difficulty'      => $difficulty,
                'game_mode'       => $gameMode,
                'is_public'       => false,
                'deepseek_prompt' => "Topic: {$topic}, Mode: {$gameMode}",
            ]);

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            throw new \Exception('Erreur création quiz : ' . $e->getMessage());
        }

        // =====================================================
        // ✅ GÉNÉRER ROUND PAR ROUND (requêtes courtes)
        // =====================================================
        $totalGenerated = 0;
        $errors = [];

        foreach ($questionsConfig as $round => $count) {
            $roundName = config(
                "deepseek.round_names.{$round}",
                "Round {$round}"
            );
            $roundDiff = config(
                "deepseek.round_difficulty.{$round}",
                'moyen'
            );

            Log::info("DeepSeek: Génération Round {$round}", [
                'name'  => $roundName,
                'count' => $count,
            ]);

            try {
                $prompt = $this->buildRoundPrompt(
                    $topic,
                    $round,
                    $roundName,
                    $count,
                    $roundDiff,
                    $language
                );

                $rawResponse   = $this->callApi($prompt);
                $questionsData = $this->parseResponse($rawResponse);

                // Sauvegarder les questions du round
                $saved = $this->saveRoundQuestions(
                    $quiz,
                    $round,
                    $questionsData,
                    $count
                );

                $totalGenerated += $saved;

                Log::info("DeepSeek: Round {$round} OK", [
                    'saved' => $saved,
                ]);

            } catch (\Exception $e) {
                $errors[] = "Round {$round}: " . $e->getMessage();
                Log::error("DeepSeek: Erreur Round {$round}", [
                    'error' => $e->getMessage(),
                ]);
                // Continuer avec les autres rounds
                continue;
            }
        }

        // Vérifier qu'on a assez de questions
        if ($totalGenerated === 0) {
            $quiz->delete();
            throw new \Exception(
                "Aucune question générée. Erreurs : "
                . implode(' | ', $errors)
            );
        }

        $quiz->refresh();
        $quiz->load([
            'category:id,name,icon,color',
            'subcategory:id,name',
            'questions.answers',
        ]);

        Log::info('DeepSeek: Quiz complet', [
            'quiz_id'   => $quiz->quiz_id,
            'generated' => $totalGenerated,
            'expected'  => $totalQuestions,
            'errors'    => count($errors),
        ]);

        return [
            'quiz'            => $quiz,
            'quiz_id'         => $quiz->quiz_id,
            'total_questions' => $totalGenerated,
            'rounds'          => $questionsConfig,
            'errors'          => $errors,
        ];
    }

    // =========================================================
    // GÉNÉRER UN SEUL ROUND (pour regénération)
    // =========================================================
    public function generateSingleRound(
        Quiz   $quiz,
        int    $roundNumber,
        int    $count,
        string $difficulty = 'mixed'
    ): array {
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        $topic = $quiz->subcategory
            ? $quiz->category->name . ' / ' . $quiz->subcategory->name
            : ($quiz->category->name ?? 'Culture Générale');

        $roundName = config(
            "deepseek.round_names.{$roundNumber}",
            "Round {$roundNumber}"
        );
        $roundDiff = config(
            "deepseek.round_difficulty.{$roundNumber}",
            'moyen'
        );

        $prompt = $this->buildRoundPrompt(
            $topic,
            $roundNumber,
            $roundName,
            $count,
            $roundDiff,
            $quiz->language
        );

        $rawResponse   = $this->callApi($prompt);
        $questionsData = $this->parseResponse($rawResponse);

        // Sauvegarder
        $currentMax = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $roundNumber)
                              ->max('question_order') ?? 0;

        $savedQuestions = [];

        DB::beginTransaction();
        try {
            foreach ($questionsData as $index => $qData) {
                if ($index >= $count) break;

                $currentMax++;
                $timer = match ($roundNumber) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $roundNumber,
                    'question_order' => $currentMax,
                    'question_text'  => trim($qData['text'] ?? ''),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswers($question, $qData['answers'] ?? []);
                $savedQuestions[] = $question->fresh('answers');
            }

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }

        return [
            'round'     => $roundNumber,
            'count'     => count($savedQuestions),
            'questions' => $savedQuestions,
        ];
    }

    // =========================================================
    // PROMPT POUR UN SEUL ROUND (plus court = plus fiable)
    // =========================================================
    private function buildRoundPrompt(
        string $topic,
        int    $roundNumber,
        string $roundName,
        int    $count,
        string $difficulty,
        string $language
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        return <<<PROMPT
Génère exactement {$count} questions QCM en {$langName} sur le thème "{$topic}".
Ce sont les questions du Round {$roundNumber} "{$roundName}", niveau {$difficulty}.

Règles :
- Chaque question a exactement 4 réponses (A, B, C, D)
- Exactement 1 seule bonne réponse par question
- Questions variées et vérifiables
- Propositions fausses plausibles

Réponds UNIQUEMENT avec ce JSON (rien d'autre avant ou après) :

{"questions":[{"round":{$roundNumber},"text":"Question ?","difficulty":"medium","answers":[{"letter":"A","text":"Réponse A","is_correct":false},{"letter":"B","text":"Réponse B","is_correct":true},{"letter":"C","text":"Réponse C","is_correct":false},{"letter":"D","text":"Réponse D","is_correct":false}],"explanation":"Explication."}]}
PROMPT;
    }

    // =========================================================
    // APPEL API DEEPSEEK
    // =========================================================
    private function callApi(string $prompt): string
    {
        Log::info('DeepSeek API Call', [
            'url'     => $this->apiUrl,
            'model'   => $this->model,
            'timeout' => $this->timeout,
        ]);

        // =====================================================
        // ESSAI 1 : Http facade
        // =====================================================
        try {
            $response = Http::timeout($this->timeout)
                ->connectTimeout(30)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                    'Accept'        => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'       => $this->model,
                    'messages'    => [
                        [
                            'role'    => 'system',
                            'content' => 'Tu es un générateur de quiz. '
                                       . 'Réponds UNIQUEMENT en JSON valide.',
                        ],
                        [
                            'role'    => 'user',
                            'content' => $prompt,
                        ],
                    ],
                    'max_tokens'  => $this->maxTokens,
                    'temperature' => $this->temperature,
                    'stream'      => false,
                ]);

            if ($response->successful()) {
                $data = $response->json();

                if (isset($data['choices'][0]['message']['content'])) {
                    $content = $data['choices'][0]['message']['content'];
                    Log::info('DeepSeek: OK via Http', [
                        'length' => strlen($content),
                    ]);
                    return $content;
                }

                throw new \Exception('Format réponse invalide');
            }

            throw new \Exception(
                'HTTP ' . $response->status() . ': ' . $response->body()
            );

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::warning('DeepSeek Http failed, trying cURL', [
                'error' => $e->getMessage(),
            ]);
        } catch (\Exception $e) {
            // Si c'est une erreur API (pas connexion), propager
            if (!str_contains($e->getMessage(), 'cURL')
                && !str_contains($e->getMessage(), 'Connection')) {
                throw $e;
            }
            Log::warning('DeepSeek Http error, trying cURL', [
                'error' => $e->getMessage(),
            ]);
        }

        // =====================================================
        // ESSAI 2 : cURL direct
        // =====================================================
        return $this->callApiCurl($prompt);
    }

    // =========================================================
    // APPEL cURL DIRECT
    // =========================================================
    private function callApiCurl(string $prompt): string
    {
        Log::info('DeepSeek: cURL fallback');

        $payload = json_encode([
            'model'       => $this->model,
            'messages'    => [
                [
                    'role'    => 'system',
                    'content' => 'Tu es un générateur de quiz. '
                               . 'Réponds UNIQUEMENT en JSON valide.',
                ],
                [
                    'role'    => 'user',
                    'content' => $prompt,
                ],
            ],
            'max_tokens'  => $this->maxTokens,
            'temperature' => $this->temperature,
            'stream'      => false,
        ]);

        $ch = curl_init();
        curl_setopt_array($ch, [
            CURLOPT_URL            => $this->apiUrl,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_TIMEOUT        => $this->timeout,
            CURLOPT_CONNECTTIMEOUT => 30,
            CURLOPT_HTTPHEADER     => [
                'Authorization: Bearer ' . $this->apiKey,
                'Content-Type: application/json',
                'Accept: application/json',
            ],
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_SSL_VERIFYHOST => 0,
        ]);

        $body     = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error    = curl_error($ch);
        $errno    = curl_errno($ch);
        curl_close($ch);

        if ($errno !== 0) {
            throw new \Exception("cURL Error ({$errno}): {$error}");
        }

        if ($httpCode !== 200) {
            throw new \Exception(
                "API Error (HTTP {$httpCode}): " . substr($body, 0, 300)
            );
        }

        $data = json_decode($body, true);

        if (!isset($data['choices'][0]['message']['content'])) {
            throw new \Exception(
                'Format invalide: ' . substr($body, 0, 300)
            );
        }

        $content = $data['choices'][0]['message']['content'];
        Log::info('DeepSeek: OK via cURL', ['length' => strlen($content)]);

        return $content;
    }

    // =========================================================
    // PARSER LA RÉPONSE JSON
    // =========================================================
    private function parseResponse(string $rawContent): array
    {
        $content = trim($rawContent);

        // Supprimer markdown ```json ... ```
        $content = preg_replace('/^```json\s*/i', '', $content);
        $content = preg_replace('/^```\s*/i', '', $content);
        $content = preg_replace('/\s*```$/i', '', $content);
        $content = trim($content);

        // Essai 1 : parser directement
        $decoded = json_decode($content, true);

        if (json_last_error() === JSON_ERROR_NONE) {
            if (isset($decoded['questions'])) {
                return $decoded['questions'];
            }
        }

        // Essai 2 : extraire le JSON du texte
        if (preg_match('/\{\s*"questions"\s*:\s*\[.*\]\s*\}/s', $content, $matches)) {
            $decoded = json_decode($matches[0], true);
            if (json_last_error() === JSON_ERROR_NONE && isset($decoded['questions'])) {
                return $decoded['questions'];
            }
        }

        // Essai 3 : trouver n'importe quel JSON valide
        if (preg_match('/\{[\s\S]+\}/', $content, $matches)) {
            $decoded = json_decode($matches[0], true);
            if (json_last_error() === JSON_ERROR_NONE && isset($decoded['questions'])) {
                return $decoded['questions'];
            }
        }

        // Essai 4 : le JSON est peut-être tronqué → tenter de réparer
        $repaired = $this->repairTruncatedJson($content);
        if ($repaired) {
            $decoded = json_decode($repaired, true);
            if (json_last_error() === JSON_ERROR_NONE && isset($decoded['questions'])) {
                Log::warning('DeepSeek: JSON réparé (tronqué)');
                return $decoded['questions'];
            }
        }

        Log::error('DeepSeek Parse Error', [
            'error'   => json_last_error_msg(),
            'content' => substr($content, 0, 500),
        ]);

        throw new \Exception(
            'Impossible de parser la réponse DeepSeek. Réessayez.'
        );
    }

    // =========================================================
    // RÉPARER UN JSON TRONQUÉ
    // =========================================================
    private function repairTruncatedJson(string $json): ?string
    {
        // Trouver le dernier objet question complet
        // Chercher le dernier "}" qui ferme un objet question valide
        $lastCompletePos = 0;
        $depth = 0;
        $inString = false;
        $escape = false;

        for ($i = 0; $i < strlen($json); $i++) {
            $char = $json[$i];

            if ($escape) {
                $escape = false;
                continue;
            }

            if ($char === '\\') {
                $escape = true;
                continue;
            }

            if ($char === '"') {
                $inString = !$inString;
                continue;
            }

            if ($inString) continue;

            if ($char === '{') $depth++;
            if ($char === '}') {
                $depth--;
                if ($depth === 1) {
                    // On vient de fermer un objet question
                    $lastCompletePos = $i;
                }
            }
        }

        if ($lastCompletePos > 0) {
            // Couper après le dernier objet complet et fermer
            $repaired = substr($json, 0, $lastCompletePos + 1);
            $repaired .= ']}';
            return $repaired;
        }

        return null;
    }

    // =========================================================
    // SAUVEGARDER LES QUESTIONS D'UN ROUND
    // =========================================================
    private function saveRoundQuestions(
        Quiz  $quiz,
        int   $round,
        array $questionsData,
        int   $maxCount
    ): int {
        $saved      = 0;
        $orderStart = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $round)
                              ->max('question_order') ?? 0;

        $timer = match ($round) {
            1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
        };

        DB::beginTransaction();
        try {
            foreach ($questionsData as $index => $qData) {
                if ($index >= $maxCount) break;
                if (empty($qData['text'])) continue;

                $orderStart++;

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $round,
                    'question_order' => $orderStart,
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswers($question, $qData['answers'] ?? []);
                $saved++;
            }

            DB::commit();
            return $saved;

        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    // =========================================================
    // CRÉER LES 4 RÉPONSES
    // =========================================================
    private function createAnswers(Question $question, array $answersData): void
    {
        $letters    = ['A', 'B', 'C', 'D'];
        $hasCorrect = false;

        // Compléter si moins de 4 réponses
        while (count($answersData) < 4) {
            $idx = count($answersData);
            $answersData[] = [
                'letter'     => $letters[$idx] ?? 'D',
                'text'       => 'Réponse ' . ($letters[$idx] ?? 'D'),
                'is_correct' => false,
            ];
        }

        foreach ($answersData as $index => $aData) {
            if ($index >= 4) break;

            $letter    = strtoupper(trim($aData['letter'] ?? $letters[$index] ?? 'A'));
            $isCorrect = (bool) ($aData['is_correct'] ?? false);

            if (!in_array($letter, $letters)) {
                $letter = $letters[$index] ?? 'A';
            }

            if ($isCorrect) $hasCorrect = true;

            Answer::create([
                'question_id' => $question->id,
                'letter'      => $letter,
                'answer_text' => trim($aData['text'] ?? "Réponse {$letter}"),
                'is_correct'  => $isCorrect,
            ]);
        }

        // Auto-correction
        if (!$hasCorrect) {
            Answer::where('question_id', $question->id)
                  ->where('letter', 'A')
                  ->update(['is_correct' => true]);
        }

        $correctCount = Answer::where('question_id', $question->id)
                              ->where('is_correct', true)
                              ->count();

        if ($correctCount > 1) {
            $first = Answer::where('question_id', $question->id)
                           ->where('is_correct', true)
                           ->orderBy('letter')
                           ->first();

            Answer::where('question_id', $question->id)
                  ->where('is_correct', true)
                  ->where('id', '!=', $first->id)
                  ->update(['is_correct' => false]);
        }
    }

    // =========================================================
    // NORMALISER LA DIFFICULTÉ
    // =========================================================
    private function normalizeDifficulty(string $difficulty): string
    {
        $d = strtolower(trim($difficulty));
        return match (true) {
            in_array($d, ['easy', 'facile'])      => 'easy',
            in_array($d, ['hard', 'difficile'])    => 'hard',
            default                                => 'medium',
        };
    }

    // =========================================================
    // TESTER LA CONNEXION
    // =========================================================
    public function testConnection(): array
    {
        if (empty($this->apiKey)) {
            return [
                'success' => false,
                'message' => 'DEEPSEEK_API_KEY manquante dans .env',
            ];
        }

        try {
            $response = Http::timeout(30)
                ->connectTimeout(15)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'      => $this->model,
                    'messages'   => [
                        ['role' => 'user', 'content' => 'Dis OK'],
                    ],
                    'max_tokens' => 5,
                ]);

            return [
                'success' => $response->successful(),
                'message' => $response->successful()
                    ? 'Connexion DeepSeek OK ✅'
                    : 'HTTP ' . $response->status(),
            ];
        } catch (\Exception $e) {
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }
}
✅ DeepSeekController mis à jour
PHP

<?php
// app/Http/Controllers/Api/DeepSeekController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Services\DeepSeekService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class DeepSeekController extends Controller
{
    public function __construct(private DeepSeekService $deepSeekService) {}

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET
    // POST /api/v1/generate-quiz
    // =========================================================
    public function generateQuiz(Request $request): JsonResponse
    {
        // ✅ Augmenter le timeout PHP pour cette requête
        set_time_limit(300);

        $validated = $request->validate([
            'game_mode'      => 'required|in:1_player,2_players,3_players,all',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'custom_topic'   => 'nullable|string|max:200',
            'title'          => 'nullable|string|max:255',
        ]);

        // Valider cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id'])
            && !empty($validated['category_id'])) {
            $sub = Category::find($validated['subcategory_id']);
            if (!$sub || $sub->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'Sous-catégorie invalide.',
                ], 422);
            }
        }

        // Vérifier clé API
        if (empty(config('deepseek.api_key'))) {
            return response()->json([
                'success'  => false,
                'message'  => 'Clé API DeepSeek non configurée.',
                'solution' => 'Ajoutez DEEPSEEK_API_KEY dans .env',
            ], 503);
        }

        try {
            $result = $this->deepSeekService->generateFullQuiz(
                userId:        $request->user()->id,
                gameMode:      $validated['game_mode'],
                categoryId:    $validated['category_id'] ?? null,
                subcategoryId: $validated['subcategory_id'] ?? null,
                language:      $validated['language'] ?? 'fr',
                difficulty:    $validated['difficulty'] ?? 'mixed',
                customTopic:   $validated['custom_topic'] ?? null,
            );

            $quiz = $result['quiz'];

            if (!empty($validated['title'])) {
                $quiz->update(['title' => $validated['title']]);
                $quiz->refresh();
            }

            return response()->json([
                'success' => true,
                'message' => 'Quiz généré avec succès !',
                'data'    => [
                    'quiz_id'         => $result['quiz_id'],
                    'title'           => $quiz->title,
                    'total_questions' => $result['total_questions'],
                    'rounds'          => $result['rounds'],
                    'errors'          => $result['errors'] ?? [],
                    'quiz'            => [
                        'id'              => $quiz->id,
                        'quiz_id'         => $quiz->quiz_id,
                        'title'           => $quiz->title,
                        'category'        => $quiz->category?->name,
                        'subcategory'     => $quiz->subcategory?->name,
                        'difficulty'      => $quiz->difficulty,
                        'game_mode'       => $quiz->game_mode,
                        'status'          => $quiz->status,
                        'source'          => $quiz->source,
                        'questions_count' => $quiz->questions()->count(),
                    ],
                ],
            ], 201);

        } catch (\Exception $e) {
            Log::error('GenerateQuiz Error', [
                'message' => $e->getMessage(),
                'line'    => $e->getLine(),
            ]);

            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // REGÉNÉRER UN ROUND
    // POST /api/v1/quizzes/{quiz}/regenerate-round
    // =========================================================
    public function regenerateRound(Request $request, Quiz $quiz): JsonResponse
    {
        set_time_limit(120);

        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'round_number' => 'required|integer|in:1,2,3,4',
            'replace'      => 'nullable|boolean',
        ]);

        $round   = $validated['round_number'];
        $replace = $validated['replace'] ?? true;

        $config = config(
            "deepseek.questions_per_round.{$quiz->game_mode}",
            config('deepseek.questions_per_round.all')
        );
        $count = $config[$round] ?? 5;

        try {
            if ($replace) {
                $quiz->questions()
                     ->where('round_number', $round)
                     ->each(function ($question) {
                         $question->answers()->delete();
                         $question->delete();
                     });
            }

            $result = $this->deepSeekService->generateSingleRound(
                quiz:        $quiz,
                roundNumber: $round,
                count:       $count,
                difficulty:  $quiz->difficulty
            );

            return response()->json([
                'success' => true,
                'message' => "Round {$round} regénéré !",
                'data'    => [
                    'round'    => $result['round'],
                    'count'    => $result['count'],
                    'questions'=> collect($result['questions'])->map(fn($q) => [
                        'id'         => $q->id,
                        'text'       => $q->question_text,
                        'difficulty' => $q->difficulty,
                        'answers'    => $q->answers->map(fn($a) => [
                            'letter'     => $a->letter,
                            'text'       => $a->answer_text,
                            'is_correct' => $a->is_correct,
                        ]),
                    ]),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // TESTER LA CONNEXION
    // GET /api/v1/deepseek/test
    // =========================================================
    public function testConnection(): JsonResponse
    {
        $result = $this->deepSeekService->testConnection();

        return response()->json($result,
            $result['success'] ? 200 : 503
        );
    }

    // =========================================================
    // PRÉVISUALISER LA CONFIG
    // POST /api/v1/deepseek/preview-prompt
    // =========================================================
    public function previewPrompt(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'game_mode'      => 'required|in:1_player,2_players,3_players,all',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'custom_topic'   => 'nullable|string|max:200',
        ]);

        $topic = $validated['custom_topic'] ?? null;
        if (!$topic) {
            if (!empty($validated['subcategory_id'])) {
                $sub   = Category::find($validated['subcategory_id']);
                $cat   = $sub?->parent;
                $topic = ($cat?->name ?? '') . ' / ' . ($sub?->name ?? '');
            } elseif (!empty($validated['category_id'])) {
                $topic = Category::find($validated['category_id'])?->name
                         ?? 'Culture Générale';
            } else {
                $topic = 'Culture Générale';
            }
        }

        $config = config(
            "deepseek.questions_per_round.{$validated['game_mode']}",
            config('deepseek.questions_per_round.all')
        );

        return response()->json([
            'success' => true,
            'data'    => [
                'topic'       => $topic,
                'game_mode'   => $validated['game_mode'],
                'total'       => array_sum($config),
                'rounds'      => collect($config)->map(fn($c, $r) => [
                    'round' => $r,
                    'name'  => config("deepseek.round_names.{$r}"),
                    'count' => $c,
                ])->values(),
            ],
        ]);
    }
}
✅ Résumé des corrections
text

PROBLÈME 1 : JSON tronqué (28 questions = trop long)
✅ SOLUTION : Générer ROUND PAR ROUND (max 9 questions par requête)
              + Réparateur de JSON tronqué en fallback

PROBLÈME 2 : Timeout PHP 60s dépassé
✅ SOLUTION : set_time_limit(300) dans le controller
              + php.ini max_execution_time = 300
              + DEEPSEEK_TIMEOUT=180 dans .env

PROBLÈME 3 : SSL sur Windows
✅ SOLUTION : withoutVerifying() + fallback cURL avec SSL_VERIFYPEER=false
Bash

# Relancer après corrections :
php artisan config:clear
php artisan cache:clear
php artisan serve
Testez maintenant et dites-moi le résultat !





[2026-04-26 09:47:23] local.INFO: DeepSeek: Envoi du prompt {"topic":"Sport / Football","total":28,"mode":"3_players"}
[2026-04-26 09:47:23] local.INFO: DeepSeek API Call {"url":"https://api.deepseek.com/chat/completions","model":"deepseek-v4-flash","key":"sk-a19c393...","timeout":30}
[2026-04-26 09:47:23] local.INFO: DeepSeek: Sending request...
[2026-04-26 09:47:53] local.INFO: DeepSeek: Response received {"status":200}
[2026-04-26 09:47:53] local.INFO: DeepSeek: Content extracted {"length":7604}
[2026-04-26 09:47:53] local.INFO: DeepSeek: Réponse reçue {"length":7604}
[2026-04-26 09:47:53] local.ERROR: DeepSeek Parse Error {"error":"Syntax error","content":"{
"questions": [
{
"round": 1,
"text": "Combien de joueurs une équipe de football aligne-t-elle sur le terrain (hors remplaçants) ?",
"difficulty": "easy",
"answers": [
{"letter": "A", "text": "10", "is_correct": false},
{"letter": "B", "text": "11", "is_correct": true},
{"letter": "C", "text": "12", "is_correct": false},
{"letter": "D", "text": "9", "is_correct": false}
],
"explanation": "Au football, chaque équipe est"}
[2026-04-26 09:50:11] local.INFO: DeepSeek: Envoi du prompt {"topic":"Sport / Football","total":28,"mode":"3_players"}
[2026-04-26 09:50:11] local.INFO: DeepSeek API Call {"url":"https://api.deepseek.com/chat/completions","model":"deepseek-v4-flash","key":"sk-a19c393...","timeout":30}
[2026-04-26 09:50:11] local.INFO: DeepSeek: Sending request...
[2026-04-26 09:50:41] local.ERROR: DeepSeek Connection Failed {"error":"cURL error 28: Operation timed out after 30002 milliseconds with 0 bytes received (see https://curl.haxx.se/libcurl/c/libcurl-errors.html) for https://api.deepseek.com/chat/completions"}
[2026-04-26 09:50:41] local.INFO: DeepSeek: Trying cURL fallback...
[2026-04-26 09:51:11] local.ERROR: Maximum execution time of 60 seconds exceeded {"userId":1,"exception":"[object] (Symfony\Component\ErrorHandler\Error\FatalError(code: 0): Maximum execution time of 60 seconds exceeded at C:/Users/hxbeo/Documents/cours/neurona_arena/neurona-arena-backend/app/Services/DeepSeekService.php:322)
[stacktrace]
#0 {main}
"}


Max


Correction du problème Laravel - DeepSeek fonctionne dans Postman mais pas en Laravel
🔍 DIAGNOSTIC
text

API DeepSeek fonctionne dans Postman ✅
API DeepSeek échoue dans Laravel ❌

Cause probable : SSL Certificate sur Windows avec PHP/Laravel
✅ ÉTAPE 1 - Vérifier l'erreur exacte
Ouvrez storage/logs/laravel.log et cherchez la dernière erreur. Mais d'abord, corrigeons tout :

✅ ÉTAPE 2 - DeepSeekService CORRIGÉ COMPLET
PHP

<?php
// app/Services/DeepSeekService.php

namespace App\Services;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class DeepSeekService
{
    private string $apiKey;
    private string $apiUrl;
    private string $model;
    private int    $maxTokens;
    private float  $temperature;
    private int    $timeout;

    public function __construct()
    {
        $this->apiKey      = config('deepseek.api_key', '');
        $this->apiUrl      = config('deepseek.api_url',
                              'https://api.deepseek.com/v1/chat/completions');
        $this->model       = config('deepseek.model', 'deepseek-chat');
        $this->maxTokens   = (int) config('deepseek.max_tokens', 8192);
        $this->temperature = (float) config('deepseek.temperature', 0.7);
        $this->timeout     = (int) config('deepseek.timeout', 120);
    }

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET (4 ROUNDS)
    // =========================================================
    public function generateFullQuiz(
        int     $userId,
        string  $gameMode,
        ?int    $categoryId = null,
        ?int    $subcategoryId = null,
        string  $language = 'fr',
        string  $difficulty = 'mixed',
        ?string $customTopic = null
    ): array {
        // Vérifier la clé API
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        // Déterminer le thème
        $categoryName    = 'Culture Générale';
        $subcategoryName = null;

        if ($categoryId) {
            $category = Category::find($categoryId);
            if ($category) {
                $categoryName = $category->name;
            }
        }

        if ($subcategoryId) {
            $subcategory = Category::find($subcategoryId);
            if ($subcategory) {
                $subcategoryName = $subcategory->name;
            }
        }

        $topic = $customTopic ?? ($subcategoryName
            ? "{$categoryName} / {$subcategoryName}"
            : $categoryName);

        // Nombre de questions par round
        $questionsConfig = config(
            "deepseek.questions_per_round.{$gameMode}",
            config('deepseek.questions_per_round.all')
        );

        $totalQuestions = array_sum($questionsConfig);

        // Construire le prompt
        $prompt = $this->buildPrompt(
            $topic,
            $questionsConfig,
            $language,
            $difficulty
        );

        Log::info('DeepSeek: Envoi du prompt', [
            'topic'  => $topic,
            'total'  => $totalQuestions,
            'mode'   => $gameMode,
        ]);

        // Appeler l'API
        $rawResponse = $this->callApi($prompt);

        Log::info('DeepSeek: Réponse reçue', [
            'length' => strlen($rawResponse),
        ]);

        // Parser la réponse
        $questionsData = $this->parseResponse($rawResponse);

        Log::info('DeepSeek: Questions parsées', [
            'count' => count($questionsData),
        ]);

        // Valider
        $this->validateParsedData($questionsData, $totalQuestions);

        // Créer le quiz en DB
        $quiz = $this->createQuizFromData(
            $userId,
            $topic,
            $gameMode,
            $categoryId,
            $subcategoryId,
            $language,
            $difficulty,
            $questionsData,
            $questionsConfig,
            $prompt
        );

        return [
            'quiz'            => $quiz,
            'quiz_id'         => $quiz->quiz_id,
            'total_questions' => $totalQuestions,
            'rounds'          => $questionsConfig,
        ];
    }

    // =========================================================
    // GÉNÉRER UN SEUL ROUND
    // =========================================================
    public function generateSingleRound(
        Quiz   $quiz,
        int    $roundNumber,
        int    $count,
        string $difficulty = 'mixed'
    ): array {
        if (empty($this->apiKey)) {
            throw new \Exception('DEEPSEEK_API_KEY manquante dans .env');
        }

        $topic = $quiz->subcategory
            ? $quiz->category->name . ' / ' . $quiz->subcategory->name
            : ($quiz->category->name ?? 'Culture Générale');

        $roundName       = config(
            "deepseek.round_names.{$roundNumber}",
            "Round {$roundNumber}"
        );
        $roundDifficulty = config(
            "deepseek.round_difficulty.{$roundNumber}",
            'moyen'
        );

        $prompt = $this->buildSingleRoundPrompt(
            $topic,
            $roundNumber,
            $roundName,
            $count,
            $roundDifficulty,
            $quiz->language
        );

        $rawResponse   = $this->callApi($prompt);
        $questionsData = $this->parseResponse($rawResponse);

        $savedQuestions = $this->saveQuestionsToQuiz(
            $quiz,
            $roundNumber,
            $questionsData
        );

        return [
            'round'     => $roundNumber,
            'count'     => count($savedQuestions),
            'questions' => $savedQuestions,
        ];
    }

    // =========================================================
    // APPELER L'API DEEPSEEK - VERSION CORRIGÉE
    // =========================================================
    private function callApi(string $prompt): string
    {
        Log::info('DeepSeek API Call', [
            'url'     => $this->apiUrl,
            'model'   => $this->model,
            'key'     => substr($this->apiKey, 0, 10) . '...',
            'timeout' => $this->timeout,
        ]);

        try {
            // =============================================
            // MÉTHODE 1 : Http facade avec SSL désactivé
            // =============================================
            $pendingRequest = Http::timeout($this->timeout)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                    'Accept'        => 'application/json',
                ]);

            $payload = [
                'model'       => $this->model,
                'messages'    => [
                    [
                        'role'    => 'system',
                        'content' => 'Tu es un assistant spécialisé dans la '
                                   . 'création de quiz. Tu réponds UNIQUEMENT '
                                   . 'en JSON valide, sans texte additionnel.',
                    ],
                    [
                        'role'    => 'user',
                        'content' => $prompt,
                    ],
                ],
                'max_tokens'  => $this->maxTokens,
                'temperature' => $this->temperature,
                'stream'      => false,
            ];

            Log::info('DeepSeek: Sending request...');

            $response = $pendingRequest->post($this->apiUrl, $payload);

            Log::info('DeepSeek: Response received', [
                'status' => $response->status(),
            ]);

            if (!$response->successful()) {
                Log::error('DeepSeek API Error', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);
                throw new \Exception(
                    "Erreur API DeepSeek (HTTP {$response->status()}): "
                    . $response->body()
                );
            }

            $data = $response->json();

            if (!isset($data['choices'][0]['message']['content'])) {
                Log::error('DeepSeek Invalid Format', [
                    'data' => json_encode($data),
                ]);
                throw new \Exception(
                    'Format de réponse DeepSeek invalide.'
                );
            }

            $content = $data['choices'][0]['message']['content'];

            Log::info('DeepSeek: Content extracted', [
                'length' => strlen($content),
            ]);

            return $content;

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::error('DeepSeek Connection Failed', [
                'error' => $e->getMessage(),
            ]);

            // =============================================
            // MÉTHODE 2 : FALLBACK avec cURL direct
            // =============================================
            Log::info('DeepSeek: Trying cURL fallback...');
            return $this->callApiWithCurl($prompt);
        }
    }

    // =========================================================
    // FALLBACK : APPEL AVEC cURL NATIF
    // =========================================================
    private function callApiWithCurl(string $prompt): string
    {
        $payload = json_encode([
            'model'       => $this->model,
            'messages'    => [
                [
                    'role'    => 'system',
                    'content' => 'Tu es un assistant spécialisé dans la '
                               . 'création de quiz. Tu réponds UNIQUEMENT '
                               . 'en JSON valide, sans texte additionnel.',
                ],
                [
                    'role'    => 'user',
                    'content' => $prompt,
                ],
            ],
            'max_tokens'  => $this->maxTokens,
            'temperature' => $this->temperature,
            'stream'      => false,
        ]);

        $ch = curl_init();

        curl_setopt_array($ch, [
            CURLOPT_URL            => $this->apiUrl,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_TIMEOUT        => $this->timeout,
            CURLOPT_CONNECTTIMEOUT => 30,
            CURLOPT_HTTPHEADER     => [
                'Authorization: Bearer ' . $this->apiKey,
                'Content-Type: application/json',
                'Accept: application/json',
            ],
            // ✅ Désactiver la vérification SSL
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_SSL_VERIFYHOST => 0,
        ]);

        $responseBody = curl_exec($ch);
        $httpCode     = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlError    = curl_error($ch);
        $curlErrno    = curl_errno($ch);

        curl_close($ch);

        Log::info('DeepSeek cURL Result', [
            'http_code'  => $httpCode,
            'curl_error' => $curlError,
            'curl_errno' => $curlErrno,
            'body_len'   => strlen($responseBody ?: ''),
        ]);

        if ($curlErrno !== 0) {
            throw new \Exception(
                "cURL Error ({$curlErrno}): {$curlError}"
            );
        }

        if ($httpCode !== 200) {
            throw new \Exception(
                "DeepSeek API Error (HTTP {$httpCode}): {$responseBody}"
            );
        }

        $data = json_decode($responseBody, true);

        if (!isset($data['choices'][0]['message']['content'])) {
            throw new \Exception(
                'Format réponse DeepSeek invalide: ' . substr($responseBody, 0, 300)
            );
        }

        return $data['choices'][0]['message']['content'];
    }

    // =========================================================
    // CONSTRUIRE LE PROMPT COMPLET
    // =========================================================
    private function buildPrompt(
        string $topic,
        array  $questionsPerRound,
        string $language,
        string $difficulty
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        $roundDetails = '';
        foreach ($questionsPerRound as $round => $count) {
            $roundName = config("deepseek.round_names.{$round}");
            $roundDiff = config("deepseek.round_difficulty.{$round}");
            $roundDetails .= "  - Round {$round} \"{$roundName}\" : "
                           . "{$count} questions, difficulté {$roundDiff}\n";
        }

        $totalQ = array_sum($questionsPerRound);

        return <<<PROMPT
Tu es un générateur de quiz pour le jeu "Neurona Arena".
Génère exactement {$totalQ} questions QCM en {$langName} sur le thème : "{$topic}".

Chaque question doit avoir :
- Un texte de question clair et précis
- Exactement 4 propositions de réponse (A, B, C, D)
- Exactement 1 seule bonne réponse
- Une difficulté indiquée (easy, medium, hard)
- Une courte explication de la bonne réponse

Répartition par round :
{$roundDetails}

Les questions doivent être :
- Variées (pas de questions similaires)
- Vérifiables (informations exactes et à jour)
- Adaptées au thème demandé
- Les propositions fausses doivent être plausibles
- Les propositions ne doivent pas se répéter

Réponds UNIQUEMENT avec un JSON valide, sans aucun texte avant ou après.
Le format EXACT attendu est :

{
  "questions": [
    {
      "round": 1,
      "text": "Texte de la question ?",
      "difficulty": "easy",
      "answers": [
        {"letter": "A", "text": "Réponse A", "is_correct": false},
        {"letter": "B", "text": "Réponse B", "is_correct": true},
        {"letter": "C", "text": "Réponse C", "is_correct": false},
        {"letter": "D", "text": "Réponse D", "is_correct": false}
      ],
      "explanation": "Explication courte."
    }
  ]
}

IMPORTANT :
- Retourne UNIQUEMENT le JSON, rien d'autre
- Chaque question doit avoir exactement 4 réponses (A, B, C, D)
- Exactement 1 réponse correcte par question
- Le champ "round" doit correspondre aux rounds demandés
PROMPT;
    }

    // =========================================================
    // PROMPT POUR UN SEUL ROUND
    // =========================================================
    private function buildSingleRoundPrompt(
        string $topic,
        int    $roundNumber,
        string $roundName,
        int    $count,
        string $difficulty,
        string $language
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        return <<<PROMPT
Génère exactement {$count} questions QCM en {$langName} sur le thème "{$topic}".
Round {$roundNumber} "{$roundName}", difficulté {$difficulty}.

Chaque question : 4 réponses (A,B,C,D), 1 seule correcte, une explication courte.

Réponds UNIQUEMENT en JSON valide :

{
  "questions": [
    {
      "round": {$roundNumber},
      "text": "Question ?",
      "difficulty": "medium",
      "answers": [
        {"letter": "A", "text": "Réponse A", "is_correct": false},
        {"letter": "B", "text": "Réponse B", "is_correct": true},
        {"letter": "C", "text": "Réponse C", "is_correct": false},
        {"letter": "D", "text": "Réponse D", "is_correct": false}
      ],
      "explanation": "Explication."
    }
  ]
}
PROMPT;
    }

    // =========================================================
    // PARSER LA RÉPONSE
    // =========================================================
    private function parseResponse(string $rawContent): array
    {
        $content = trim($rawContent);

        // Supprimer les balises markdown
        if (str_starts_with($content, '```json')) {
            $content = substr($content, 7);
        } elseif (str_starts_with($content, '```')) {
            $content = substr($content, 3);
        }

        if (str_ends_with($content, '```')) {
            $content = substr($content, 0, -3);
        }

        $content = trim($content);

        $decoded = json_decode($content, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            // Tenter extraction
            $jsonMatch = $this->extractJsonFromText($content);
            if ($jsonMatch) {
                $decoded = json_decode($jsonMatch, true);
            }

            if (json_last_error() !== JSON_ERROR_NONE) {
                Log::error('DeepSeek Parse Error', [
                    'error'   => json_last_error_msg(),
                    'content' => substr($content, 0, 500),
                ]);
                throw new \Exception(
                    'Impossible de parser la réponse. Réessayez.'
                );
            }
        }

        if (!isset($decoded['questions']) || !is_array($decoded['questions'])) {
            throw new \Exception('Pas de questions dans la réponse.');
        }

        return $decoded['questions'];
    }

    // =========================================================
    // EXTRAIRE JSON DEPUIS TEXTE MIXTE
    // =========================================================
    private function extractJsonFromText(string $text): ?string
    {
        if (preg_match('/\{[\s\S]*\}/', $text, $matches)) {
            return $matches[0];
        }
        return null;
    }

    // =========================================================
    // VALIDER LES DONNÉES
    // =========================================================
    private function validateParsedData(
        array $questions,
        int   $expectedTotal
    ): void {
        if (count($questions) < $expectedTotal * 0.7) {
            throw new \Exception(
                "Questions insuffisantes : "
                . count($questions) . " / {$expectedTotal}"
            );
        }

        foreach ($questions as $index => $q) {
            $num = $index + 1;

            if (empty($q['text'])) {
                throw new \Exception("Question #{$num} : texte manquant.");
            }

            if (!isset($q['answers']) || count($q['answers']) !== 4) {
                Log::warning("Question #{$num} : ajustement réponses");
            }
        }
    }

    // =========================================================
    // CRÉER LE QUIZ EN DB
    // =========================================================
    private function createQuizFromData(
        int     $userId,
        string  $topic,
        string  $gameMode,
        ?int    $categoryId,
        ?int    $subcategoryId,
        string  $language,
        string  $difficulty,
        array   $questionsData,
        array   $questionsConfig,
        string  $prompt
    ): Quiz {
        DB::beginTransaction();

        try {
            $quiz = Quiz::create([
                'title'           => "Quiz {$topic}",
                'description'     => "Généré automatiquement sur : {$topic}",
                'user_id'         => $userId,
                'category_id'     => $categoryId,
                'subcategory_id'  => $subcategoryId,
                'language'        => $language,
                'source'          => 'deepseek',
                'status'          => 'draft',
                'difficulty'      => $difficulty,
                'game_mode'       => $gameMode,
                'is_public'       => false,
                'deepseek_prompt' => $prompt,
            ]);

            $roundOrders = [1 => 0, 2 => 0, 3 => 0, 4 => 0];

            foreach ($questionsData as $qData) {
                $round = isset($qData['round'])
                    ? intval($qData['round'])
                    : $this->assignRound($roundOrders, $questionsConfig);

                if ($round < 1 || $round > 4) {
                    $round = $this->assignRound(
                        $roundOrders,
                        $questionsConfig
                    );
                }

                $maxForRound = $questionsConfig[$round] ?? 9;
                if ($roundOrders[$round] >= $maxForRound) {
                    $round = $this->assignRound(
                        $roundOrders,
                        $questionsConfig
                    );
                }

                $roundOrders[$round]++;

                $timer = match ($round) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $round,
                    'question_order' => $roundOrders[$round],
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswersFromData(
                    $question,
                    $qData['answers'] ?? []
                );
            }

            DB::commit();

            return $quiz->fresh([
                'category:id,name,icon,color',
                'subcategory:id,name',
                'questions.answers',
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            throw new \Exception(
                'Erreur création quiz : ' . $e->getMessage()
            );
        }
    }

    // =========================================================
    // SAUVEGARDER QUESTIONS DANS UN QUIZ EXISTANT
    // =========================================================
    private function saveQuestionsToQuiz(
        Quiz  $quiz,
        int   $roundNumber,
        array $questionsData
    ): array {
        $saved = [];
        $currentMax = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $roundNumber)
                              ->max('question_order') ?? 0;

        DB::beginTransaction();
        try {
            foreach ($questionsData as $qData) {
                $currentMax++;

                $timer = match ($roundNumber) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $roundNumber,
                    'question_order' => $currentMax,
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswersFromData(
                    $question,
                    $qData['answers'] ?? []
                );

                $saved[] = $question->fresh('answers');
            }

            DB::commit();
            return $saved;

        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    // =========================================================
    // CRÉER LES RÉPONSES
    // =========================================================
    private function createAnswersFromData(
        Question $question,
        array    $answersData
    ): void {
        $letters    = ['A', 'B', 'C', 'D'];
        $hasCorrect = false;

        // Si pas assez de réponses, compléter
        while (count($answersData) < 4) {
            $idx = count($answersData);
            $answersData[] = [
                'letter'     => $letters[$idx] ?? 'D',
                'text'       => 'Réponse ' . ($letters[$idx] ?? 'D'),
                'is_correct' => false,
            ];
        }

        foreach ($answersData as $index => $aData) {
            if ($index >= 4) break;

            $letter    = strtoupper(
                trim($aData['letter'] ?? ($letters[$index] ?? 'A'))
            );
            $isCorrect = (bool) ($aData['is_correct'] ?? false);

            if (!in_array($letter, $letters)) {
                $letter = $letters[$index] ?? 'A';
            }

            if ($isCorrect) {
                $hasCorrect = true;
            }

            Answer::create([
                'question_id' => $question->id,
                'letter'      => $letter,
                'answer_text' => trim($aData['text'] ?? "Réponse {$letter}"),
                'is_correct'  => $isCorrect,
            ]);
        }

        // Auto-correction si aucune bonne réponse
        if (!$hasCorrect) {
            Answer::where('question_id', $question->id)
                  ->where('letter', 'A')
                  ->update(['is_correct' => true]);
        }

        // Auto-correction si plusieurs bonnes réponses
        $correctAnswers = Answer::where('question_id', $question->id)
                                ->where('is_correct', true)
                                ->orderBy('letter')
                                ->get();

        if ($correctAnswers->count() > 1) {
            Answer::where('question_id', $question->id)
                  ->where('is_correct', true)
                  ->where('id', '!=', $correctAnswers->first()->id)
                  ->update(['is_correct' => false]);
        }
    }

    // =========================================================
    // ASSIGNER UN ROUND
    // =========================================================
    private function assignRound(
        array $currentOrders,
        array $questionsConfig
    ): int {
        foreach ($questionsConfig as $round => $max) {
            if (($currentOrders[$round] ?? 0) < $max) {
                return $round;
            }
        }
        return 1;
    }

    // =========================================================
    // NORMALISER LA DIFFICULTÉ
    // =========================================================
    private function normalizeDifficulty(string $difficulty): string
    {
        $difficulty = strtolower(trim($difficulty));

        return match (true) {
            in_array($difficulty, ['easy', 'facile', 'simple'])       => 'easy',
            in_array($difficulty, ['hard', 'difficile', 'difficult']) => 'hard',
            default                                                   => 'medium',
        };
    }

    // =========================================================
    // TESTER LA CONNEXION
    // =========================================================
    public function testConnection(): array
    {
        if (empty($this->apiKey)) {
            return [
                'success' => false,
                'message' => 'DEEPSEEK_API_KEY manquante dans .env',
            ];
        }

        try {
            // Essayer avec Http facade
            $response = Http::timeout(30)
                ->withoutVerifying()
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'      => $this->model,
                    'messages'   => [
                        ['role' => 'user', 'content' => 'Dis OK'],
                    ],
                    'max_tokens' => 10,
                ]);

            if ($response->successful()) {
                return [
                    'success' => true,
                    'message' => 'Connexion DeepSeek OK ✅',
                    'method'  => 'Http facade',
                ];
            }

            return [
                'success' => false,
                'message' => 'HTTP ' . $response->status() . ': '
                           . $response->body(),
                'method'  => 'Http facade',
            ];

        } catch (\Exception $e) {
            // Fallback cURL
            try {
                $result = $this->callApiWithCurl(
                    'Réponds uniquement "OK"'
                );
                return [
                    'success' => true,
                    'message' => 'Connexion DeepSeek OK ✅ (via cURL)',
                    'method'  => 'cURL direct',
                ];
            } catch (\Exception $e2) {
                return [
                    'success' => false,
                    'message' => 'Échec Http: ' . $e->getMessage()
                               . ' | Échec cURL: ' . $e2->getMessage(),
                ];
            }
        }
    }
}
✅ TESTER MAINTENANT
Bash

# 1. Vider tous les caches
php artisan config:clear
php artisan cache:clear
php artisan route:clear

# 2. Tester la connexion d'abord
# GET http://127.0.0.1:8000/api/v1/deepseek/test

# 3. Si OK, tester la génération
# POST http://127.0.0.1:8000/api/v1/generate-quiz

# 4. Si toujours en erreur, vérifier le log
# Ouvrir storage/logs/laravel.log
Dites-moi le résultat du test et le contenu du laravel.log !





requête
POST https://api.deepseek.com/v1/chat/completions
Headers:
Authorization: Bearer sk-VOTRE_CLE_ICI
Content-Type: application/json

Body (raw JSON):
{
"model": "deepseek-chat",
"messages": [
{"role": "user", "content": "Dis bonjour"}
],
"max_tokens": 50
} , réussit dans Postman , mais ceci : http://127.0.0.1:8000/api/v1/generate-quiz ne réussit pas . Donc problème dans le code Laravel.


Max


Diagnostic et Correction de l'erreur de connexion DeepSeek
🔍 DIAGNOSTIC COMPLET
text

Causes possibles :
1. Clé API manquante ou incorrecte dans .env
2. URL API incorrecte
3. Problème SSL sur Windows (localhost)
4. Guzzle HTTP ne supporte pas le certificat SSL
5. Timeout trop court
6. Le modèle deepseek-chat n'est pas accessible
✅ ÉTAPE 1 - Vérifier votre .env
env

# Ouvrir neurona-arena-backend/.env
# Vérifier ces lignes :

DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
# ⚠️ La clé DOIT commencer par sk-
# ⚠️ Pas d'espace avant ou après

DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions
DEEPSEEK_MODEL=deepseek-chat
DEEPSEEK_MAX_TOKENS=8192
DEEPSEEK_TEMPERATURE=0.7
DEEPSEEK_TIMEOUT=120
Bash

# Après modification du .env, vider le cache
php artisan config:clear
php artisan cache:clear
✅ ÉTAPE 2 - Tester la clé API directement dans Postman
Bash

# Tester DIRECTEMENT l'API DeepSeek sans passer par Laravel
# Dans Postman, faire une nouvelle requête :

POST https://api.deepseek.com/v1/chat/completions
Headers:
  Authorization: Bearer sk-VOTRE_CLE_ICI
  Content-Type: application/json

Body (raw JSON):
{
    "model": "deepseek-chat",
    "messages": [
        {"role": "user", "content": "Dis bonjour"}
    ],
    "max_tokens": 50
}

# Si cette requête échoue → problème de clé API
# Si elle réussit → problème dans le code Laravel
✅ ÉTAPE 3 - Corriger le problème SSL sur Windows
PHP

<?php
// app/Services/DeepSeekService.php
// Remplacer la méthode callApi() complète :

private function callApi(string $prompt): string
{
    try {
        // ✅ CORRECTION SSL WINDOWS
        $response = Http::timeout($this->timeout)
            ->withoutVerifying()  // ← Désactiver SSL verify sur Windows
            ->withHeaders([
                'Authorization' => 'Bearer ' . $this->apiKey,
                'Content-Type'  => 'application/json',
                'Accept'        => 'application/json',
            ])
            ->post($this->apiUrl, [
                'model'       => $this->model,
                'messages'    => [
                    [
                        'role'    => 'system',
                        'content' => 'Tu es un assistant spécialisé dans la création '
                                   . 'de quiz. Tu réponds UNIQUEMENT en JSON valide, '
                                   . 'sans texte additionnel.',
                    ],
                    [
                        'role'    => 'user',
                        'content' => $prompt,
                    ],
                ],
                'max_tokens'  => $this->maxTokens,
                'temperature' => $this->temperature,
                'stream'      => false,
            ]);

        // Log de la réponse pour debug
        Log::info('DeepSeek Response', [
            'status' => $response->status(),
            'body'   => substr($response->body(), 0, 500),
        ]);

        if (!$response->successful()) {
            $errorBody = $response->body();
            Log::error('DeepSeek API Error', [
                'status' => $response->status(),
                'body'   => $errorBody,
            ]);
            throw new \Exception(
                "Erreur API DeepSeek (HTTP {$response->status()}): {$errorBody}"
            );
        }

        $data = $response->json();

        if (!isset($data['choices'][0]['message']['content'])) {
            Log::error('DeepSeek Response Format', [
                'data' => json_encode($data)
            ]);
            throw new \Exception('Format de réponse DeepSeek invalide.');
        }

        return $data['choices'][0]['message']['content'];

    } catch (\Illuminate\Http\Client\ConnectionException $e) {
        Log::error('DeepSeek Connection Error', [
            'error'   => $e->getMessage(),
            'api_url' => $this->apiUrl,
            'api_key' => substr($this->apiKey, 0, 10) . '...',
        ]);
        throw new \Exception(
            'Connexion impossible : ' . $e->getMessage()
        );
    } catch (\Exception $e) {
        Log::error('DeepSeek General Error', [
            'error' => $e->getMessage(),
        ]);
        throw $e;
    }
}
✅ ÉTAPE 4 - Méthode testConnection() corrigée aussi
PHP

<?php
// Dans app/Services/DeepSeekService.php
// Remplacer testConnection() :

public function testConnection(): array
{
    if (empty($this->apiKey)) {
        return [
            'success' => false,
            'message' => 'Clé API non configurée dans .env (DEEPSEEK_API_KEY).',
            'api_key' => 'MANQUANTE',
        ];
    }

    try {
        $response = Http::timeout(30)
            ->withoutVerifying() // ← Fix SSL Windows
            ->withHeaders([
                'Authorization' => 'Bearer ' . $this->apiKey,
                'Content-Type'  => 'application/json',
            ])
            ->post($this->apiUrl, [
                'model'      => $this->model,
                'messages'   => [
                    ['role' => 'user', 'content' => 'Réponds uniquement "OK"'],
                ],
                'max_tokens' => 10,
            ]);

        return [
            'success'    => $response->successful(),
            'status'     => $response->status(),
            'message'    => $response->successful()
                ? 'Connexion API DeepSeek OK ✅'
                : 'Erreur HTTP : ' . $response->status(),
            'api_url'    => $this->apiUrl,
            'model'      => $this->model,
            'api_key'    => substr($this->apiKey, 0, 8) . '...',
            'response'   => $response->successful()
                ? substr($response->body(), 0, 200)
                : $response->body(),
        ];

    } catch (\Illuminate\Http\Client\ConnectionException $e) {
        return [
            'success' => false,
            'message' => 'Connexion impossible : ' . $e->getMessage(),
            'api_url' => $this->apiUrl,
            'tip'     => 'Vérifiez votre connexion internet et la clé API.',
        ];
    } catch (\Exception $e) {
        return [
            'success' => false,
            'message' => 'Erreur : ' . $e->getMessage(),
        ];
    }
}
✅ ÉTAPE 5 - DeepSeekController avec meilleur debug
PHP

<?php
// app/Http/Controllers/Api/DeepSeekController.php
// Remplacer generateQuiz() pour avoir plus de détails sur l'erreur :

public function generateQuiz(Request $request): JsonResponse
{
    $validated = $request->validate([
        'game_mode'      => 'required|in:1_player,2_players,3_players,all',
        'category_id'    => 'nullable|exists:categories,id',
        'subcategory_id' => 'nullable|exists:categories,id',
        'language'       => 'nullable|in:fr,en,es,de,ar',
        'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
        'custom_topic'   => 'nullable|string|max:200',
        'title'          => 'nullable|string|max:255',
    ]);

    // Valider cohérence catégorie/sous-catégorie
    if (!empty($validated['subcategory_id']) && !empty($validated['category_id'])) {
        $subcategory = Category::find($validated['subcategory_id']);
        if (!$subcategory || $subcategory->parent_id != $validated['category_id']) {
            return response()->json([
                'success' => false,
                'message' => 'La sous-catégorie ne correspond pas à la catégorie.',
            ], 422);
        }
    }

    // Vérifier la clé API avant tout
    if (empty(config('deepseek.api_key'))) {
        return response()->json([
            'success' => false,
            'message' => 'Clé API DeepSeek non configurée.',
            'solution'=> 'Ajoutez DEEPSEEK_API_KEY dans votre fichier .env',
        ], 503);
    }

    try {
        $result = $this->deepSeekService->generateFullQuiz(
            userId:        $request->user()->id,
            gameMode:      $validated['game_mode'],
            categoryId:    $validated['category_id'] ?? null,
            subcategoryId: $validated['subcategory_id'] ?? null,
            language:      $validated['language'] ?? 'fr',
            difficulty:    $validated['difficulty'] ?? 'mixed',
            customTopic:   $validated['custom_topic'] ?? null,
        );

        $quiz = $result['quiz'];

        if (!empty($validated['title'])) {
            $quiz->update(['title' => $validated['title']]);
            $quiz->refresh();
        }

        return response()->json([
            'success' => true,
            'message' => 'Quiz généré avec succès par DeepSeek !',
            'data'    => [
                'quiz_id'         => $result['quiz_id'],
                'title'           => $quiz->title,
                'total_questions' => $result['total_questions'],
                'rounds'          => $result['rounds'],
                'quiz'            => [
                    'id'              => $quiz->id,
                    'quiz_id'         => $quiz->quiz_id,
                    'title'           => $quiz->title,
                    'description'     => $quiz->description,
                    'category'        => $quiz->category?->name,
                    'subcategory'     => $quiz->subcategory?->name,
                    'difficulty'      => $quiz->difficulty,
                    'game_mode'       => $quiz->game_mode,
                    'status'          => $quiz->status,
                    'source'          => $quiz->source,
                    'questions_count' => $quiz->questions()->count(),
                ],
            ],
        ], 201);

    } catch (\Exception $e) {

        // Log complet pour debug
        \Illuminate\Support\Facades\Log::error('GenerateQuiz Error', [
            'message' => $e->getMessage(),
            'file'    => $e->getFile(),
            'line'    => $e->getLine(),
            'trace'   => $e->getTraceAsString(),
        ]);

        return response()->json([
            'success' => false,
            'message' => $e->getMessage(),
            // Afficher le détail en mode debug
            'debug'   => config('app.debug') ? [
                'file'  => $e->getFile(),
                'line'  => $e->getLine(),
            ] : null,
        ], 500);
    }
}
✅ ÉTAPE 6 - Commande Artisan pour tester DeepSeek
PHP

<?php
// app/Console/Commands/TestDeepSeek.php

namespace App\Console\Commands;

use App\Services\DeepSeekService;
use Illuminate\Console\Command;

class TestDeepSeek extends Command
{
    protected $signature   = 'deepseek:test';
    protected $description = 'Tester la connexion API DeepSeek';

    public function handle(DeepSeekService $deepSeekService): void
    {
        $this->info('🔄 Test de connexion DeepSeek...');
        $this->newLine();

        // Afficher la config
        $this->table(
            ['Paramètre', 'Valeur'],
            [
                ['API URL',   config('deepseek.api_url')],
                ['Model',     config('deepseek.model')],
                ['Max Tokens',config('deepseek.max_tokens')],
                ['Timeout',   config('deepseek.timeout') . 's'],
                ['API Key',   substr(config('deepseek.api_key', ''), 0, 8) . '...'],
            ]
        );

        $this->newLine();

        if (empty(config('deepseek.api_key'))) {
            $this->error('❌ DEEPSEEK_API_KEY manquante dans .env');
            return;
        }

        $result = $deepSeekService->testConnection();

        if ($result['success']) {
            $this->info('✅ Connexion DeepSeek réussie !');
        } else {
            $this->error('❌ Échec : ' . $result['message']);

            $this->newLine();
            $this->warn('Solutions possibles :');
            $this->line('1. Vérifiez DEEPSEEK_API_KEY dans .env');
            $this->line('2. Vérifiez votre connexion internet');
            $this->line('3. Vérifiez que votre compte DeepSeek a du crédit');
            $this->line('4. Vérifiez l\'URL : https://api.deepseek.com/v1/chat/completions');
        }
    }
}
Bash

# Exécuter le test
php artisan deepseek:test

# Résultat attendu :
# ✅ Connexion DeepSeek réussie !
# ou
# ❌ Échec : [message d'erreur précis]
✅ ÉTAPE 7 - Vérifier les logs Laravel
Bash

# Voir les logs en temps réel
tail -f storage/logs/laravel.log

# Sur Windows (PowerShell) :
Get-Content storage\logs\laravel.log -Wait -Tail 50

# Ou simplement ouvrir :
# neurona-arena-backend/storage/logs/laravel.log
📋 Checklist de résolution
text

Suivez ces étapes dans l'ordre :

□ 1. php artisan config:clear
□ 2. Vérifier .env → DEEPSEEK_API_KEY=sk-xxxxx (pas d'espace)
□ 3. php artisan deepseek:test
□ 4. Tester l'API directement dans Postman (sans Laravel)
□ 5. Vérifier les logs : storage/logs/laravel.log
□ 6. Ajouter ->withoutVerifying() dans callApi()
□ 7. APP_DEBUG=true dans .env pour voir l'erreur complète

Erreurs fréquentes :
❌ "cURL error 60"     → Problème SSL → withoutVerifying()
❌ "cURL error 6"      → DNS/Internet → Vérifier connexion
❌ "401 Unauthorized"  → Mauvaise clé API
❌ "402 Payment"       → Compte DeepSeek sans crédit
❌ "429 Too Many"      → Rate limit → Attendre
❌ "Connection timeout"→ Timeout trop court ou réseau lent
Dites-moi ce que retourne php artisan deepseek:test et je corrigerai précisément !





I put this ; {
"game_mode": "3_players",
"category_id": 2,
"subcategory_id": 10,
"language": "fr",
"difficulty": "mixed",
"title": "Quiz Football Champions League"
} . Postman show 500
Internal Server Error : {
"success": false,
"message": "Impossible de se connecter à l'API DeepSeek. Vérifiez votre connexion."


Max


ÉTAPE 7/10 - DeepSeekController (Génération automatique via API DeepSeek)
7.1 - Configuration DeepSeek
PHP

<?php
// config/deepseek.php

return [
    // Clé API DeepSeek
    'api_key' => env('DEEPSEEK_API_KEY', ''),

    // URL de l'API
    'api_url' => env('DEEPSEEK_API_URL', 'https://api.deepseek.com/v1/chat/completions'),

    // Modèle utilisé
    'model' => env('DEEPSEEK_MODEL', 'deepseek-chat'),

    // Paramètres de génération
    'max_tokens'  => env('DEEPSEEK_MAX_TOKENS', 8192),
    'temperature' => env('DEEPSEEK_TEMPERATURE', 0.7),

    // Timeout en secondes
    'timeout' => env('DEEPSEEK_TIMEOUT', 120),

    // Nombre de questions par round selon le mode
    'questions_per_round' => [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        'all'       => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
    ],

    // Noms des rounds
    'round_names' => [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ],

    // Difficulté par round
    'round_difficulty' => [
        1 => 'facile à moyen',
        2 => 'moyen',
        3 => 'moyen à difficile',
        4 => 'difficile',
    ],
];
7.2 - DeepSeekService
PHP

<?php
// app/Services/DeepSeekService.php

namespace App\Services;

use App\Models\Answer;
use App\Models\Category;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class DeepSeekService
{
    private string $apiKey;
    private string $apiUrl;
    private string $model;
    private int    $maxTokens;
    private float  $temperature;
    private int    $timeout;

    public function __construct()
    {
        $this->apiKey      = config('deepseek.api_key');
        $this->apiUrl      = config('deepseek.api_url');
        $this->model       = config('deepseek.model');
        $this->maxTokens   = config('deepseek.max_tokens', 8192);
        $this->temperature = config('deepseek.temperature', 0.7);
        $this->timeout     = config('deepseek.timeout', 120);
    }

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET (4 ROUNDS)
    // =========================================================
    public function generateFullQuiz(
        int     $userId,
        string  $gameMode,
        ?int    $categoryId = null,
        ?int    $subcategoryId = null,
        string  $language = 'fr',
        string  $difficulty = 'mixed',
        ?string $customTopic = null
    ): array {
        // Vérifier la clé API
        if (empty($this->apiKey)) {
            throw new \Exception('Clé API DeepSeek non configurée.');
        }

        // Déterminer la catégorie/sous-catégorie
        $categoryName    = 'Culture Générale';
        $subcategoryName = null;

        if ($categoryId) {
            $category = Category::find($categoryId);
            if ($category) {
                $categoryName = $category->name;
            }
        }

        if ($subcategoryId) {
            $subcategory = Category::find($subcategoryId);
            if ($subcategory) {
                $subcategoryName = $subcategory->name;
            }
        }

        // Thème personnalisé ou catégorie
        $topic = $customTopic ?? ($subcategoryName
            ? "{$categoryName} / {$subcategoryName}"
            : $categoryName);

        // Nombre de questions par round
        $questionsConfig = config("deepseek.questions_per_round.{$gameMode}",
            config('deepseek.questions_per_round.all'));

        $totalQuestions = array_sum($questionsConfig);

        // Construire le prompt
        $prompt = $this->buildPrompt(
            $topic,
            $questionsConfig,
            $language,
            $difficulty
        );

        // Appeler l'API DeepSeek
        $rawResponse = $this->callApi($prompt);

        // Parser la réponse JSON
        $questionsData = $this->parseResponse($rawResponse);

        // Valider les données
        $this->validateParsedData($questionsData, $totalQuestions);

        // Créer le quiz en base de données
        $quiz = $this->createQuizFromData(
            $userId,
            $topic,
            $gameMode,
            $categoryId,
            $subcategoryId,
            $language,
            $difficulty,
            $questionsData,
            $questionsConfig,
            $prompt
        );

        return [
            'quiz'            => $quiz,
            'quiz_id'         => $quiz->quiz_id,
            'total_questions' => $totalQuestions,
            'rounds'          => $questionsConfig,
        ];
    }

    // =========================================================
    // GÉNÉRER UN SEUL ROUND (pour regénération partielle)
    // =========================================================
    public function generateSingleRound(
        Quiz   $quiz,
        int    $roundNumber,
        int    $count,
        string $difficulty = 'mixed'
    ): array {
        if (empty($this->apiKey)) {
            throw new \Exception('Clé API DeepSeek non configurée.');
        }

        $topic = $quiz->subcategory
            ? $quiz->category->name . ' / ' . $quiz->subcategory->name
            : ($quiz->category->name ?? 'Culture Générale');

        $roundName       = config("deepseek.round_names.{$roundNumber}", "Round {$roundNumber}");
        $roundDifficulty = config("deepseek.round_difficulty.{$roundNumber}", 'moyen');

        $prompt = $this->buildSingleRoundPrompt(
            $topic,
            $roundNumber,
            $roundName,
            $count,
            $roundDifficulty,
            $quiz->language
        );

        $rawResponse   = $this->callApi($prompt);
        $questionsData = $this->parseResponse($rawResponse);

        // Sauvegarder les questions dans le quiz existant
        $savedQuestions = $this->saveQuestionsToQuiz(
            $quiz,
            $roundNumber,
            $questionsData
        );

        return [
            'round'     => $roundNumber,
            'count'     => count($savedQuestions),
            'questions' => $savedQuestions,
        ];
    }

    // =========================================================
    // CONSTRUIRE LE PROMPT COMPLET (4 ROUNDS)
    // =========================================================
    private function buildPrompt(
        string $topic,
        array  $questionsPerRound,
        string $language,
        string $difficulty
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        $roundDetails = '';
        foreach ($questionsPerRound as $round => $count) {
            $roundName = config("deepseek.round_names.{$round}");
            $roundDiff = config("deepseek.round_difficulty.{$round}");
            $roundDetails .= "  - Round {$round} \"{$roundName}\" : {$count} questions, difficulté {$roundDiff}\n";
        }

        $totalQ = array_sum($questionsPerRound);

        return <<<PROMPT
Tu es un générateur de quiz pour le jeu "Neurona Arena".
Génère exactement {$totalQ} questions QCM en {$langName} sur le thème : "{$topic}".

Chaque question doit avoir :
- Un texte de question clair et précis
- Exactement 4 propositions de réponse (A, B, C, D)
- Exactement 1 seule bonne réponse
- Une difficulté indiquée (easy, medium, hard)
- Une courte explication de la bonne réponse

Répartition par round :
{$roundDetails}

Les questions doivent être :
- Variées (pas de questions similaires)
- Vérifiables (informations exactes et à jour)
- Adaptées au thème demandé
- Les propositions fausses doivent être plausibles et crédibles
- Les propositions ne doivent pas se répéter

Réponds UNIQUEMENT avec un JSON valide, sans aucun texte avant ou après.
Le format EXACT attendu est :

{
  "questions": [
    {
      "round": 1,
      "text": "Texte de la question ?",
      "difficulty": "easy",
      "answers": [
        {"letter": "A", "text": "Réponse A", "is_correct": false},
        {"letter": "B", "text": "Réponse B", "is_correct": true},
        {"letter": "C", "text": "Réponse C", "is_correct": false},
        {"letter": "D", "text": "Réponse D", "is_correct": false}
      ],
      "explanation": "Explication courte de la bonne réponse."
    }
  ]
}

IMPORTANT :
- Retourne UNIQUEMENT le JSON, rien d'autre
- Chaque question doit avoir exactement 4 réponses (A, B, C, D)
- Exactement 1 réponse correcte par question
- Le champ "round" doit correspondre aux rounds demandés
- Le champ "difficulty" doit être "easy", "medium" ou "hard"
PROMPT;
    }

    // =========================================================
    // CONSTRUIRE LE PROMPT POUR UN SEUL ROUND
    // =========================================================
    private function buildSingleRoundPrompt(
        string $topic,
        int    $roundNumber,
        string $roundName,
        int    $count,
        string $difficulty,
        string $language
    ): string {
        $langName = match ($language) {
            'fr' => 'français',
            'en' => 'anglais',
            'es' => 'espagnol',
            'de' => 'allemand',
            'ar' => 'arabe',
            default => 'français',
        };

        return <<<PROMPT
Tu es un générateur de quiz pour le jeu "Neurona Arena".
Génère exactement {$count} questions QCM en {$langName} sur le thème : "{$topic}".

Ces questions sont pour le Round {$roundNumber} "{$roundName}".
Niveau de difficulté : {$difficulty}.

Chaque question doit avoir :
- Un texte de question clair et précis
- Exactement 4 propositions de réponse (A, B, C, D)
- Exactement 1 seule bonne réponse
- Une difficulté indiquée (easy, medium, hard)
- Une courte explication de la bonne réponse

Réponds UNIQUEMENT avec un JSON valide :

{
  "questions": [
    {
      "round": {$roundNumber},
      "text": "Texte de la question ?",
      "difficulty": "medium",
      "answers": [
        {"letter": "A", "text": "Réponse A", "is_correct": false},
        {"letter": "B", "text": "Réponse B", "is_correct": true},
        {"letter": "C", "text": "Réponse C", "is_correct": false},
        {"letter": "D", "text": "Réponse D", "is_correct": false}
      ],
      "explanation": "Explication courte."
    }
  ]
}

IMPORTANT : Retourne UNIQUEMENT le JSON valide, rien d'autre.
PROMPT;
    }

    // =========================================================
    // APPELER L'API DEEPSEEK
    // =========================================================
    private function callApi(string $prompt): string
    {
        try {
            $response = Http::timeout($this->timeout)
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                    'Accept'        => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'       => $this->model,
                    'messages'    => [
                        [
                            'role'    => 'system',
                            'content' => 'Tu es un assistant spécialisé dans la création de quiz. '
                                       . 'Tu réponds UNIQUEMENT en JSON valide, sans texte additionnel.',
                        ],
                        [
                            'role'    => 'user',
                            'content' => $prompt,
                        ],
                    ],
                    'max_tokens'  => $this->maxTokens,
                    'temperature' => $this->temperature,
                    'stream'      => false,
                ]);

            if (!$response->successful()) {
                $errorBody = $response->body();
                Log::error('DeepSeek API Error', [
                    'status' => $response->status(),
                    'body'   => $errorBody,
                ]);
                throw new \Exception(
                    "Erreur API DeepSeek (HTTP {$response->status()}): {$errorBody}"
                );
            }

            $data = $response->json();

            if (!isset($data['choices'][0]['message']['content'])) {
                Log::error('DeepSeek Response Format', ['data' => $data]);
                throw new \Exception('Format de réponse DeepSeek invalide.');
            }

            return $data['choices'][0]['message']['content'];

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::error('DeepSeek Connection Error', ['error' => $e->getMessage()]);
            throw new \Exception(
                'Impossible de se connecter à l\'API DeepSeek. Vérifiez votre connexion.'
            );
        }
    }

    // =========================================================
    // PARSER LA RÉPONSE JSON DE DEEPSEEK
    // =========================================================
    private function parseResponse(string $rawContent): array
    {
        // Nettoyer la réponse (supprimer les balises markdown si présentes)
        $content = trim($rawContent);

        // Supprimer ```json ... ```
        if (str_starts_with($content, '```json')) {
            $content = substr($content, 7);
        } elseif (str_starts_with($content, '```')) {
            $content = substr($content, 3);
        }

        if (str_ends_with($content, '```')) {
            $content = substr($content, 0, -3);
        }

        $content = trim($content);

        // Essayer de parser le JSON
        $decoded = json_decode($content, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            // Tentative de récupération : chercher le JSON dans le texte
            $jsonMatch = $this->extractJsonFromText($content);
            if ($jsonMatch) {
                $decoded = json_decode($jsonMatch, true);
            }

            if (json_last_error() !== JSON_ERROR_NONE) {
                Log::error('DeepSeek Parse Error', [
                    'error'   => json_last_error_msg(),
                    'content' => substr($content, 0, 500),
                ]);
                throw new \Exception(
                    'Impossible de parser la réponse de DeepSeek. Réessayez.'
                );
            }
        }

        if (!isset($decoded['questions']) || !is_array($decoded['questions'])) {
            throw new \Exception('Le format de réponse ne contient pas de questions.');
        }

        return $decoded['questions'];
    }

    // =========================================================
    // EXTRAIRE UN JSON DEPUIS UN TEXTE MIXTE
    // =========================================================
    private function extractJsonFromText(string $text): ?string
    {
        // Chercher un objet JSON qui commence par { et finit par }
        if (preg_match('/\{[\s\S]*\}/', $text, $matches)) {
            return $matches[0];
        }
        return null;
    }

    // =========================================================
    // VALIDER LES DONNÉES PARSÉES
    // =========================================================
    private function validateParsedData(array $questions, int $expectedTotal): void
    {
        if (count($questions) < $expectedTotal * 0.7) {
            throw new \Exception(
                "Nombre insuffisant de questions générées : "
                . count($questions) . " sur {$expectedTotal} attendues."
            );
        }

        foreach ($questions as $index => $q) {
            $num = $index + 1;

            // Vérifier les champs obligatoires
            if (empty($q['text'])) {
                throw new \Exception("Question #{$num} : texte manquant.");
            }

            if (!isset($q['answers']) || !is_array($q['answers'])) {
                throw new \Exception("Question #{$num} : réponses manquantes.");
            }

            if (count($q['answers']) !== 4) {
                throw new \Exception(
                    "Question #{$num} : {$q['text']} - doit avoir 4 réponses, "
                    . count($q['answers']) . " trouvées."
                );
            }

            // Vérifier exactement 1 bonne réponse
            $correctCount = 0;
            foreach ($q['answers'] as $a) {
                if (isset($a['is_correct']) && $a['is_correct'] === true) {
                    $correctCount++;
                }
            }

            if ($correctCount !== 1) {
                // Auto-correction : mettre la première comme correcte
                Log::warning("Question #{$num} : {$correctCount} bonnes réponses. Auto-correction.");
            }
        }
    }

    // =========================================================
    // CRÉER LE QUIZ EN BASE DE DONNÉES
    // =========================================================
    private function createQuizFromData(
        int     $userId,
        string  $topic,
        string  $gameMode,
        ?int    $categoryId,
        ?int    $subcategoryId,
        string  $language,
        string  $difficulty,
        array   $questionsData,
        array   $questionsConfig,
        string  $prompt
    ): Quiz {
        DB::beginTransaction();

        try {
            // Créer le quiz
            $quiz = Quiz::create([
                'title'          => "Quiz {$topic}",
                'description'    => "Quiz généré automatiquement par DeepSeek sur le thème : {$topic}",
                'user_id'        => $userId,
                'category_id'    => $categoryId,
                'subcategory_id' => $subcategoryId,
                'language'       => $language,
                'source'         => 'deepseek',
                'status'         => 'draft',
                'difficulty'     => $difficulty,
                'game_mode'      => $gameMode,
                'is_public'      => false,
                'deepseek_prompt'=> $prompt,
            ]);

            // Compteur d'ordre par round
            $roundOrders = [1 => 0, 2 => 0, 3 => 0, 4 => 0];

            // Distribuer les questions dans les rounds
            foreach ($questionsData as $qData) {
                $round = isset($qData['round'])
                    ? intval($qData['round'])
                    : $this->assignRound($roundOrders, $questionsConfig);

                // Vérifier que le round est valide (1-4)
                if ($round < 1 || $round > 4) {
                    $round = $this->assignRound($roundOrders, $questionsConfig);
                }

                // Vérifier que le round n'est pas plein
                $maxForRound = $questionsConfig[$round] ?? 9;
                if ($roundOrders[$round] >= $maxForRound) {
                    $round = $this->assignRound($roundOrders, $questionsConfig);
                }

                $roundOrders[$round]++;

                // Déterminer le timer selon le round
                $timer = match ($round) {
                    1 => 15,
                    2 => 8,
                    3 => 12,
                    4 => 15,
                    default => 15,
                };

                // Déterminer la difficulté
                $qDifficulty = $this->normalizeDifficulty(
                    $qData['difficulty'] ?? 'medium'
                );

                // Créer la question
                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $round,
                    'question_order' => $roundOrders[$round],
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $qDifficulty,
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                // Créer les 4 réponses
                $this->createAnswersFromData($question, $qData['answers']);
            }

            DB::commit();

            return $quiz->fresh([
                'category:id,name,icon,color',
                'subcategory:id,name',
                'questions.answers',
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('DeepSeek Quiz Creation Error', [
                'error' => $e->getMessage(),
            ]);
            throw new \Exception(
                'Erreur lors de la création du quiz : ' . $e->getMessage()
            );
        }
    }

    // =========================================================
    // SAUVEGARDER DES QUESTIONS DANS UN QUIZ EXISTANT
    // =========================================================
    private function saveQuestionsToQuiz(
        Quiz  $quiz,
        int   $roundNumber,
        array $questionsData
    ): array {
        $saved = [];
        $currentMax = Question::where('quiz_id', $quiz->id)
                              ->where('round_number', $roundNumber)
                              ->max('question_order') ?? 0;

        DB::beginTransaction();
        try {
            foreach ($questionsData as $qData) {
                $currentMax++;

                $timer = match ($roundNumber) {
                    1 => 15, 2 => 8, 3 => 12, 4 => 15, default => 15,
                };

                $question = Question::create([
                    'quiz_id'        => $quiz->id,
                    'round_number'   => $roundNumber,
                    'question_order' => $currentMax,
                    'question_text'  => trim($qData['text']),
                    'media_type'     => 'none',
                    'media_url'      => null,
                    'difficulty'     => $this->normalizeDifficulty(
                        $qData['difficulty'] ?? 'medium'
                    ),
                    'timer_seconds'  => $timer,
                    'explanation'    => trim($qData['explanation'] ?? ''),
                ]);

                $this->createAnswersFromData($question, $qData['answers']);

                $saved[] = $question->fresh('answers');
            }

            DB::commit();
            return $saved;

        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    // =========================================================
    // CRÉER LES RÉPONSES DEPUIS LES DONNÉES PARSÉES
    // =========================================================
    private function createAnswersFromData(
        Question $question,
        array    $answersData
    ): void {
        $letters      = ['A', 'B', 'C', 'D'];
        $hasCorrect   = false;

        foreach ($answersData as $index => $aData) {
            $letter    = $aData['letter'] ?? ($letters[$index] ?? $letters[0]);
            $letter    = strtoupper(trim($letter));
            $isCorrect = (bool) ($aData['is_correct'] ?? false);

            // S'assurer qu'on a au moins 1 bonne réponse
            if ($isCorrect) {
                $hasCorrect = true;
            }

            // Éviter lettre invalide
            if (!in_array($letter, $letters)) {
                $letter = $letters[$index] ?? 'A';
            }

            Answer::create([
                'question_id' => $question->id,
                'letter'      => $letter,
                'answer_text' => trim($aData['text'] ?? "Réponse {$letter}"),
                'is_correct'  => $isCorrect,
            ]);
        }

        // Si aucune bonne réponse, mettre la première comme correcte
        if (!$hasCorrect) {
            Answer::where('question_id', $question->id)
                  ->where('letter', 'A')
                  ->update(['is_correct' => true]);

            Log::warning("Auto-correction: question #{$question->id} - réponse A définie comme correcte.");
        }

        // Si plusieurs bonnes réponses, garder seulement la première
        $correctAnswers = Answer::where('question_id', $question->id)
                                ->where('is_correct', true)
                                ->orderBy('letter')
                                ->get();

        if ($correctAnswers->count() > 1) {
            Answer::where('question_id', $question->id)
                  ->where('is_correct', true)
                  ->where('id', '!=', $correctAnswers->first()->id)
                  ->update(['is_correct' => false]);

            Log::warning("Auto-correction: question #{$question->id} - multiple réponses correctes réduites à 1.");
        }
    }

    // =========================================================
    // ASSIGNER UN ROUND (quand le round n'est pas spécifié)
    // =========================================================
    private function assignRound(
        array $currentOrders,
        array $questionsConfig
    ): int {
        // Trouver le premier round qui n'est pas plein
        foreach ($questionsConfig as $round => $max) {
            if (($currentOrders[$round] ?? 0) < $max) {
                return $round;
            }
        }
        // Fallback : round 1
        return 1;
    }

    // =========================================================
    // NORMALISER LA DIFFICULTÉ
    // =========================================================
    private function normalizeDifficulty(string $difficulty): string
    {
        $difficulty = strtolower(trim($difficulty));

        return match (true) {
            in_array($difficulty, ['easy', 'facile', 'simple'])       => 'easy',
            in_array($difficulty, ['hard', 'difficile', 'difficult']) => 'hard',
            default                                                   => 'medium',
        };
    }

    // =========================================================
    // VÉRIFIER SI L'API EST ACCESSIBLE
    // =========================================================
    public function testConnection(): array
    {
        if (empty($this->apiKey)) {
            return [
                'success' => false,
                'message' => 'Clé API non configurée.',
            ];
        }

        try {
            $response = Http::timeout(10)
                ->withHeaders([
                    'Authorization' => 'Bearer ' . $this->apiKey,
                    'Content-Type'  => 'application/json',
                ])
                ->post($this->apiUrl, [
                    'model'      => $this->model,
                    'messages'   => [
                        ['role' => 'user', 'content' => 'Dis "OK"'],
                    ],
                    'max_tokens' => 10,
                ]);

            return [
                'success' => $response->successful(),
                'status'  => $response->status(),
                'message' => $response->successful()
                    ? 'Connexion API DeepSeek OK.'
                    : 'Erreur : ' . $response->body(),
            ];

        } catch (\Exception $e) {
            return [
                'success' => false,
                'message' => 'Connexion impossible : ' . $e->getMessage(),
            ];
        }
    }
}
7.3 - DeepSeekController
PHP

<?php
// app/Http/Controllers/Api/DeepSeekController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Services\DeepSeekService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DeepSeekController extends Controller
{
    public function __construct(private DeepSeekService $deepSeekService) {}

    // =========================================================
    // GÉNÉRER UN QUIZ COMPLET AUTOMATIQUEMENT
    // POST /api/v1/generate-quiz
    // =========================================================
    public function generateQuiz(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'game_mode'      => 'required|in:1_player,2_players,3_players,all',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'custom_topic'   => 'nullable|string|max:200',
            'title'          => 'nullable|string|max:255',
        ], [
            'game_mode.required' => 'Le mode de jeu est obligatoire.',
            'game_mode.in'       => 'Mode invalide. Choisir : 1_player, 2_players, 3_players ou all.',
            'category_id.exists' => 'Catégorie introuvable.',
            'custom_topic.max'   => 'Le thème personnalisé ne peut pas dépasser 200 caractères.',
        ]);

        // Valider cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id']) && !empty($validated['category_id'])) {
            $subcategory = Category::find($validated['subcategory_id']);
            if (!$subcategory || $subcategory->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'La sous-catégorie ne correspond pas à la catégorie.',
                ], 422);
            }
        }

        // Valider que category_id est bien une racine
        if (!empty($validated['category_id'])) {
            $cat = Category::find($validated['category_id']);
            if ($cat && !is_null($cat->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Sélectionnez une catégorie principale.',
                ], 422);
            }
        }

        try {
            $result = $this->deepSeekService->generateFullQuiz(
                userId:         $request->user()->id,
                gameMode:       $validated['game_mode'],
                categoryId:     $validated['category_id'] ?? null,
                subcategoryId:  $validated['subcategory_id'] ?? null,
                language:       $validated['language'] ?? 'fr',
                difficulty:     $validated['difficulty'] ?? 'mixed',
                customTopic:    $validated['custom_topic'] ?? null,
            );

            $quiz = $result['quiz'];

            // Mettre à jour le titre si fourni
            if (!empty($validated['title'])) {
                $quiz->update(['title' => $validated['title']]);
                $quiz->refresh();
            }

            return response()->json([
                'success' => true,
                'message' => 'Quiz généré avec succès par DeepSeek !',
                'data'    => [
                    'quiz_id'         => $result['quiz_id'],
                    'title'           => $quiz->title,
                    'total_questions' => $result['total_questions'],
                    'rounds'          => $result['rounds'],
                    'quiz'            => [
                        'id'              => $quiz->id,
                        'quiz_id'         => $quiz->quiz_id,
                        'title'           => $quiz->title,
                        'description'     => $quiz->description,
                        'category'        => $quiz->category?->name,
                        'subcategory'     => $quiz->subcategory?->name,
                        'difficulty'      => $quiz->difficulty,
                        'game_mode'       => $quiz->game_mode,
                        'status'          => $quiz->status,
                        'source'          => $quiz->source,
                        'questions_count' => $quiz->questions()->count(),
                    ],
                ],
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // REGÉNÉRER UN ROUND SPÉCIFIQUE D'UN QUIZ
    // POST /api/v1/quizzes/{quiz}/regenerate-round
    // =========================================================
    public function regenerateRound(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'round_number' => 'required|integer|in:1,2,3,4',
            'replace'      => 'nullable|boolean',
        ], [
            'round_number.required' => 'Le numéro de round est obligatoire.',
            'round_number.in'       => 'Le round doit être 1, 2, 3 ou 4.',
        ]);

        $round   = $validated['round_number'];
        $replace = $validated['replace'] ?? true;

        // Nombre de questions nécessaires pour ce round
        $config = config("deepseek.questions_per_round.{$quiz->game_mode}",
            config('deepseek.questions_per_round.all'));
        $count = $config[$round] ?? 5;

        try {
            // Supprimer les questions existantes du round si replace
            if ($replace) {
                $quiz->questions()
                     ->where('round_number', $round)
                     ->each(function ($question) {
                         $question->answers()->delete();
                         $question->delete();
                     });
            }

            $result = $this->deepSeekService->generateSingleRound(
                quiz:        $quiz,
                roundNumber: $round,
                count:       $count,
                difficulty:  $quiz->difficulty
            );

            return response()->json([
                'success' => true,
                'message' => "Round {$round} regénéré avec succès !",
                'data'    => [
                    'round'          => $result['round'],
                    'questions_added'=> $result['count'],
                    'questions'      => collect($result['questions'])->map(fn($q) => [
                        'id'         => $q->id,
                        'text'       => $q->question_text,
                        'difficulty' => $q->difficulty,
                        'answers'    => $q->answers->map(fn($a) => [
                            'letter'     => $a->letter,
                            'text'       => $a->answer_text,
                            'is_correct' => $a->is_correct,
                        ]),
                    ]),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // TESTER LA CONNEXION API DEEPSEEK
    // GET /api/v1/deepseek/test
    // =========================================================
    public function testConnection(): JsonResponse
    {
        $result = $this->deepSeekService->testConnection();

        return response()->json([
            'success' => $result['success'],
            'message' => $result['message'],
            'data'    => $result,
        ], $result['success'] ? 200 : 503);
    }

    // =========================================================
    // PRÉVISUALISER LE PROMPT SANS APPELER L'API
    // POST /api/v1/deepseek/preview-prompt
    // =========================================================
    public function previewPrompt(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'game_mode'      => 'required|in:1_player,2_players,3_players,all',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'custom_topic'   => 'nullable|string|max:200',
        ]);

        // Déterminer le thème
        $topic = $validated['custom_topic'] ?? null;
        if (!$topic) {
            if (!empty($validated['subcategory_id'])) {
                $sub   = Category::find($validated['subcategory_id']);
                $cat   = $sub?->parent;
                $topic = ($cat ? $cat->name : '') . ' / ' . ($sub ? $sub->name : '');
            } elseif (!empty($validated['category_id'])) {
                $cat   = Category::find($validated['category_id']);
                $topic = $cat?->name ?? 'Culture Générale';
            } else {
                $topic = 'Culture Générale';
            }
        }

        $config = config("deepseek.questions_per_round.{$validated['game_mode']}",
            config('deepseek.questions_per_round.all'));

        $total = array_sum($config);

        return response()->json([
            'success' => true,
            'data'    => [
                'topic'            => $topic,
                'game_mode'        => $validated['game_mode'],
                'language'         => $validated['language'] ?? 'fr',
                'difficulty'       => $validated['difficulty'] ?? 'mixed',
                'questions_config' => $config,
                'total_questions'  => $total,
                'rounds_detail'    => collect($config)->map(fn($count, $round) => [
                    'round'      => $round,
                    'name'       => config("deepseek.round_names.{$round}"),
                    'count'      => $count,
                    'difficulty' => config("deepseek.round_difficulty.{$round}"),
                ])->values(),
                'estimated_time'   => "~" . ceil($total * 1.5) . " secondes",
            ],
        ]);
    }
}
7.4 - Enregistrer DeepSeekService dans AppServiceProvider
PHP

<?php
// app/Providers/AppServiceProvider.php

namespace App\Providers;

use App\Services\DeepSeekService;
use App\Services\MediaService;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(MediaService::class, function ($app) {
            return new MediaService();
        });

        $this->app->singleton(DeepSeekService::class, function ($app) {
            return new DeepSeekService();
        });
    }

    public function boot(): void
    {
        //
    }
}
7.5 - Routes API mise à jour
PHP

<?php
// routes/api.php - Ajouter dans le groupe auth:sanctum

use App\Http\Controllers\Api\DeepSeekController;

Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

    // ... routes existantes ...

    // =========================================================
    // DEEPSEEK - GÉNÉRATION AUTOMATIQUE
    // =========================================================

    // Générer un quiz complet
    Route::post(
        '/generate-quiz',
        [DeepSeekController::class, 'generateQuiz']
    );

    // Regénérer un round spécifique
    Route::post(
        '/quizzes/{quiz}/regenerate-round',
        [DeepSeekController::class, 'regenerateRound']
    );

    // Tester la connexion API
    Route::get(
        '/deepseek/test',
        [DeepSeekController::class, 'testConnection']
    );

    // Prévisualiser la configuration avant génération
    Route::post(
        '/deepseek/preview-prompt',
        [DeepSeekController::class, 'previewPrompt']
    );
});
7.6 - .env - Configuration
env

# DeepSeek API
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions
DEEPSEEK_MODEL=deepseek-chat
DEEPSEEK_MAX_TOKENS=8192
DEEPSEEK_TEMPERATURE=0.7
DEEPSEEK_TIMEOUT=120
7.7 - Tests Postman
Test 1 : Tester la connexion
Bash

GET http://localhost:8000/api/v1/deepseek/test
Authorization: Bearer {token}

# Response :
{
    "success": true,
    "message": "Connexion API DeepSeek OK.",
    "data": {
        "success": true,
        "status": 200,
        "message": "Connexion API DeepSeek OK."
    }
}
Test 2 : Prévisualiser avant génération
Bash

POST http://localhost:8000/api/v1/deepseek/preview-prompt
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
    "game_mode": "3_players",
    "category_id": 2,
    "subcategory_id": 10,
    "language": "fr",
    "difficulty": "mixed"
}

# Response :
{
    "success": true,
    "data": {
        "topic": "Sport / Football",
        "game_mode": "3_players",
        "language": "fr",
        "difficulty": "mixed",
        "questions_config": {"1": 9, "2": 8, "3": 6, "4": 5},
        "total_questions": 28,
        "rounds_detail": [
            {"round": 1, "name": "La Sélection", "count": 9, "difficulty": "facile à moyen"},
            {"round": 2, "name": "Le Face à Face Rapide", "count": 8, "difficulty": "moyen"},
            {"round": 3, "name": "Le Défi", "count": 6, "difficulty": "moyen à difficile"},
            {"round": 4, "name": "La Finale Ultime", "count": 5, "difficulty": "difficile"}
        ],
        "estimated_time": "~42 secondes"
    }
}
Test 3 : Générer un quiz complet
Bash

POST http://localhost:8000/api/v1/generate-quiz
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
    "game_mode": "3_players",
    "category_id": 2,
    "subcategory_id": 10,
    "language": "fr",
    "difficulty": "mixed",
    "title": "Quiz Football Champions League"
}

# Response :
{
    "success": true,
    "message": "Quiz généré avec succès par DeepSeek !",
    "data": {
        "quiz_id": "NASP3847KM5R",
        "title": "Quiz Football Champions League",
        "total_questions": 28,
        "rounds": {"1": 9, "2": 8, "3": 6, "4": 5},
        "quiz": {
            "id": 5,
            "quiz_id": "NASP3847KM5R",
            "title": "Quiz Football Champions League",
            "category": "Sport",
            "subcategory": "Football",
            "difficulty": "mixed",
            "game_mode": "3_players",
            "status": "draft",
            "source": "deepseek",
            "questions_count": 28
        }
    }
}
Test 4 : Regénérer un round
Bash

POST http://localhost:8000/api/v1/quizzes/NASP3847KM5R/regenerate-round
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
    "round_number": 2,
    "replace": true
}

# Response :
{
    "success": true,
    "message": "Round 2 regénéré avec succès !",
    "data": {
        "round": 2,
        "questions_added": 8,
        "questions": [...]
    }
}
Test 5 : Thème personnalisé (sans catégorie)
Bash

POST http://localhost:8000/api/v1/generate-quiz
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
    "game_mode": "2_players",
    "language": "fr",
    "difficulty": "hard",
    "custom_topic": "Les présidents de la République française",
    "title": "Quiz Présidents Français"
}
✅ RÉCAPITULATIF ÉTAPE 7
Élément	Status
config/deepseek.php	✅
DeepSeekService complet	✅
Appel API DeepSeek avec prompt structuré	✅
Parsing JSON robuste (nettoyage markdown)	✅
Validation données générées	✅
Auto-correction bonne réponse	✅
Distribution questions par round	✅
Création quiz + questions + réponses en transaction	✅
DeepSeekController complet	✅
Génération quiz complet (4 rounds)	✅
Regénération d'un round spécifique	✅
Test de connexion API	✅
Prévisualisation prompt	✅
Thème personnalisé (custom_topic)	✅
Support 5 langues (fr/en/es/de/ar)	✅
Enregistrement singleton	✅
Voulez-vous continuer avec l'Étape 8/10 : Export JSON final pour Neurona Arena + endpoint GET /game/{quiz_id} optimisé ?





ETAPE 7


Max


Correction de l'erreur url() sur Storage
🔍 DIAGNOSTIC
text

Le problème : La méthode url() n'est pas reconnue par l'IDE 
sur Storage::disk('public') car le type de retour de disk() 
est Filesystem qui n'expose pas url() directement dans certains cas.

Mais le code FONCTIONNE en réalité - c'est juste l'IDE qui ne 
reconnaît pas la méthode.
✅ SOLUTIONS
Solution 1 : Utiliser Storage::url() directement (Recommandée)
PHP

// Au lieu de :
$url = Storage::disk('public')->url($fullPath);

// Utiliser :
$url = Storage::url($fullPath);

// Ou plus explicite :
$url = asset('storage/' . $fullPath);
Solution 2 : Ajouter un PHPDoc pour l'IDE
PHP

/** @var \Illuminate\Filesystem\FilesystemAdapter $disk */
$disk = Storage::disk('public');
$url  = $disk->url($fullPath);
Solution 3 : Helper config + asset
PHP

$url = config('app.url') . '/storage/' . $fullPath;
✅ MediaController CORRIGÉ COMPLET
PHP

<?php
// app/Http/Controllers/Api/MediaController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MediaController extends Controller
{
    private ImageManager $imageManager;

    public function __construct()
    {
        $this->imageManager = new ImageManager(new Driver());
    }

    // =========================================================
    // UPLOAD IMAGE POUR UNE QUESTION
    // POST /api/v1/upload/image
    // =========================================================
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image'       => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,gif,webp',
                'max:' . config('media.max_image_size_kb', 2048),
            ],
            'question_id' => 'nullable|exists:questions,id',
        ], [
            'image.required' => 'Aucune image fournie.',
            'image.image'    => 'Le fichier doit être une image.',
            'image.mimes'    => 'Formats acceptés : JPG, PNG, GIF, WEBP.',
            'image.max'      => 'L\'image ne doit pas dépasser 2 MB.',
        ]);

        // Vérifier accès si question_id fourni
        if ($request->question_id) {
            $question = Question::find($request->question_id);
            if ($question) {
                $quiz = $question->quiz;
                if ($quiz->user_id !== $request->user()->id
                    && $request->user()->role !== 'superadmin') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Accès non autorisé.',
                    ], 403);
                }
            }
        }

        try {
            $file   = $request->file('image');
            $result = $this->processAndStoreImage($file);

            // Mettre à jour la question si question_id fourni
            if ($request->question_id) {
                $question = Question::find($request->question_id);
                if ($question) {
                    $this->deleteOldMedia($question);
                    $question->update([
                        'media_type' => 'image',
                        'media_url'  => $result['url'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Image uploadée avec succès.',
                'data'    => $result,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // UPLOAD AUDIO POUR UNE QUESTION
    // POST /api/v1/upload/audio
    // =========================================================
    public function uploadAudio(Request $request): JsonResponse
    {
        $request->validate([
            'audio'       => [
                'required',
                'file',
                'mimes:mp3,wav,ogg,m4a,aac,mpeg',
                'max:' . config('media.max_audio_size_kb', 10240),
            ],
            'question_id' => 'nullable|exists:questions,id',
        ], [
            'audio.required' => 'Aucun fichier audio fourni.',
            'audio.mimes'    => 'Formats acceptés : MP3, WAV, OGG, M4A, AAC.',
            'audio.max'      => 'Le fichier audio ne doit pas dépasser 10 MB.',
        ]);

        // Vérifier accès si question_id fourni
        if ($request->question_id) {
            $question = Question::find($request->question_id);
            if ($question) {
                $quiz = $question->quiz;
                if ($quiz->user_id !== $request->user()->id
                    && $request->user()->role !== 'superadmin') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Accès non autorisé.',
                    ], 403);
                }
            }
        }

        try {
            $file   = $request->file('audio');
            $result = $this->storeAudio($file);

            // Mettre à jour la question si question_id fourni
            if ($request->question_id) {
                $question = Question::find($request->question_id);
                if ($question) {
                    $this->deleteOldMedia($question);
                    $question->update([
                        'media_type' => 'audio',
                        'media_url'  => $result['url'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Audio uploadé avec succès.',
                'data'    => $result,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UN MÉDIA
    // DELETE /api/v1/upload
    // =========================================================
    public function deleteMedia(Request $request): JsonResponse
    {
        $request->validate([
            'question_id' => 'required|exists:questions,id',
        ], [
            'question_id.required' => 'L\'ID de la question est obligatoire.',
            'question_id.exists'   => 'Question introuvable.',
        ]);

        $question = Question::find($request->question_id);

        // Vérifier accès
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        if (!$question->media_url || $question->media_type === 'none') {
            return response()->json([
                'success' => false,
                'message' => 'Cette question n\'a pas de média associé.',
            ], 404);
        }

        // Supprimer le fichier
        $this->deleteOldMedia($question);

        // Mettre à jour la question
        $question->update([
            'media_type' => 'none',
            'media_url'  => null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Média supprimé avec succès.',
        ]);
    }

    // =========================================================
    // REMPLACER UN MÉDIA (image ou audio)
    // POST /api/v1/upload/replace
    // =========================================================
    public function replaceMedia(Request $request): JsonResponse
    {
        $request->validate([
            'question_id' => 'required|exists:questions,id',
            'type'        => 'required|in:image,audio',
            'file'        => 'required|file',
        ]);

        $question = Question::find($request->question_id);

        // Vérifier accès
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        try {
            // Supprimer l'ancien média
            $this->deleteOldMedia($question);

            $file   = $request->file('file');
            $result = [];

            if ($request->type === 'image') {
                $allowedExt = config('media.allowed_image_extensions', ['jpg','jpeg','png','webp','gif']);
                if (!in_array(strtolower($file->getClientOriginalExtension()), $allowedExt)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Format image non autorisé.',
                    ], 422);
                }
                $result = $this->processAndStoreImage($file);
            } else {
                $allowedExt = config('media.allowed_audio_extensions', ['mp3','wav','ogg','m4a','aac']);
                if (!in_array(strtolower($file->getClientOriginalExtension()), $allowedExt)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Format audio non autorisé.',
                    ], 422);
                }
                $result = $this->storeAudio($file);
            }

            // Mettre à jour la question
            $question->update([
                'media_type' => $request->type,
                'media_url'  => $result['url'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Média remplacé avec succès.',
                'data'    => $result,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // LISTER LES MÉDIAS D'UN QUIZ
    // GET /api/v1/quizzes/{quiz}/media
    // =========================================================
    public function listQuizMedia(Request $request, $quizId): JsonResponse
    {
        $quiz = \App\Models\Quiz::where('quiz_id', $quizId)->firstOrFail();

        // Vérifier accès
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $questions = $quiz->questions()
                          ->where('media_type', '!=', 'none')
                          ->whereNotNull('media_url')
                          ->get(['id', 'round_number', 'question_order',
                                 'question_text', 'media_type', 'media_url']);

        $mediaList = $questions->map(function ($q) {
            return [
                'question_id'    => $q->id,
                'round_number'   => $q->round_number,
                'question_order' => $q->question_order,
                'question_text'  => Str::limit($q->question_text, 50),
                'media_type'     => $q->media_type,
                'media_url'      => $q->media_url,
                'file_size'      => $this->getFileSize($q->media_url),
            ];
        });

        $stats = [
            'total_media'  => $mediaList->count(),
            'total_images' => $questions->where('media_type', 'image')->count(),
            'total_audio'  => $questions->where('media_type', 'audio')->count(),
        ];

        return response()->json([
            'success' => true,
            'data'    => [
                'stats' => $stats,
                'media' => $mediaList,
            ],
        ]);
    }

    // =========================================================
    // TRAITEMENT ET STOCKAGE IMAGE
    // =========================================================
    private function processAndStoreImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = config('media.image_path', 'questions/images');
        $fullPath  = $directory . '/' . $filename;

        // Traitement avec Intervention Image
        $image = $this->imageManager->read($file->getRealPath());

        // Redimensionner si trop grande
        $maxWidth  = config('media.image_max_width', 1920);
        $maxHeight = config('media.image_max_height', 1080);

        if ($image->width() > $maxWidth || $image->height() > $maxHeight) {
            $image->scaleDown(width: $maxWidth, height: $maxHeight);
        }

        // Encoder en WebP
        $encoded = $image->toWebp(quality: config('media.image_quality', 85));

        // Stocker
        Storage::disk('public')->put($fullPath, $encoded);

        // ✅ CORRECTION : Générer l'URL correctement
        $url      = $this->getStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'image',
            'mime_type'     => 'image/webp',
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'dimensions'    => [
                'width'  => $image->width(),
                'height' => $image->height(),
            ],
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // STOCKAGE AUDIO
    // =========================================================
    private function storeAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = config('media.audio_path', 'questions/audio');
        $fullPath  = $directory . '/' . $filename;

        // Stocker
        Storage::disk('public')->putFileAs($directory, $file, $filename);

        // ✅ CORRECTION : Générer l'URL correctement
        $url      = $this->getStorageUrl($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'audio',
            'mime_type'     => $file->getMimeType(),
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'duration'      => null,
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // ✅ HELPER : GÉNÉRER L'URL DE STOCKAGE
    // =========================================================
    private function getStorageUrl(string $path): string
    {
        // Méthode 1 : Utiliser asset() - fonctionne toujours
        return asset('storage/' . $path);

        // Alternative - Méthode 2 : Config manuelle
        // return config('app.url') . '/storage/' . $path;

        // Alternative - Méthode 3 : Storage facade avec cast
        // /** @var \Illuminate\Filesystem\FilesystemAdapter $disk */
        // $disk = Storage::disk('public');
        // return $disk->url($path);
    }

    // =========================================================
    // SUPPRIMER L'ANCIEN MÉDIA D'UNE QUESTION
    // =========================================================
    private function deleteOldMedia(Question $question): void
    {
        if (!$question->media_url || $question->media_type === 'none') {
            return;
        }

        $path = $this->extractPathFromUrl($question->media_url);

        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }

    // =========================================================
    // EXTRAIRE LE PATH DEPUIS UNE URL
    // =========================================================
    private function extractPathFromUrl(string $url): ?string
    {
        // Ex: http://localhost:8000/storage/questions/images/uuid.webp
        // → questions/images/uuid.webp

        // Méthode 1 : Chercher /storage/
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        // Méthode 2 : URL complète avec config
        $storageUrl = config('app.url') . '/storage/';
        if (str_contains($url, $storageUrl)) {
            return str_replace($storageUrl, '', $url);
        }

        return null;
    }

    // =========================================================
    // OBTENIR LA TAILLE D'UN FICHIER DEPUIS SON URL
    // =========================================================
    private function getFileSize(string $url): ?array
    {
        try {
            $path = $this->extractPathFromUrl($url);
            if ($path && Storage::disk('public')->exists($path)) {
                $bytes = Storage::disk('public')->size($path);
                return [
                    'bytes' => $bytes,
                    'kb'    => round($bytes / 1024, 2),
                    'mb'    => round($bytes / 1024 / 1024, 2),
                ];
            }
        } catch (\Exception $e) {
            // Silence
        }
        return null;
    }
}
✅ MediaService CORRIGÉ
PHP

<?php
// app/Services/MediaService.php

namespace App\Services;

use App\Models\Question;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MediaService
{
    private ImageManager $imageManager;

    public function __construct()
    {
        $this->imageManager = new ImageManager(new Driver());
    }

    // =========================================================
    // VALIDER ET UPLOADER UN MÉDIA
    // =========================================================
    public function handleUpload(
        UploadedFile $file,
        string       $type,
        ?Question    $question = null
    ): array {
        if ($type === 'image') {
            $result = $this->processImage($file);
        } else {
            $result = $this->processAudio($file);
        }

        if ($question) {
            $this->deleteQuestionMedia($question);
            $question->update([
                'media_type' => $type,
                'media_url'  => $result['url'],
            ]);
        }

        return $result;
    }

    // =========================================================
    // TRAITER UNE IMAGE
    // =========================================================
    public function processImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = 'questions/images';
        $fullPath  = $directory . '/' . $filename;

        $image = $this->imageManager->read($file->getRealPath());

        if ($image->width() > 1920 || $image->height() > 1080) {
            $image->scaleDown(width: 1920, height: 1080);
        }

        $encoded = $image->toWebp(quality: 85);
        Storage::disk('public')->put($fullPath, $encoded);

        return [
            'url'      => $this->getStorageUrl($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'image',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // TRAITER UN AUDIO
    // =========================================================
    public function processAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = 'questions/audio';
        $fullPath  = $directory . '/' . $filename;

        Storage::disk('public')->putFileAs($directory, $file, $filename);

        return [
            'url'      => $this->getStorageUrl($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'audio',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // ✅ HELPER : GÉNÉRER L'URL DE STOCKAGE
    // =========================================================
    public function getStorageUrl(string $path): string
    {
        return asset('storage/' . $path);
    }

    // =========================================================
    // SUPPRIMER LE MÉDIA D'UNE QUESTION
    // =========================================================
    public function deleteQuestionMedia(Question $question): bool
    {
        if (!$question->media_url || $question->media_type === 'none') {
            return false;
        }

        $path = $this->extractPath($question->media_url);

        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
            return true;
        }

        return false;
    }

    // =========================================================
    // SUPPRIMER TOUS LES MÉDIAS D'UN QUIZ
    // =========================================================
    public function deleteAllQuizMedia(int $quizId): int
    {
        $questions = Question::where('quiz_id', $quizId)
                             ->where('media_type', '!=', 'none')
                             ->whereNotNull('media_url')
                             ->get();

        $deleted = 0;
        foreach ($questions as $question) {
            if ($this->deleteQuestionMedia($question)) {
                $deleted++;
            }
        }

        return $deleted;
    }

    // =========================================================
    // EXTRAIRE LE PATH RELATIF DEPUIS UNE URL
    // =========================================================
    public function extractPath(string $url): ?string
    {
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        $storageUrl = config('app.url') . '/storage/';
        if (str_contains($url, $storageUrl)) {
            return str_replace($storageUrl, '', $url);
        }

        return null;
    }

    // =========================================================
    // VÉRIFIER SI UN FICHIER EXISTE
    // =========================================================
    public function exists(string $url): bool
    {
        $path = $this->extractPath($url);
        return $path ? Storage::disk('public')->exists($path) : false;
    }
}
📋 Récapitulatif des corrections
text

PROBLÈME :
Storage::disk('public')->url($path) 
→ L'IDE ne reconnaît pas url() sur le type retourné

SOLUTION :
Créer un helper getStorageUrl() qui utilise asset() :

private function getStorageUrl(string $path): string
{
    return asset('storage/' . $path);
}

POURQUOI asset() FONCTIONNE :
→ asset() génère l'URL complète : http://localhost:8000/storage/path
→ C'est la méthode recommandée par Laravel
→ Compatible avec tous les environnements (local, production)
Voulez-vous continuer avec l'Étape 7/10 : DeepSeekController (génération automatique de quiz via l'API DeepSeek) ?





url here url($fullPath); is mark error by my editor : $url = Storage::disk('public')->url($fullPath);


Max


ÉTAPE 6/10 - MediaController (Upload Images + Audio)
6.1 - Configuration Storage + Validation
PHP

<?php
// config/media.php
// Créer ce fichier de configuration

return [
    // Tailles maximales
    'max_image_size_kb' => 2048,  // 2 MB
    'max_audio_size_kb' => 10240, // 10 MB

    // Extensions autorisées
    'allowed_image_extensions' => ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    'allowed_audio_extensions' => ['mp3', 'wav', 'ogg', 'm4a', 'aac'],

    // Dimensions image
    'image_max_width'  => 1920,
    'image_max_height' => 1080,
    'image_quality'    => 85,

    // Dossiers de stockage
    'image_path' => 'questions/images',
    'audio_path' => 'questions/audio',
];
6.2 - Installation Intervention Image
Bash

composer require intervention/image:^3.0
6.3 - MediaController Complet
PHP

<?php
// app/Http/Controllers/Api/MediaController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MediaController extends Controller
{
    private ImageManager $imageManager;

    public function __construct()
    {
        $this->imageManager = new ImageManager(new Driver());
    }

    // =========================================================
    // UPLOAD IMAGE POUR UNE QUESTION
    // POST /api/v1/upload/image
    // =========================================================
    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image'       => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,gif,webp',
                'max:' . config('media.max_image_size_kb', 2048),
            ],
            'question_id' => 'nullable|exists:questions,id',
        ], [
            'image.required' => 'Aucune image fournie.',
            'image.image'    => 'Le fichier doit être une image.',
            'image.mimes'    => 'Formats acceptés : JPG, PNG, GIF, WEBP.',
            'image.max'      => 'L\'image ne doit pas dépasser 2 MB.',
        ]);

        // Vérifier accès si question_id fourni
        if ($request->question_id) {
            $question = Question::find($request->question_id);
            if ($question) {
                $quiz = $question->quiz;
                if ($quiz->user_id !== $request->user()->id
                    && $request->user()->role !== 'superadmin') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Accès non autorisé.',
                    ], 403);
                }
            }
        }

        try {
            $file     = $request->file('image');
            $result   = $this->processAndStoreImage($file);

            // Mettre à jour la question si question_id fourni
            if ($request->question_id) {
                $question = Question::find($request->question_id);
                if ($question) {
                    // Supprimer l'ancienne image si elle existe
                    $this->deleteOldMedia($question);

                    $question->update([
                        'media_type' => 'image',
                        'media_url'  => $result['url'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Image uploadée avec succès.',
                'data'    => $result,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // UPLOAD AUDIO POUR UNE QUESTION
    // POST /api/v1/upload/audio
    // =========================================================
    public function uploadAudio(Request $request): JsonResponse
    {
        $request->validate([
            'audio'       => [
                'required',
                'file',
                'mimes:mp3,wav,ogg,m4a,aac,mpeg',
                'max:' . config('media.max_audio_size_kb', 10240),
            ],
            'question_id' => 'nullable|exists:questions,id',
        ], [
            'audio.required' => 'Aucun fichier audio fourni.',
            'audio.mimes'    => 'Formats acceptés : MP3, WAV, OGG, M4A, AAC.',
            'audio.max'      => 'Le fichier audio ne doit pas dépasser 10 MB.',
        ]);

        // Vérifier accès si question_id fourni
        if ($request->question_id) {
            $question = Question::find($request->question_id);
            if ($question) {
                $quiz = $question->quiz;
                if ($quiz->user_id !== $request->user()->id
                    && $request->user()->role !== 'superadmin') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Accès non autorisé.',
                    ], 403);
                }
            }
        }

        try {
            $file   = $request->file('audio');
            $result = $this->storeAudio($file);

            // Mettre à jour la question si question_id fourni
            if ($request->question_id) {
                $question = Question::find($request->question_id);
                if ($question) {
                    // Supprimer l'ancien audio si existant
                    $this->deleteOldMedia($question);

                    $question->update([
                        'media_type' => 'audio',
                        'media_url'  => $result['url'],
                    ]);
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Audio uploadé avec succès.',
                'data'    => $result,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'upload : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UN MÉDIA
    // DELETE /api/v1/upload
    // =========================================================
    public function deleteMedia(Request $request): JsonResponse
    {
        $request->validate([
            'question_id' => 'required|exists:questions,id',
        ], [
            'question_id.required' => 'L\'ID de la question est obligatoire.',
            'question_id.exists'   => 'Question introuvable.',
        ]);

        $question = Question::find($request->question_id);

        // Vérifier accès
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        if (!$question->media_url || $question->media_type === 'none') {
            return response()->json([
                'success' => false,
                'message' => 'Cette question n\'a pas de média associé.',
            ], 404);
        }

        // Supprimer le fichier
        $this->deleteOldMedia($question);

        // Mettre à jour la question
        $question->update([
            'media_type' => 'none',
            'media_url'  => null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Média supprimé avec succès.',
        ]);
    }

    // =========================================================
    // REMPLACER UN MÉDIA (image ou audio)
    // POST /api/v1/upload/replace
    // =========================================================
    public function replaceMedia(Request $request): JsonResponse
    {
        $request->validate([
            'question_id' => 'required|exists:questions,id',
            'type'        => 'required|in:image,audio',
            'file'        => 'required|file',
        ]);

        $question = Question::find($request->question_id);

        // Vérifier accès
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        try {
            // Supprimer l'ancien média
            $this->deleteOldMedia($question);

            $file   = $request->file('file');
            $result = [];

            if ($request->type === 'image') {
                // Validation image
                if (!in_array(
                    strtolower($file->getClientOriginalExtension()),
                    config('media.allowed_image_extensions', ['jpg','jpeg','png','webp'])
                )) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Format image non autorisé.',
                    ], 422);
                }
                $result = $this->processAndStoreImage($file);

            } else {
                // Validation audio
                if (!in_array(
                    strtolower($file->getClientOriginalExtension()),
                    config('media.allowed_audio_extensions', ['mp3','wav','ogg','m4a'])
                )) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Format audio non autorisé.',
                    ], 422);
                }
                $result = $this->storeAudio($file);
            }

            // Mettre à jour la question
            $question->update([
                'media_type' => $request->type,
                'media_url'  => $result['url'],
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Média remplacé avec succès.',
                'data'    => $result,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // LISTER LES MÉDIAS D'UN QUIZ
    // GET /api/v1/quizzes/{quiz}/media
    // =========================================================
    public function listQuizMedia(Request $request, $quizId): JsonResponse
    {
        $quiz = \App\Models\Quiz::where('quiz_id', $quizId)->firstOrFail();

        // Vérifier accès
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $questions = $quiz->questions()
                          ->where('media_type', '!=', 'none')
                          ->whereNotNull('media_url')
                          ->get(['id', 'round_number', 'question_order',
                                 'question_text', 'media_type', 'media_url']);

        $mediaList = $questions->map(function ($q) {
            return [
                'question_id'    => $q->id,
                'round_number'   => $q->round_number,
                'question_order' => $q->question_order,
                'question_text'  => Str::limit($q->question_text, 50),
                'media_type'     => $q->media_type,
                'media_url'      => $q->media_url,
                'file_size'      => $this->getFileSize($q->media_url),
            ];
        });

        $stats = [
            'total_media'  => $mediaList->count(),
            'total_images' => $questions->where('media_type', 'image')->count(),
            'total_audio'  => $questions->where('media_type', 'audio')->count(),
        ];

        return response()->json([
            'success' => true,
            'data'    => [
                'stats' => $stats,
                'media' => $mediaList,
            ],
        ]);
    }

    // =========================================================
    // TRAITEMENT ET STOCKAGE IMAGE
    // =========================================================
    private function processAndStoreImage(UploadedFile $file): array
    {
        // Générer un nom unique
        $filename  = Str::uuid() . '.webp';
        $directory = config('media.image_path', 'questions/images');
        $fullPath  = $directory . '/' . $filename;

        // Traitement avec Intervention Image
        $image = $this->imageManager->read($file->getRealPath());

        // Redimensionner si trop grande
        $maxWidth  = config('media.image_max_width', 1920);
        $maxHeight = config('media.image_max_height', 1080);

        if ($image->width() > $maxWidth || $image->height() > $maxHeight) {
            $image->scaleDown(width: $maxWidth, height: $maxHeight);
        }

        // Encoder en WebP pour optimiser le poids
        $encoded = $image->toWebp(
            quality: config('media.image_quality', 85)
        );

        // Stocker dans le disque public
        Storage::disk('public')->put($fullPath, $encoded);

        $url      = Storage::disk('public')->url($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'image',
            'mime_type'     => 'image/webp',
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'dimensions'    => [
                'width'  => $image->width(),
                'height' => $image->height(),
            ],
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // STOCKAGE AUDIO
    // =========================================================
    private function storeAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = config('media.audio_path', 'questions/audio');
        $fullPath  = $directory . '/' . $filename;

        // Stocker directement (pas de traitement audio)
        Storage::disk('public')->putFileAs(
            $directory,
            $file,
            $filename
        );

        $url      = Storage::disk('public')->url($fullPath);
        $fileSize = Storage::disk('public')->size($fullPath);

        return [
            'url'           => $url,
            'path'          => $fullPath,
            'filename'      => $filename,
            'type'          => 'audio',
            'mime_type'     => $file->getMimeType(),
            'size_bytes'    => $fileSize,
            'size_kb'       => round($fileSize / 1024, 2),
            'duration'      => null, // Peut être calculé avec ffprobe si installé
            'original_name' => $file->getClientOriginalName(),
        ];
    }

    // =========================================================
    // SUPPRIMER L'ANCIEN MÉDIA D'UNE QUESTION
    // =========================================================
    private function deleteOldMedia(Question $question): void
    {
        if (!$question->media_url || $question->media_type === 'none') {
            return;
        }

        // Extraire le path relatif depuis l'URL
        $path = $this->extractPathFromUrl($question->media_url);

        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }

    // =========================================================
    // EXTRAIRE LE PATH DEPUIS UNE URL
    // =========================================================
    private function extractPathFromUrl(string $url): ?string
    {
        // Ex: http://localhost:8000/storage/questions/images/uuid.webp
        // → questions/images/uuid.webp
        $storageUrl = config('app.url') . '/storage/';

        if (str_contains($url, $storageUrl)) {
            return str_replace($storageUrl, '', $url);
        }

        // Fallback : essayer avec /storage/
        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        return null;
    }

    // =========================================================
    // OBTENIR LA TAILLE D'UN FICHIER DEPUIS SON URL
    // =========================================================
    private function getFileSize(string $url): ?array
    {
        try {
            $path = $this->extractPathFromUrl($url);
            if ($path && Storage::disk('public')->exists($path)) {
                $bytes = Storage::disk('public')->size($path);
                return [
                    'bytes' => $bytes,
                    'kb'    => round($bytes / 1024, 2),
                    'mb'    => round($bytes / 1024 / 1024, 2),
                ];
            }
        } catch (\Exception $e) {
            // Silence
        }
        return null;
    }
}
6.4 - MediaService (logique réutilisable)
PHP

<?php
// app/Services/MediaService.php

namespace App\Services;

use App\Models\Question;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MediaService
{
    private ImageManager $imageManager;

    public function __construct()
    {
        $this->imageManager = new ImageManager(new Driver());
    }

    // =========================================================
    // VALIDER ET UPLOADER UN MÉDIA
    // =========================================================
    public function handleUpload(
        UploadedFile $file,
        string       $type,
        ?Question    $question = null
    ): array {
        if ($type === 'image') {
            $result = $this->processImage($file);
        } else {
            $result = $this->processAudio($file);
        }

        // Mettre à jour la question si fournie
        if ($question) {
            $this->deleteQuestionMedia($question);
            $question->update([
                'media_type' => $type,
                'media_url'  => $result['url'],
            ]);
        }

        return $result;
    }

    // =========================================================
    // TRAITER UNE IMAGE
    // =========================================================
    public function processImage(UploadedFile $file): array
    {
        $filename  = Str::uuid() . '.webp';
        $directory = 'questions/images';
        $fullPath  = $directory . '/' . $filename;

        $image = $this->imageManager->read($file->getRealPath());

        // Redimensionner si nécessaire
        if ($image->width() > 1920 || $image->height() > 1080) {
            $image->scaleDown(width: 1920, height: 1080);
        }

        $encoded = $image->toWebp(quality: 85);
        Storage::disk('public')->put($fullPath, $encoded);

        return [
            'url'      => Storage::disk('public')->url($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'image',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // TRAITER UN AUDIO
    // =========================================================
    public function processAudio(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $filename  = Str::uuid() . '.' . $extension;
        $directory = 'questions/audio';
        $fullPath  = $directory . '/' . $filename;

        Storage::disk('public')->putFileAs($directory, $file, $filename);

        return [
            'url'      => Storage::disk('public')->url($fullPath),
            'path'     => $fullPath,
            'filename' => $filename,
            'type'     => 'audio',
            'size_kb'  => round(Storage::disk('public')->size($fullPath) / 1024, 2),
        ];
    }

    // =========================================================
    // SUPPRIMER LE MÉDIA D'UNE QUESTION
    // =========================================================
    public function deleteQuestionMedia(Question $question): bool
    {
        if (!$question->media_url || $question->media_type === 'none') {
            return false;
        }

        $path = $this->extractPath($question->media_url);

        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
            return true;
        }

        return false;
    }

    // =========================================================
    // SUPPRIMER TOUS LES MÉDIAS D'UN QUIZ
    // =========================================================
    public function deleteAllQuizMedia(int $quizId): int
    {
        $questions = Question::where('quiz_id', $quizId)
                             ->where('media_type', '!=', 'none')
                             ->whereNotNull('media_url')
                             ->get();

        $deleted = 0;
        foreach ($questions as $question) {
            if ($this->deleteQuestionMedia($question)) {
                $deleted++;
            }
        }

        return $deleted;
    }

    // =========================================================
    // EXTRAIRE LE PATH RELATIF DEPUIS UNE URL
    // =========================================================
    public function extractPath(string $url): ?string
    {
        $storageUrl = config('app.url') . '/storage/';

        if (str_contains($url, $storageUrl)) {
            return str_replace($storageUrl, '', $url);
        }

        if (str_contains($url, '/storage/')) {
            $parts = explode('/storage/', $url);
            return $parts[1] ?? null;
        }

        return null;
    }

    // =========================================================
    // VÉRIFIER SI UN FICHIER EXISTE
    // =========================================================
    public function exists(string $url): bool
    {
        $path = $this->extractPath($url);
        return $path ? Storage::disk('public')->exists($path) : false;
    }
}
6.5 - Mise à jour routes/api.php
PHP

<?php
// routes/api.php - Ajouter ces routes dans le groupe auth:sanctum

use App\Http\Controllers\Api\MediaController;

Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

    // ... routes existantes ...

    // =========================================================
    // MÉDIAS
    // =========================================================

    // Upload image (avec ou sans question_id)
    Route::post('/upload/image', [MediaController::class, 'uploadImage']);

    // Upload audio (avec ou sans question_id)
    Route::post('/upload/audio', [MediaController::class, 'uploadAudio']);

    // Remplacer un média existant
    Route::post('/upload/replace', [MediaController::class, 'replaceMedia']);

    // Supprimer le média d'une question
    Route::delete('/upload', [MediaController::class, 'deleteMedia']);

    // Lister tous les médias d'un quiz
    Route::get(
        '/quizzes/{quiz}/media',
        [MediaController::class, 'listQuizMedia']
    );
});
6.6 - Injecter MediaService dans QuizController et QuestionController
PHP

<?php
// app/Http/Controllers/Api/QuizController.php
// Modifier deleteQuizMediaFiles() pour utiliser MediaService

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Answer;
use App\Services\MediaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class QuizController extends Controller
{
    public function __construct(private MediaService $mediaService) {}

    // Dans destroy() - remplacer deleteQuizMediaFiles() :
    public function destroy(Request $request, Quiz $quiz): JsonResponse
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Utiliser MediaService
        $this->mediaService->deleteAllQuizMedia($quiz->id);

        $title  = $quiz->title;
        $quizId = $quiz->quiz_id;
        $quiz->delete();

        return response()->json([
            'success' => true,
            'message' => "Quiz '{$title}' ({$quizId}) supprimé.",
        ]);
    }

    // Supprimer deleteQuizMediaFiles() et la remplacer par MediaService
}
PHP

<?php
// app/Http/Controllers/Api/QuestionController.php
// Modifier destroy() pour utiliser MediaService

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use App\Models\Quiz;
use App\Services\MediaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class QuestionController extends Controller
{
    public function __construct(private MediaService $mediaService) {}

    // Dans destroy() - remplacer la suppression manuelle :
    public function destroy(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        // Utiliser MediaService
        $this->mediaService->deleteQuestionMedia($question);

        $round = $question->round_number;
        $question->delete();

        $this->reorderQuestions($quiz->id, $round);

        return response()->json([
            'success' => true,
            'message' => 'Question supprimée.',
        ]);
    }
}
6.7 - Enregistrer MediaService dans AppServiceProvider
PHP

<?php
// app/Providers/AppServiceProvider.php

namespace App\Providers;

use App\Services\MediaService;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Enregistrer MediaService comme singleton
        $this->app->singleton(MediaService::class, function ($app) {
            return new MediaService();
        });
    }

    public function boot(): void
    {
        //
    }
}
6.8 - Structure de stockage finale
text

storage/app/public/
├── questions/
│   ├── images/
│   │   ├── uuid1.webp
│   │   ├── uuid2.webp
│   │   └── ...
│   └── audio/
│       ├── uuid3.mp3
│       ├── uuid4.ogg
│       └── ...
6.9 - Tests Postman
Bash

# 1. Upload image sans question (récupérer l'URL)
POST http://localhost:8000/api/v1/upload/image
Authorization: Bearer {token}
Content-Type: multipart/form-data
Body (form-data):
  image → [fichier image]

# Response :
{
    "success": true,
    "message": "Image uploadée avec succès.",
    "data": {
        "url": "http://localhost:8000/storage/questions/images/uuid.webp",
        "path": "questions/images/uuid.webp",
        "filename": "uuid.webp",
        "type": "image",
        "mime_type": "image/webp",
        "size_bytes": 45230,
        "size_kb": 44.17,
        "dimensions": {"width": 1280, "height": 720},
        "original_name": "photo.jpg"
    }
}

# 2. Upload image avec question_id (attache directement)
POST http://localhost:8000/api/v1/upload/image
Body (form-data):
  image       → [fichier image]
  question_id → 1

# 3. Upload audio
POST http://localhost:8000/api/v1/upload/audio
Body (form-data):
  audio       → [fichier mp3]
  question_id → 2

# 4. Supprimer un média
DELETE http://localhost:8000/api/v1/upload
Body (JSON):
  {"question_id": 1}

# 5. Lister médias d'un quiz
GET http://localhost:8000/api/v1/quizzes/NASP1026SWKN/media
Authorization: Bearer {token}

# Response :
{
    "success": true,
    "data": {
        "stats": {
            "total_media": 3,
            "total_images": 2,
            "total_audio": 1
        },
        "media": [
            {
                "question_id": 1,
                "round_number": 1,
                "question_order": 2,
                "question_text": "Qui est ce joueur ?",
                "media_type": "image",
                "media_url": "http://localhost:8000/storage/...",
                "file_size": {"bytes": 45230, "kb": 44.17, "mb": 0.04}
            }
        ]
    }
}
✅ RÉCAPITULATIF ÉTAPE 6
Élément	Status
MediaController complet	✅
Upload image → conversion WebP automatique	✅
Redimensionnement auto si trop grande	✅
Upload audio MP3/WAV/OGG/M4A/AAC	✅
Association directe à une question	✅
Suppression ancien média avant remplacement	✅
MediaService réutilisable	✅
deleteAllQuizMedia() pour suppression en cascade	✅
Listing médias d'un quiz	✅
Validation tailles et formats	✅
Extraction path depuis URL	✅
Enregistrement singleton AppServiceProvider	✅
Voulez-vous continuer avec l'Étape 7/10 : DeepSeekController (génération automatique de quiz via l'API DeepSeek) ?





ETAPE 6


Max


Correction - Route Binding par quiz_id au lieu de id
🔍 DIAGNOSTIC
text

Le problème : Laravel cherche le Quiz par son id (clé primaire)
mais vous passez le quiz_id (NASP1026SWKN)

Laravel fait automatiquement :
Quiz::where('id', 'NASP1026SWKN') → 404 ❌

On veut :
Quiz::where('quiz_id', 'NASP1026SWKN') → ✅
✅ SOLUTION 1 - Route Model Binding personnalisé dans le Modèle Quiz (Recommandée)
PHP

<?php
// app/Models/Quiz.php
// Ajouter cette méthode dans le modèle

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Quiz extends Model
{
    protected $fillable = [
        'quiz_id',
        'title',
        'description',
        'user_id',
        'category_id',
        'subcategory_id',
        'language',
        'source',
        'status',
        'difficulty',
        'game_mode',
        'is_public',
        'play_count',
        'deepseek_prompt',
    ];

    protected $casts = [
        'is_public'  => 'boolean',
        'play_count' => 'integer',
    ];

    // =========================================================
    // ROUTE MODEL BINDING PERSONNALISÉ
    // Permet d'utiliser quiz_id dans les routes au lieu de id
    // GET /api/v1/quizzes/NASP1026SWKN → cherche par quiz_id
    // =========================================================
    public function getRouteKeyName(): string
    {
        return 'quiz_id';
    }

    // ... reste du modèle
}
✅ SOLUTION 2 - Si vous voulez garder les deux (id ET quiz_id)
PHP

// routes/api.php
// Spécifier explicitement la colonne dans la route

// Avec {quiz:quiz_id} Laravel cherche par quiz_id
Route::get('/quizzes/{quiz:quiz_id}/questions',
    [QuestionController::class, 'index']);

Route::post('/quizzes/{quiz:quiz_id}/questions',
    [QuestionController::class, 'store']);

Route::get('/quizzes/{quiz:quiz_id}/questions/{question}',
    [QuestionController::class, 'show']);

Route::put('/quizzes/{quiz:quiz_id}/questions/{question}',
    [QuestionController::class, 'update']);

Route::delete('/quizzes/{quiz:quiz_id}/questions/{question}',
    [QuestionController::class, 'destroy']);

Route::post('/quizzes/{quiz:quiz_id}/questions/reorder',
    [QuestionController::class, 'reorder']);

Route::patch('/quizzes/{quiz:quiz_id}/questions/{question}/move',
    [QuestionController::class, 'moveToRound']);
✅ SOLUTION COMPLÈTE RECOMMANDÉE
Étape 1 : Ajouter getRouteKeyName() dans le modèle Quiz
PHP

<?php
// app/Models/Quiz.php - VERSION COMPLÈTE CORRIGÉE

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Quiz extends Model
{
    protected $fillable = [
        'quiz_id',
        'title',
        'description',
        'user_id',
        'category_id',
        'subcategory_id',
        'language',
        'source',
        'status',
        'difficulty',
        'game_mode',
        'is_public',
        'play_count',
        'deepseek_prompt',
    ];

    protected $casts = [
        'is_public'  => 'boolean',
        'play_count' => 'integer',
    ];

    // =========================================================
    // ROUTE MODEL BINDING → chercher par quiz_id
    // =========================================================
    public function getRouteKeyName(): string
    {
        return 'quiz_id';
    }

    // =========================================================
    // BOOT : génération automatique du quiz_id
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Quiz $quiz) {
            if (empty($quiz->quiz_id)) {
                $quiz->quiz_id = self::generateQuizId($quiz);
            }
        });
    }

    // =========================================================
    // GÉNÉRATION QUIZ_ID
    // =========================================================
    public static function generateQuizId(?Quiz $quiz = null): string
    {
        $safeChars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
        $safeAlpha = 'ABCDEFGHJKMNPQRSTUVWXYZ';
        $safeNums  = '0123456789';

        do {
            $prefix = 'NA';

            if ($quiz && $quiz->category_id) {
                $category  = Category::find($quiz->category_id);
                $catPrefix = $category
                    ? strtoupper(
                        substr(
                            preg_replace('/[^A-Za-z]/', '', $category->name),
                            0, 2
                        )
                      )
                    : substr(str_shuffle($safeAlpha), 0, 2);
                $catPrefix = str_pad($catPrefix, 2, 'X');
            } else {
                $catPrefix = substr(str_shuffle($safeAlpha), 0, 2);
            }

            $numbers = '';
            for ($i = 0; $i < 4; $i++) {
                $numbers .= $safeNums[random_int(0, 9)];
            }

            $suffix = '';
            for ($i = 0; $i < 4; $i++) {
                $suffix .= $safeChars[random_int(0, strlen($safeChars) - 1)];
            }

            $quizId = $prefix . $catPrefix . $numbers . $suffix;

        } while (self::where('quiz_id', $quizId)->exists());

        return $quizId;
    }

    // =========================================================
    // RELATIONS
    // =========================================================
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function subcategory(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'subcategory_id');
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class)
                    ->orderBy('round_number')
                    ->orderBy('question_order');
    }

    // =========================================================
    // SCOPES
    // =========================================================
    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopePublic($query)
    {
        return $query->where('is_public', true);
    }

    public function scopeForUser($query, int $userId)
    {
        return $query->where('user_id', $userId);
    }

    // =========================================================
    // ACCESSORS
    // =========================================================
    public function getCategoryFullNameAttribute(): string
    {
        if ($this->subcategory) {
            return ($this->category?->name ?? '') . ' > ' . $this->subcategory->name;
        }
        return $this->category?->name ?? 'Culture Générale';
    }

    public function getIsCompleteAttribute(): bool
    {
        $mode     = $this->game_mode === 'all' ? '3_players' : $this->game_mode;
        $required = [
            '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
            '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
            '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        ];

        $config = $required[$mode] ?? $required['3_players'];
        $counts = $this->questions
                       ->groupBy('round_number')
                       ->map->count();

        for ($r = 1; $r <= 4; $r++) {
            if (($counts->get($r, 0)) < $config[$r]) {
                return false;
            }
        }
        return true;
    }

    public function getDashboardStatsAttribute(): array
    {
        return [
            'total_quizzes'     => $this->hasMany(Quiz::class, 'user_id')->count(),
            'published_quizzes' => $this->hasMany(Quiz::class, 'user_id')
                                        ->where('status', 'published')->count(),
            'draft_quizzes'     => $this->hasMany(Quiz::class, 'user_id')
                                        ->where('status', 'draft')->count(),
            'total_plays'       => $this->hasMany(Quiz::class, 'user_id')
                                        ->sum('play_count'),
        ];
    }

    public function incrementPlayCount(): void
    {
        $this->increment('play_count');
    }

    public function publish(): bool
    {
        if (!$this->is_complete) {
            return false;
        }
        $this->update(['status' => 'published']);
        return true;
    }
}
Étape 2 : routes/api.php - Garder les routes normales (plus besoin de {quiz:quiz_id})
PHP

// Avec getRouteKeyName() dans le modèle,
// les routes normales fonctionnent automatiquement

Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

    // Ces routes cherchent maintenant par quiz_id automatiquement
    Route::get('/quizzes/{quiz}/questions',
        [QuestionController::class, 'index']);

    Route::post('/quizzes/{quiz}/questions',
        [QuestionController::class, 'store']);

    Route::get('/quizzes/{quiz}/questions/{question}',
        [QuestionController::class, 'show']);

    Route::put('/quizzes/{quiz}/questions/{question}',
        [QuestionController::class, 'update']);

    Route::delete('/quizzes/{quiz}/questions/{question}',
        [QuestionController::class, 'destroy']);

    Route::post('/quizzes/{quiz}/questions/reorder',
        [QuestionController::class, 'reorder']);

    Route::patch('/quizzes/{quiz}/questions/{question}/move',
        [QuestionController::class, 'moveToRound']);

    // CRUD Quiz (cherche aussi par quiz_id maintenant)
    Route::apiResource('/quizzes', QuizController::class);
});
Étape 3 : Corriger QuizController - show, update, destroy
PHP

// Dans QuizController.php
// La méthode show() utilise $quiz->user_id !== $request->user()->id
// Ça reste pareil, juste que $quiz est maintenant trouvé par quiz_id

// Vérifier aussi getByQuizId() - elle fait une recherche manuelle
// donc elle doit rester telle quelle ou être simplifiée :

public function getByQuizId(string $quizId): JsonResponse
{
    // Avec getRouteKeyName(), on peut simplifier
    // mais cette route est publique donc on garde la recherche manuelle
    $quiz = Quiz::where('quiz_id', strtoupper($quizId))
                ->where('status', 'published')
                ->with([
                    'category:id,name,icon,color',
                    'subcategory:id,name',
                    'questions' => function ($q) {
                        $q->orderBy('round_number')
                          ->orderBy('question_order')
                          ->with('answers');
                    },
                ])
                ->first();

    if (!$quiz) {
        return response()->json([
            'success' => false,
            'message' => 'Quiz introuvable. Vérifiez le code et réessayez.',
        ], 404);
    }

    $quiz->incrementPlayCount();

    return response()->json([
        'success' => true,
        'data'    => $this->buildGameJson($quiz),
    ]);
}
🧪 Test Postman après correction
Bash

# Avant correction → 404
GET http://localhost:8000/api/v1/quizzes/NASP1026SWKN/questions ❌

# Après correction → 200
GET http://localhost:8000/api/v1/quizzes/NASP1026SWKN/questions ✅

# Headers obligatoires :
Authorization: Bearer {votre_token}
Accept: application/json
Content-Type: application/json
📋 Récapitulatif
text

AVANT : Laravel cherchait → Quiz::where('id', 'NASP1026SWKN')   ❌
APRÈS : Laravel cherche  → Quiz::where('quiz_id', 'NASP1026SWKN') ✅

La solution : ajouter dans app/Models/Quiz.php

public function getRouteKeyName(): string
{
    return 'quiz_id';
}
Voulez-vous continuer avec l'Étape 6/10 : MediaController (upload images + audio) ?





postman : http://localhost:8000/api/v1/quizzes/NASP1026SWKN/questions : 404
Not Found
"message": "No query results for model [App\Models\Quiz] NASP1026SWKN",
"exception": "Symfony\Component\HttpKernel\Exception\NotFoundHttpException",
"file": "C:\Users\hxbeo\Documents\cours\neurona_arena\neurona-arena-backend\vendor\laravel\framework\src\Illuminate\Foundation\Exceptions\Handler.php",
"line": 636,


Max


Correction du \Storage dans QuestionController
🔍 DIAGNOSTIC
text

Le problème : \Storage fait référence à la facade Storage 
mais elle n'est pas importée avec use en haut du fichier.

Solution : Ajouter l'import use Illuminate\Support\Facades\Storage;
✅ CORRECTION - 2 solutions possibles
Solution 1 : Ajouter le use en haut du fichier ✅ (Recommandée)
PHP

<?php
// app/Http/Controllers/Api/QuestionController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage; // ← AJOUTER CETTE LIGNE

class QuestionController extends Controller
{
    // ... tout le reste du code ...

    // =========================================================
    // SUPPRIMER UNE QUESTION
    // DELETE /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function destroy(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        // Supprimer le média si existant
        if ($question->media_url && $question->media_type !== 'none') {
            $path = str_replace(
                config('app.url') . '/storage/',
                '',
                $question->media_url
            );
            Storage::disk('public')->delete($path); // ← Sans le \ devant
        }

        $round = $question->round_number;
        $question->delete();

        // Réordonner les questions restantes du même round
        $this->reorderQuestions($quiz->id, $round);

        return response()->json([
            'success' => true,
            'message' => 'Question supprimée.',
        ]);
    }
}
Solution 2 : Garder \Storage avec le namespace global
PHP

// Garder \Storage mais s'assurer que c'est bien écrit
// Le \ indique le namespace global - ça DEVRAIT fonctionner
// mais certains IDE le soulignent en rouge par erreur

// Si vous voulez garder cette syntaxe, vérifiez que
// la facade est bien enregistrée dans config/app.php

// Remplacer par :
\Illuminate\Support\Facades\Storage::disk('public')->delete($path);
✅ Vérification des imports complets du fichier
PHP

<?php
// app/Http/Controllers/Api/QuestionController.php
// IMPORTS COMPLETS ET CORRECTS

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage; // ← ICI

class QuestionController extends Controller
{
    // Partout où vous avez \Storage::
    // Remplacer par Storage:: (sans le \)

    // Exemple dans destroy() :
    Storage::disk('public')->delete($path);

    // Exemple dans moveToRound() si nécessaire :
    Storage::disk('public')->delete($path);
}
📋 Même correction pour QuizController
PHP

<?php
// app/Http/Controllers/Api/QuizController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Answer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; // ← AJOUTER ICI AUSSI

class QuizController extends Controller
{
    // Dans deleteQuizMediaFiles() :
    private function deleteQuizMediaFiles(Quiz $quiz): void
    {
        foreach ($quiz->questions as $question) {
            if ($question->media_url) {
                $path = str_replace(
                    config('app.url') . '/storage/',
                    '',
                    $question->media_url
                );
                Storage::disk('public')->delete($path); // ← Sans le \
            }
        }
    }
}
📋 Même correction pour SuperAdminController
PHP

<?php
// app/Http/Controllers/Api/SuperAdminController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage; // ← AJOUTER ICI AUSSI
use Illuminate\Validation\Rule;

class SuperAdminController extends Controller
{
    // Dans deleteQuizMedia() :
    private function deleteQuizMedia(Quiz $quiz): void
    {
        foreach ($quiz->questions as $question) {
            if ($question->media_url) {
                $path = str_replace('/storage/', '', $question->media_url);
                Storage::disk('public')->delete($path); // ← Sans le \
            }
        }
    }
}
📋 Règle à retenir
text

✅ BONNE PRATIQUE Laravel :

Toujours déclarer les facades avec use en haut du fichier :

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;

Ensuite utiliser sans le \ :
Storage::disk('public')->delete($path);  ✅
\Storage::disk('public')->delete($path); ⚠️ (fonctionne mais déconseillé)
Voulez-vous continuer avec l'Étape 6/10 : MediaController (upload images + audio) ?





/Storage est souligné en rouge dans QuestionController : // Supprimer le média si existant
if ($question->media_url && $question->media_type !== 'none') {
$path = str_replace(
config('app.url') . '/storage/',
'',
$question->media_url
);
\Storage::disk('public')->delete($path);
}


Max


ÉTAPE 5/10 - QuestionController + AnswerController
5.1 - QuestionController
PHP

<?php
// app/Http/Controllers/Api/QuestionController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class QuestionController extends Controller
{
    // =========================================================
    // CONSTANTES
    // =========================================================
    const ROUND_CONFIG = [
        1 => [
            'name'          => 'La Sélection',
            'type'          => 'buzzer_rebond',
            'default_timer' => 15,
            'max_questions' => 9,
        ],
        2 => [
            'name'          => 'Le Face à Face Rapide',
            'type'          => 'all_answer',
            'default_timer' => 8,
            'max_questions' => 8,
        ],
        3 => [
            'name'          => 'Le Défi',
            'type'          => 'buzzer_bet',
            'default_timer' => 12,
            'max_questions' => 6,
        ],
        4 => [
            'name'          => 'La Finale Ultime',
            'type'          => 'buzzer_escalation',
            'default_timer' => 15,
            'max_questions' => 5,
        ],
    ];

    const MAX_QUESTIONS_PER_MODE = [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        'all'       => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
    ];

    // =========================================================
    // LISTE DES QUESTIONS D'UN QUIZ
    // GET /api/v1/quizzes/{quiz}/questions
    // =========================================================
    public function index(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier accès
        $this->checkQuizAccess($request, $quiz);

        $questions = Question::where('quiz_id', $quiz->id)
            ->with('answers')
            ->orderBy('round_number')
            ->orderBy('question_order')
            ->get();

        // Grouper par round
        $grouped = [];
        for ($round = 1; $round <= 4; $round++) {
            $roundQuestions = $questions->where('round_number', $round)->values();
            $config         = self::ROUND_CONFIG[$round];

            $grouped["round{$round}"] = [
                'round_number'  => $round,
                'name'          => $config['name'],
                'type'          => $config['type'],
                'default_timer' => $config['default_timer'],
                'count'         => $roundQuestions->count(),
                'max'           => self::MAX_QUESTIONS_PER_MODE[$quiz->game_mode][$round]
                                   ?? $config['max_questions'],
                'questions'     => $roundQuestions->map(
                    fn($q) => $this->formatQuestion($q)
                ),
            ];
        }

        return response()->json([
            'success'    => true,
            'quiz_id'    => $quiz->quiz_id,
            'quiz_title' => $quiz->title,
            'game_mode'  => $quiz->game_mode,
            'data'       => $grouped,
        ]);
    }

    // =========================================================
    // VOIR UNE QUESTION
    // GET /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function show(Request $request, Quiz $quiz, Question $question): JsonResponse
    {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        $question->load('answers');

        return response()->json([
            'success' => true,
            'data'    => $this->formatQuestion($question),
        ]);
    }

    // =========================================================
    // CRÉER UNE QUESTION + SES 4 RÉPONSES
    // POST /api/v1/quizzes/{quiz}/questions
    // =========================================================
    public function store(Request $request, Quiz $quiz): JsonResponse
    {
        $this->checkQuizAccess($request, $quiz);

        $validated = $request->validate([
            // Question
            'round_number'   => 'required|integer|in:1,2,3,4',
            'question_text'  => 'required|string|max:1000',
            'media_type'     => 'nullable|in:none,image,audio',
            'media_url'      => 'nullable|string|url|max:500',
            'difficulty'     => 'nullable|in:easy,medium,hard',
            'timer_seconds'  => 'nullable|integer|min:5|max:60',
            'explanation'    => 'nullable|string|max:500',

            // Les 4 réponses obligatoires
            'answers'              => 'required|array|size:4',
            'answers.*.letter'     => 'required|in:A,B,C,D',
            'answers.*.text'       => 'required|string|max:500',
            'answers.*.is_correct' => 'required|boolean',
        ], $this->validationMessages());

        // Vérifier qu'il y a exactement UNE bonne réponse
        $correctCount = collect($validated['answers'])
                        ->where('is_correct', true)
                        ->count();

        if ($correctCount !== 1) {
            return response()->json([
                'success' => false,
                'message' => 'Il doit y avoir exactement 1 bonne réponse parmi les 4.',
                'correct_count' => $correctCount,
            ], 422);
        }

        // Vérifier les lettres A, B, C, D uniques
        $letters = collect($validated['answers'])->pluck('letter')->sort()->values()->toArray();
        if ($letters !== ['A', 'B', 'C', 'D']) {
            return response()->json([
                'success' => false,
                'message' => 'Les 4 réponses doivent avoir les lettres A, B, C et D.',
            ], 422);
        }

        // Vérifier le nombre max de questions pour ce round
        $round    = $validated['round_number'];
        $maxQ     = self::MAX_QUESTIONS_PER_MODE[$quiz->game_mode][$round]
                    ?? self::ROUND_CONFIG[$round]['max_questions'];
        $currentCount = Question::where('quiz_id', $quiz->id)
                                ->where('round_number', $round)
                                ->count();

        if ($currentCount >= $maxQ) {
            return response()->json([
                'success' => false,
                'message' => "Le Round {$round} accepte maximum {$maxQ} questions. "
                           . "Vous en avez déjà {$currentCount}.",
                'max'     => $maxQ,
                'current' => $currentCount,
            ], 422);
        }

        // Vérifier media_url si media_type != none
        if (!empty($validated['media_type'])
            && $validated['media_type'] !== 'none'
            && empty($validated['media_url'])) {
            return response()->json([
                'success' => false,
                'message' => 'Une URL média est requise quand media_type est image ou audio.',
            ], 422);
        }

        // Calculer l'ordre de la question
        $nextOrder = Question::where('quiz_id', $quiz->id)
                             ->where('round_number', $round)
                             ->max('question_order') + 1;

        // Récupérer le timer par défaut du round
        $timer = $validated['timer_seconds']
                 ?? self::ROUND_CONFIG[$round]['default_timer'];

        // Transaction : créer question + réponses ensemble
        DB::beginTransaction();
        try {
            $question = Question::create([
                'quiz_id'        => $quiz->id,
                'round_number'   => $round,
                'question_order' => $nextOrder,
                'question_text'  => $validated['question_text'],
                'media_type'     => $validated['media_type'] ?? 'none',
                'media_url'      => $validated['media_url'] ?? null,
                'difficulty'     => $validated['difficulty'] ?? 'medium',
                'timer_seconds'  => $timer,
                'explanation'    => $validated['explanation'] ?? null,
            ]);

            // Créer les 4 réponses
            foreach ($validated['answers'] as $answerData) {
                Answer::create([
                    'question_id' => $question->id,
                    'letter'      => strtoupper($answerData['letter']),
                    'answer_text' => $answerData['text'],
                    'is_correct'  => $answerData['is_correct'],
                ]);
            }

            DB::commit();

            $question->load('answers');

            return response()->json([
                'success' => true,
                'message' => 'Question ajoutée avec succès.',
                'data'    => $this->formatQuestion($question),
                'round_progress' => [
                    'round'   => $round,
                    'current' => $currentCount + 1,
                    'max'     => $maxQ,
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la création : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // MODIFIER UNE QUESTION
    // PUT /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function update(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        $validated = $request->validate([
            'question_text' => 'sometimes|string|max:1000',
            'media_type'    => 'nullable|in:none,image,audio',
            'media_url'     => 'nullable|string|url|max:500',
            'difficulty'    => 'nullable|in:easy,medium,hard',
            'timer_seconds' => 'nullable|integer|min:5|max:60',
            'explanation'   => 'nullable|string|max:500',

            // Réponses (optionnelles en update)
            'answers'              => 'sometimes|array|size:4',
            'answers.*.letter'     => 'required_with:answers|in:A,B,C,D',
            'answers.*.text'       => 'required_with:answers|string|max:500',
            'answers.*.is_correct' => 'required_with:answers|boolean',
        ], $this->validationMessages());

        // Vérifier UNE seule bonne réponse si answers fourni
        if (isset($validated['answers'])) {
            $correctCount = collect($validated['answers'])
                            ->where('is_correct', true)
                            ->count();

            if ($correctCount !== 1) {
                return response()->json([
                    'success' => false,
                    'message' => 'Il doit y avoir exactement 1 bonne réponse.',
                ], 422);
            }

            $letters = collect($validated['answers'])
                       ->pluck('letter')->sort()->values()->toArray();
            if ($letters !== ['A', 'B', 'C', 'D']) {
                return response()->json([
                    'success' => false,
                    'message' => 'Les lettres A, B, C, D sont toutes requises.',
                ], 422);
            }
        }

        DB::beginTransaction();
        try {
            // Mettre à jour la question
            $questionData = array_filter([
                'question_text' => $validated['question_text'] ?? null,
                'media_type'    => $validated['media_type'] ?? null,
                'media_url'     => $validated['media_url'] ?? null,
                'difficulty'    => $validated['difficulty'] ?? null,
                'timer_seconds' => $validated['timer_seconds'] ?? null,
                'explanation'   => $validated['explanation'] ?? null,
            ], fn($v) => !is_null($v));

            if (!empty($questionData)) {
                $question->update($questionData);
            }

            // Mettre à jour les réponses si fournies
            if (isset($validated['answers'])) {
                foreach ($validated['answers'] as $answerData) {
                    Answer::where('question_id', $question->id)
                          ->where('letter', strtoupper($answerData['letter']))
                          ->update([
                              'answer_text' => $answerData['text'],
                              'is_correct'  => $answerData['is_correct'],
                          ]);
                }
            }

            DB::commit();

            $question->load('answers');

            return response()->json([
                'success' => true,
                'message' => 'Question mise à jour.',
                'data'    => $this->formatQuestion($question),
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la mise à jour : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UNE QUESTION
    // DELETE /api/v1/quizzes/{quiz}/questions/{question}
    // =========================================================
    public function destroy(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        // Supprimer le média si existant
        if ($question->media_url && $question->media_type !== 'none') {
            $path = str_replace(
                config('app.url') . '/storage/',
                '',
                $question->media_url
            );
            \Storage::disk('public')->delete($path);
        }

        $round = $question->round_number;
        $question->delete();

        // Réordonner les questions restantes du même round
        $this->reorderQuestions($quiz->id, $round);

        return response()->json([
            'success' => true,
            'message' => 'Question supprimée.',
        ]);
    }

    // =========================================================
    // RÉORDONNER LES QUESTIONS D'UN ROUND
    // POST /api/v1/quizzes/{quiz}/questions/reorder
    // =========================================================
    public function reorder(Request $request, Quiz $quiz): JsonResponse
    {
        $this->checkQuizAccess($request, $quiz);

        $validated = $request->validate([
            'round_number' => 'required|integer|in:1,2,3,4',
            'order'        => 'required|array',
            'order.*'      => 'required|integer|exists:questions,id',
        ]);

        $round = $validated['round_number'];

        // Vérifier que toutes les questions appartiennent bien
        // à ce quiz et ce round
        $questionIds = Question::where('quiz_id', $quiz->id)
                               ->where('round_number', $round)
                               ->pluck('id')
                               ->toArray();

        $providedIds = $validated['order'];
        sort($questionIds);
        sort($providedIds);

        if ($questionIds !== $providedIds) {
            return response()->json([
                'success' => false,
                'message' => 'Les IDs de questions ne correspondent pas au round.',
            ], 422);
        }

        DB::beginTransaction();
        try {
            foreach ($validated['order'] as $index => $questionId) {
                Question::where('id', $questionId)
                        ->update(['question_order' => $index + 1]);
            }
            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Questions réordonnées.',
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors du réordonnancement.',
            ], 500);
        }
    }

    // =========================================================
    // DÉPLACER UNE QUESTION VERS UN AUTRE ROUND
    // PATCH /api/v1/quizzes/{quiz}/questions/{question}/move
    // =========================================================
    public function moveToRound(
        Request  $request,
        Quiz     $quiz,
        Question $question
    ): JsonResponse {
        $this->checkQuizAccess($request, $quiz);
        $this->checkQuestionBelongsToQuiz($question, $quiz);

        $validated = $request->validate([
            'target_round' => 'required|integer|in:1,2,3,4',
        ]);

        $targetRound = $validated['target_round'];
        $oldRound    = $question->round_number;

        if ($oldRound === $targetRound) {
            return response()->json([
                'success' => false,
                'message' => 'La question est déjà dans ce round.',
            ], 422);
        }

        // Vérifier la capacité du round cible
        $maxQ = self::MAX_QUESTIONS_PER_MODE[$quiz->game_mode][$targetRound]
                ?? self::ROUND_CONFIG[$targetRound]['max_questions'];

        $currentCount = Question::where('quiz_id', $quiz->id)
                                ->where('round_number', $targetRound)
                                ->count();

        if ($currentCount >= $maxQ) {
            return response()->json([
                'success' => false,
                'message' => "Le Round {$targetRound} est complet ({$maxQ} questions max).",
            ], 422);
        }

        $nextOrder = Question::where('quiz_id', $quiz->id)
                             ->where('round_number', $targetRound)
                             ->max('question_order') + 1;

        // Timer par défaut du nouveau round
        $newTimer = self::ROUND_CONFIG[$targetRound]['default_timer'];

        $question->update([
            'round_number'   => $targetRound,
            'question_order' => $nextOrder,
            'timer_seconds'  => $newTimer,
        ]);

        // Réordonner l'ancien round
        $this->reorderQuestions($quiz->id, $oldRound);

        return response()->json([
            'success' => true,
            'message' => "Question déplacée du Round {$oldRound} vers le Round {$targetRound}.",
            'data'    => $this->formatQuestion($question->fresh('answers')),
        ]);
    }

    // =========================================================
    // HELPERS PRIVÉS
    // =========================================================

    /**
     * Vérifier que l'utilisateur a accès au quiz
     */
    private function checkQuizAccess(Request $request, Quiz $quiz): void
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            abort(403, 'Accès non autorisé à ce quiz.');
        }
    }

    /**
     * Vérifier que la question appartient au quiz
     */
    private function checkQuestionBelongsToQuiz(
        Question $question,
        Quiz     $quiz
    ): void {
        if ($question->quiz_id !== $quiz->id) {
            abort(404, 'Cette question n\'appartient pas à ce quiz.');
        }
    }

    /**
     * Réordonner les questions après suppression
     */
    private function reorderQuestions(int $quizId, int $round): void
    {
        $questions = Question::where('quiz_id', $quizId)
                             ->where('round_number', $round)
                             ->orderBy('question_order')
                             ->get();

        foreach ($questions as $index => $q) {
            $q->update(['question_order' => $index + 1]);
        }
    }

    /**
     * Formater une question pour la réponse API
     */
    private function formatQuestion(Question $question): array
    {
        return [
            'id'             => $question->id,
            'round_number'   => $question->round_number,
            'round_name'     => $question->round_name,
            'question_order' => $question->question_order,
            'text'           => $question->question_text,
            'media_type'     => $question->media_type,
            'media_url'      => $question->media_url,
            'has_media'      => $question->has_media,
            'difficulty'     => $question->difficulty,
            'timer_seconds'  => $question->timer_seconds,
            'explanation'    => $question->explanation,
            'answers'        => $question->answers
                ->sortBy('letter')
                ->values()
                ->map(fn($a) => [
                    'id'         => $a->id,
                    'letter'     => $a->letter,
                    'text'       => $a->answer_text,
                    'is_correct' => $a->is_correct,
                ]),
        ];
    }

    /**
     * Messages de validation en français
     */
    private function validationMessages(): array
    {
        return [
            'round_number.required'       => 'Le numéro de round est obligatoire.',
            'round_number.in'             => 'Le round doit être 1, 2, 3 ou 4.',
            'question_text.required'      => 'Le texte de la question est obligatoire.',
            'question_text.max'           => 'La question ne peut pas dépasser 1000 caractères.',
            'media_type.in'               => 'Le type média doit être none, image ou audio.',
            'difficulty.in'               => 'La difficulté doit être easy, medium ou hard.',
            'timer_seconds.min'           => 'Le timer minimum est 5 secondes.',
            'timer_seconds.max'           => 'Le timer maximum est 60 secondes.',
            'answers.required'            => 'Les 4 réponses sont obligatoires.',
            'answers.size'                => 'Il faut exactement 4 réponses.',
            'answers.*.letter.required'   => 'La lettre de chaque réponse est obligatoire.',
            'answers.*.letter.in'         => 'La lettre doit être A, B, C ou D.',
            'answers.*.text.required'     => 'Le texte de chaque réponse est obligatoire.',
            'answers.*.is_correct.required'=> 'Indiquez si la réponse est correcte.',
        ];
    }
}
5.2 - AnswerController
PHP

<?php
// app/Http/Controllers/Api/AnswerController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Question;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AnswerController extends Controller
{
    // =========================================================
    // CRÉER OU REMPLACER LES 4 RÉPONSES D'UNE QUESTION
    // POST /api/v1/questions/{question}/answers
    // =========================================================
    public function storeAll(Request $request, Question $question): JsonResponse
    {
        // Vérifier accès via le quiz parent
        $quiz = $question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'answers'              => 'required|array|size:4',
            'answers.*.letter'     => 'required|in:A,B,C,D',
            'answers.*.text'       => 'required|string|max:500',
            'answers.*.is_correct' => 'required|boolean',
        ], [
            'answers.required'            => 'Les 4 réponses sont obligatoires.',
            'answers.size'                => 'Il faut exactement 4 réponses (A, B, C, D).',
            'answers.*.letter.required'   => 'La lettre est obligatoire.',
            'answers.*.letter.in'         => 'La lettre doit être A, B, C ou D.',
            'answers.*.text.required'     => 'Le texte de la réponse est obligatoire.',
            'answers.*.is_correct.required'=> 'Précisez si la réponse est correcte.',
        ]);

        // Validation : exactement 1 bonne réponse
        $correctCount = collect($validated['answers'])
                        ->where('is_correct', true)->count();
        if ($correctCount !== 1) {
            return response()->json([
                'success' => false,
                'message' => "Il doit y avoir exactement 1 bonne réponse (vous en avez {$correctCount}).",
            ], 422);
        }

        // Validation : lettres A B C D uniques
        $letters = collect($validated['answers'])
                   ->pluck('letter')->unique()->sort()->values()->toArray();
        if ($letters !== ['A', 'B', 'C', 'D']) {
            return response()->json([
                'success' => false,
                'message' => 'Les lettres A, B, C et D sont toutes requises et uniques.',
            ], 422);
        }

        // Validation : pas de textes en double
        $texts = collect($validated['answers'])->pluck('text');
        if ($texts->unique()->count() !== 4) {
            return response()->json([
                'success' => false,
                'message' => 'Les textes des réponses doivent être tous différents.',
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Supprimer les anciennes réponses et recréer
            Answer::where('question_id', $question->id)->delete();

            $answers = [];
            foreach ($validated['answers'] as $answerData) {
                $answers[] = Answer::create([
                    'question_id' => $question->id,
                    'letter'      => strtoupper($answerData['letter']),
                    'answer_text' => trim($answerData['text']),
                    'is_correct'  => $answerData['is_correct'],
                ]);
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => '4 réponses enregistrées avec succès.',
                'data'    => [
                    'question_id' => $question->id,
                    'answers'     => collect($answers)
                        ->sortBy('letter')
                        ->values()
                        ->map(fn($a) => $this->formatAnswer($a)),
                ],
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // MODIFIER UNE RÉPONSE INDIVIDUELLE
    // PUT /api/v1/answers/{answer}
    // =========================================================
    public function update(Request $request, Answer $answer): JsonResponse
    {
        // Vérifier accès
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'text'       => 'sometimes|string|max:500',
            'is_correct' => 'sometimes|boolean',
        ], [
            'text.max' => 'Le texte ne peut pas dépasser 500 caractères.',
        ]);

        // Si on met is_correct = true,
        // mettre toutes les autres réponses à false
        if (isset($validated['is_correct']) && $validated['is_correct'] === true) {
            Answer::where('question_id', $answer->question_id)
                  ->where('id', '!=', $answer->id)
                  ->update(['is_correct' => false]);
        }

        // Si on met is_correct = false,
        // vérifier qu'une autre réponse est correcte
        if (isset($validated['is_correct']) && $validated['is_correct'] === false) {
            $otherCorrect = Answer::where('question_id', $answer->question_id)
                                  ->where('id', '!=', $answer->id)
                                  ->where('is_correct', true)
                                  ->exists();
            if (!$otherCorrect) {
                return response()->json([
                    'success' => false,
                    'message' => 'Impossible : au moins une réponse doit être correcte.',
                ], 422);
            }
        }

        $updateData = [];
        if (isset($validated['text'])) {
            $updateData['answer_text'] = trim($validated['text']);
        }
        if (isset($validated['is_correct'])) {
            $updateData['is_correct'] = $validated['is_correct'];
        }

        $answer->update($updateData);

        // Retourner toutes les réponses de la question
        $allAnswers = Answer::where('question_id', $answer->question_id)
                            ->orderBy('letter')
                            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Réponse mise à jour.',
            'data'    => [
                'updated_answer' => $this->formatAnswer($answer->fresh()),
                'all_answers'    => $allAnswers->map(
                    fn($a) => $this->formatAnswer($a)
                ),
            ],
        ]);
    }

    // =========================================================
    // MODIFIER LE TEXTE D'UNE RÉPONSE UNIQUEMENT
    // PATCH /api/v1/answers/{answer}/text
    // =========================================================
    public function updateText(Request $request, Answer $answer): JsonResponse
    {
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'text' => 'required|string|max:500',
        ]);

        $answer->update(['answer_text' => trim($validated['text'])]);

        return response()->json([
            'success' => true,
            'message' => 'Texte de la réponse mis à jour.',
            'data'    => $this->formatAnswer($answer->fresh()),
        ]);
    }

    // =========================================================
    // CHANGER LA BONNE RÉPONSE
    // PATCH /api/v1/answers/{answer}/set-correct
    // =========================================================
    public function setCorrect(Request $request, Answer $answer): JsonResponse
    {
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        DB::beginTransaction();
        try {
            // Mettre toutes les réponses à false
            Answer::where('question_id', $answer->question_id)
                  ->update(['is_correct' => false]);

            // Mettre celle-ci à true
            $answer->update(['is_correct' => true]);

            DB::commit();

            $allAnswers = Answer::where('question_id', $answer->question_id)
                                ->orderBy('letter')
                                ->get();

            return response()->json([
                'success' => true,
                'message' => "La réponse {$answer->letter} est maintenant la bonne réponse.",
                'data'    => $allAnswers->map(fn($a) => $this->formatAnswer($a)),
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Erreur : ' . $e->getMessage(),
            ], 500);
        }
    }

    // =========================================================
    // SUPPRIMER UNE RÉPONSE
    // DELETE /api/v1/answers/{answer}
    // ⚠️ Déconseillé : utiliser storeAll pour remplacer
    // =========================================================
    public function destroy(Request $request, Answer $answer): JsonResponse
    {
        $quiz = $answer->question->quiz;
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Ne pas supprimer si c'est la bonne réponse
        if ($answer->is_correct) {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de supprimer la bonne réponse. '
                           . 'Définissez d\'abord une autre bonne réponse.',
            ], 422);
        }

        // Vérifier qu'il restera au moins 2 réponses
        $count = Answer::where('question_id', $answer->question_id)->count();
        if ($count <= 2) {
            return response()->json([
                'success' => false,
                'message' => 'Une question doit avoir au moins 2 réponses.',
            ], 422);
        }

        $letter = $answer->letter;
        $answer->delete();

        return response()->json([
            'success' => true,
            'message' => "Réponse {$letter} supprimée.",
        ]);
    }

    // =========================================================
    // HELPER : Formater une réponse
    // =========================================================
    private function formatAnswer(Answer $answer): array
    {
        return [
            'id'         => $answer->id,
            'letter'     => $answer->letter,
            'text'       => $answer->answer_text,
            'is_correct' => $answer->is_correct,
        ];
    }
}
5.3 - Routes complètes à jour
PHP

<?php
// routes/api.php - Section routes authentifiées

Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

    // ... routes précédentes ...

    // =========================================================
    // QUESTIONS
    // =========================================================
    Route::get(
        '/quizzes/{quiz}/questions',
        [QuestionController::class, 'index']
    );
    Route::post(
        '/quizzes/{quiz}/questions',
        [QuestionController::class, 'store']
    );
    Route::get(
        '/quizzes/{quiz}/questions/{question}',
        [QuestionController::class, 'show']
    );
    Route::put(
        '/quizzes/{quiz}/questions/{question}',
        [QuestionController::class, 'update']
    );
    Route::delete(
        '/quizzes/{quiz}/questions/{question}',
        [QuestionController::class, 'destroy']
    );

    // Réordonner les questions d'un round
    Route::post(
        '/quizzes/{quiz}/questions/reorder',
        [QuestionController::class, 'reorder']
    );

    // Déplacer vers un autre round
    Route::patch(
        '/quizzes/{quiz}/questions/{question}/move',
        [QuestionController::class, 'moveToRound']
    );

    // =========================================================
    // RÉPONSES
    // =========================================================

    // Créer/remplacer les 4 réponses d'une question
    Route::post(
        '/questions/{question}/answers',
        [AnswerController::class, 'storeAll']
    );

    // Modifier une réponse individuelle (texte + is_correct)
    Route::put(
        '/answers/{answer}',
        [AnswerController::class, 'update']
    );

    // Modifier uniquement le texte d'une réponse
    Route::patch(
        '/answers/{answer}/text',
        [AnswerController::class, 'updateText']
    );

    // Définir UNE réponse comme correcte
    // (remet automatiquement les autres à false)
    Route::patch(
        '/answers/{answer}/set-correct',
        [AnswerController::class, 'setCorrect']
    );

    // Supprimer une réponse (déconseillé)
    Route::delete(
        '/answers/{answer}',
        [AnswerController::class, 'destroy']
    );
});
5.4 - Exemples JSON Request/Response
Créer une question complète
JSON

// POST /api/v1/quizzes/{quiz}/questions
// Request Body :
{
    "round_number": 1,
    "question_text": "Quel pays a remporté la Coupe du Monde 2022 ?",
    "media_type": "none",
    "difficulty": "easy",
    "timer_seconds": 15,
    "explanation": "L'Argentine a battu la France aux tirs au but.",
    "answers": [
        {"letter": "A", "text": "Brésil",    "is_correct": false},
        {"letter": "B", "text": "Argentine", "is_correct": true},
        {"letter": "C", "text": "France",    "is_correct": false},
        {"letter": "D", "text": "Croatie",   "is_correct": false}
    ]
}

// Response 201 :
{
    "success": true,
    "message": "Question ajoutée avec succès.",
    "data": {
        "id": 1,
        "round_number": 1,
        "round_name": "La Sélection",
        "question_order": 1,
        "text": "Quel pays a remporté la Coupe du Monde 2022 ?",
        "media_type": "none",
        "media_url": null,
        "has_media": false,
        "difficulty": "easy",
        "timer_seconds": 15,
        "explanation": "L'Argentine a battu la France aux tirs au but.",
        "answers": [
            {"id": 1, "letter": "A", "text": "Brésil",    "is_correct": false},
            {"id": 2, "letter": "B", "text": "Argentine", "is_correct": true},
            {"id": 3, "letter": "C", "text": "France",    "is_correct": false},
            {"id": 4, "letter": "D", "text": "Croatie",   "is_correct": false}
        ]
    },
    "round_progress": {
        "round": 1,
        "current": 1,
        "max": 9
    }
}
Changer la bonne réponse
JSON

// PATCH /api/v1/answers/3/set-correct
// Response :
{
    "success": true,
    "message": "La réponse C est maintenant la bonne réponse.",
    "data": [
        {"id": 1, "letter": "A", "text": "Brésil",    "is_correct": false},
        {"id": 2, "letter": "B", "text": "Argentine", "is_correct": false},
        {"id": 3, "letter": "C", "text": "France",    "is_correct": true},
        {"id": 4, "letter": "D", "text": "Croatie",   "is_correct": false}
    ]
}
✅ RÉCAPITULATIF ÉTAPE 5
Élément	Status
QuestionController CRUD complet	✅
Validation 1 seule bonne réponse	✅
Validation lettres A,B,C,D uniques	✅
Validation textes réponses différents	✅
Validation max questions par round/mode	✅
Timer par défaut selon le round	✅
Réordonnancement après suppression	✅
Déplacement question entre rounds	✅
AnswerController complet	✅
setCorrect : auto-reset autres réponses	✅
Transaction DB pour intégrité des données	✅
Messages d'erreur en français	✅
Voulez-vous continuer avec l'Étape 6/10 : MediaController (upload images + audio pour les questions) ?





ETAPE 5


Max


ÉTAPE 4/10 - CategoryController + QuizController
4.1 - CategoryController
PHP

<?php
// app/Http/Controllers/Api/CategoryController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    // =========================================================
    // LISTE TOUTES LES CATÉGORIES RACINES + LEURS ENFANTS
    // GET /api/v1/categories
    // Public - utilisé par Neurona Arena pour sélection thème
    // =========================================================
    public function index(): JsonResponse
    {
        $categories = Category::whereNull('parent_id')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->with(['children' => function ($q) {
                $q->where('is_active', true)
                  ->orderBy('sort_order')
                  ->orderBy('name')
                  ->withCount('quizzes');
            }])
            ->withCount('quizzes')
            ->get()
            ->map(function ($cat) {
                return [
                    'id'          => $cat->id,
                    'name'        => $cat->name,
                    'slug'        => $cat->slug,
                    'icon'        => $cat->icon,
                    'color'       => $cat->color,
                    'description' => $cat->description,
                    'quiz_count'  => $cat->quizzes_count,
                    'children'    => $cat->children->map(function ($child) {
                        return [
                            'id'         => $child->id,
                            'name'       => $child->name,
                            'slug'       => $child->slug,
                            'icon'       => $child->icon,
                            'color'      => $child->color,
                            'quiz_count' => $child->quizzes_count,
                            'parent_id'  => $child->parent_id,
                        ];
                    }),
                ];
            });

        return response()->json([
            'success' => true,
            'data'    => $categories,
        ]);
    }

    // =========================================================
    // VOIR UNE CATÉGORIE
    // GET /api/v1/categories/{category}
    // =========================================================
    public function show(Category $category): JsonResponse
    {
        $category->load(['children' => function ($q) {
            $q->where('is_active', true)->orderBy('name');
        }, 'parent']);

        $category->loadCount('quizzes');

        return response()->json([
            'success' => true,
            'data'    => [
                'id'           => $category->id,
                'name'         => $category->name,
                'slug'         => $category->slug,
                'icon'         => $category->icon,
                'color'        => $category->color,
                'description'  => $category->description,
                'is_active'    => $category->is_active,
                'sort_order'   => $category->sort_order,
                'parent_id'    => $category->parent_id,
                'parent'       => $category->parent
                    ? ['id' => $category->parent->id, 'name' => $category->parent->name]
                    : null,
                'is_root'      => $category->is_root,
                'quiz_count'   => $category->quizzes_count,
                'children'     => $category->children,
            ],
        ]);
    }

    // =========================================================
    // SOUS-CATÉGORIES D'UNE CATÉGORIE
    // GET /api/v1/categories/{category}/subcategories
    // Public
    // =========================================================
    public function subcategories(Category $category): JsonResponse
    {
        // Vérifier que c'est bien une catégorie racine
        if (!$category->is_root) {
            return response()->json([
                'success' => false,
                'message' => 'Cette catégorie est déjà une sous-catégorie.',
            ], 422);
        }

        $subcategories = Category::where('parent_id', $category->id)
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->withCount('quizzes')
            ->get()
            ->map(fn($sub) => [
                'id'         => $sub->id,
                'name'       => $sub->name,
                'slug'       => $sub->slug,
                'icon'       => $sub->icon,
                'color'      => $sub->color,
                'quiz_count' => $sub->quizzes_count,
                'parent_id'  => $sub->parent_id,
            ]);

        return response()->json([
            'success'  => true,
            'category' => ['id' => $category->id, 'name' => $category->name],
            'data'     => $subcategories,
        ]);
    }

    // =========================================================
    // CRÉER UNE CATÉGORIE
    // POST /api/v1/admin/categories
    // SuperAdmin uniquement
    // =========================================================
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:100|unique:categories,name',
            'description' => 'nullable|string|max:500',
            'icon'        => 'nullable|string|max:10',
            'color'       => 'nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'parent_id'   => 'nullable|exists:categories,id',
            'sort_order'  => 'nullable|integer|min:0',
            'is_active'   => 'nullable|boolean',
        ], [
            'name.required' => 'Le nom de la catégorie est obligatoire.',
            'name.unique'   => 'Cette catégorie existe déjà.',
            'parent_id.exists' => 'La catégorie parente n\'existe pas.',
            'color.regex'   => 'La couleur doit être au format hexadécimal (#RRGGBB).',
        ]);

        // Vérifier max 2 niveaux : si parent_id fourni,
        // le parent NE DOIT PAS lui-même avoir un parent
        if (!empty($validated['parent_id'])) {
            $parent = Category::find($validated['parent_id']);
            if ($parent && !is_null($parent->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Maximum 2 niveaux autorisés (Catégorie > Sous-catégorie).',
                ], 422);
            }
        }

        // Générer le slug
        $slug = Str::slug($validated['name']);
        $originalSlug = $slug;
        $counter = 1;
        while (Category::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter++;
        }

        $category = Category::create([
            'name'        => $validated['name'],
            'slug'        => $slug,
            'description' => $validated['description'] ?? null,
            'icon'        => $validated['icon'] ?? null,
            'color'       => $validated['color'] ?? '#6C63FF',
            'parent_id'   => $validated['parent_id'] ?? null,
            'sort_order'  => $validated['sort_order'] ?? 0,
            'is_active'   => $validated['is_active'] ?? true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Catégorie créée avec succès.',
            'data'    => $category,
        ], 201);
    }

    // =========================================================
    // MODIFIER UNE CATÉGORIE
    // PUT /api/v1/admin/categories/{category}
    // SuperAdmin uniquement
    // =========================================================
    public function update(Request $request, Category $category): JsonResponse
    {
        $validated = $request->validate([
            'name'        => 'sometimes|string|max:100|unique:categories,name,' . $category->id,
            'description' => 'nullable|string|max:500',
            'icon'        => 'nullable|string|max:10',
            'color'       => 'nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'parent_id'   => 'nullable|exists:categories,id',
            'sort_order'  => 'nullable|integer|min:0',
            'is_active'   => 'nullable|boolean',
        ]);

        // Vérifier max 2 niveaux
        if (!empty($validated['parent_id'])) {
            // Ne peut pas être son propre parent
            if ($validated['parent_id'] == $category->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Une catégorie ne peut pas être son propre parent.',
                ], 422);
            }

            $parent = Category::find($validated['parent_id']);
            if ($parent && !is_null($parent->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Maximum 2 niveaux autorisés.',
                ], 422);
            }
        }

        // Régénérer le slug si le nom change
        if (isset($validated['name']) && $validated['name'] !== $category->name) {
            $slug = Str::slug($validated['name']);
            $originalSlug = $slug;
            $counter = 1;
            while (Category::where('slug', $slug)->where('id', '!=', $category->id)->exists()) {
                $slug = $originalSlug . '-' . $counter++;
            }
            $validated['slug'] = $slug;
        }

        $category->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Catégorie mise à jour.',
            'data'    => $category->fresh(['children', 'parent']),
        ]);
    }

    // =========================================================
    // SUPPRIMER UNE CATÉGORIE
    // DELETE /api/v1/admin/categories/{category}
    // SuperAdmin uniquement
    // =========================================================
    public function destroy(Category $category): JsonResponse
    {
        // Vérifier si des quiz utilisent cette catégorie
        $quizCount = \App\Models\Quiz::where('category_id', $category->id)
                        ->orWhere('subcategory_id', $category->id)
                        ->count();

        if ($quizCount > 0) {
            return response()->json([
                'success' => false,
                'message' => "Impossible de supprimer : {$quizCount} quiz utilisent cette catégorie.",
                'quiz_count' => $quizCount,
            ], 422);
        }

        $name = $category->name;
        $category->delete(); // Supprime aussi les sous-catégories (cascade)

        return response()->json([
            'success' => true,
            'message' => "Catégorie '{$name}' supprimée.",
        ]);
    }
}
4.2 - QuizController
PHP

<?php
// app/Http/Controllers/Api/QuizController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Answer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    // =========================================================
    // CONSTANTES - Nombre de questions par round et par mode
    // =========================================================
    const QUESTIONS_CONFIG = [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
        'all'       => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
    ];

    // =========================================================
    // LISTE DES QUIZ DE L'UTILISATEUR CONNECTÉ
    // GET /api/v1/quizzes
    // =========================================================
    public function index(Request $request): JsonResponse
    {
        $user  = $request->user();
        $query = Quiz::where('user_id', $user->id)
                     ->with([
                         'category:id,name,icon,color',
                         'subcategory:id,name',
                     ])
                     ->withCount('questions');

        // Recherche
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('quiz_id', $request->search);
            });
        }

        // Filtres
        if ($request->status) {
            $query->where('status', $request->status);
        }
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }
        if ($request->source) {
            $query->where('source', $request->source);
        }

        // Tri
        $sortBy  = in_array($request->sort_by, ['created_at', 'title', 'play_count'])
                   ? $request->sort_by : 'created_at';
        $sortDir = $request->sort_dir === 'asc' ? 'asc' : 'desc';

        $quizzes = $query->orderBy($sortBy, $sortDir)
                         ->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // VOIR UN QUIZ (propriétaire uniquement)
    // GET /api/v1/quizzes/{quiz}
    // =========================================================
    public function show(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier que l'utilisateur est le propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $quiz->load([
            'category:id,name,icon,color',
            'subcategory:id,name',
            'questions' => function ($q) {
                $q->orderBy('round_number')
                  ->orderBy('question_order')
                  ->with('answers');
            },
        ]);

        return response()->json([
            'success' => true,
            'data'    => [
                'quiz'               => $this->formatQuizDetail($quiz),
                'questions_by_round' => $this->groupQuestionsByRound($quiz),
                'is_complete'        => $quiz->is_complete,
                'completion_status'  => $this->getCompletionStatus($quiz),
            ],
        ]);
    }

    // =========================================================
    // CRÉER UN QUIZ
    // POST /api/v1/quizzes
    // =========================================================
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title'          => 'required|string|max:255',
            'description'    => 'nullable|string|max:1000',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|string|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'game_mode'      => 'nullable|in:1_player,2_players,3_players,all',
            'is_public'      => 'nullable|boolean',
        ], [
            'title.required'         => 'Le titre est obligatoire.',
            'category_id.exists'     => 'La catégorie sélectionnée n\'existe pas.',
            'subcategory_id.exists'  => 'La sous-catégorie sélectionnée n\'existe pas.',
        ]);

        // Valider la cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id']) && !empty($validated['category_id'])) {
            $subcategory = Category::find($validated['subcategory_id']);
            if (!$subcategory || $subcategory->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'La sous-catégorie ne correspond pas à la catégorie sélectionnée.',
                ], 422);
            }
        }

        // Valider que category_id est bien une catégorie racine
        if (!empty($validated['category_id'])) {
            $category = Category::find($validated['category_id']);
            if ($category && !is_null($category->parent_id)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Veuillez sélectionner une catégorie principale (pas une sous-catégorie).',
                ], 422);
            }
        }

        $quiz = Quiz::create([
            'title'          => $validated['title'],
            'description'    => $validated['description'] ?? null,
            'user_id'        => $request->user()->id,
            'category_id'    => $validated['category_id'] ?? null,
            'subcategory_id' => $validated['subcategory_id'] ?? null,
            'language'       => $validated['language'] ?? 'fr',
            'difficulty'     => $validated['difficulty'] ?? 'mixed',
            'game_mode'      => $validated['game_mode'] ?? 'all',
            'is_public'      => $validated['is_public'] ?? false,
            'source'         => 'manual',
            'status'         => 'draft',
            // quiz_id généré automatiquement par le modèle
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Quiz créé avec succès !',
            'data'    => [
                'quiz'    => $this->formatQuizDetail($quiz->load([
                    'category:id,name,icon,color',
                    'subcategory:id,name',
                ])),
                'quiz_id' => $quiz->quiz_id,
            ],
        ], 201);
    }

    // =========================================================
    // MODIFIER UN QUIZ
    // PUT /api/v1/quizzes/{quiz}
    // =========================================================
    public function update(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $validated = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'description'    => 'nullable|string|max:1000',
            'category_id'    => 'nullable|exists:categories,id',
            'subcategory_id' => 'nullable|exists:categories,id',
            'language'       => 'nullable|string|in:fr,en,es,de,ar',
            'difficulty'     => 'nullable|in:easy,medium,hard,mixed',
            'game_mode'      => 'nullable|in:1_player,2_players,3_players,all',
            'is_public'      => 'nullable|boolean',
            'status'         => 'nullable|in:draft,published,archived',
        ]);

        // Validation cohérence catégorie/sous-catégorie
        if (!empty($validated['subcategory_id']) && !empty($validated['category_id'])) {
            $subcategory = Category::find($validated['subcategory_id']);
            if (!$subcategory || $subcategory->parent_id != $validated['category_id']) {
                return response()->json([
                    'success' => false,
                    'message' => 'La sous-catégorie ne correspond pas à la catégorie.',
                ], 422);
            }
        }

        // Vérification avant publication
        if (isset($validated['status']) && $validated['status'] === 'published') {
            if (!$quiz->is_complete) {
                $completionStatus = $this->getCompletionStatus($quiz);
                return response()->json([
                    'success'           => false,
                    'message'           => 'Le quiz n\'est pas complet. Ajoutez les questions manquantes.',
                    'completion_status' => $completionStatus,
                ], 422);
            }
        }

        $quiz->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Quiz mis à jour.',
            'data'    => $this->formatQuizDetail(
                $quiz->fresh(['category:id,name,icon,color', 'subcategory:id,name'])
            ),
        ]);
    }

    // =========================================================
    // SUPPRIMER UN QUIZ
    // DELETE /api/v1/quizzes/{quiz}
    // =========================================================
    public function destroy(Request $request, Quiz $quiz): JsonResponse
    {
        // Vérifier propriétaire
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Supprimer les médias associés
        $this->deleteQuizMediaFiles($quiz);

        $title  = $quiz->title;
        $quizId = $quiz->quiz_id;
        $quiz->delete();

        return response()->json([
            'success' => true,
            'message' => "Quiz '{$title}' ({$quizId}) supprimé.",
        ]);
    }

    // =========================================================
    // DUPLIQUER UN QUIZ
    // POST /api/v1/quizzes/{quiz}/duplicate
    // =========================================================
    public function duplicate(Request $request, Quiz $quiz): JsonResponse
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        // Créer le nouveau quiz
        $newQuiz = Quiz::create([
            'title'          => $quiz->title . ' (copie)',
            'description'    => $quiz->description,
            'user_id'        => $request->user()->id,
            'category_id'    => $quiz->category_id,
            'subcategory_id' => $quiz->subcategory_id,
            'language'       => $quiz->language,
            'difficulty'     => $quiz->difficulty,
            'game_mode'      => $quiz->game_mode,
            'is_public'      => false,
            'source'         => $quiz->source,
            'status'         => 'draft',
        ]);

        // Dupliquer les questions et réponses
        foreach ($quiz->questions()->with('answers')->get() as $question) {
            $newQuestion = Question::create([
                'quiz_id'        => $newQuiz->id,
                'round_number'   => $question->round_number,
                'question_order' => $question->question_order,
                'question_text'  => $question->question_text,
                'media_type'     => $question->media_type,
                'media_url'      => $question->media_url,
                'difficulty'     => $question->difficulty,
                'timer_seconds'  => $question->timer_seconds,
                'explanation'    => $question->explanation,
            ]);

            foreach ($question->answers as $answer) {
                Answer::create([
                    'question_id' => $newQuestion->id,
                    'letter'      => $answer->letter,
                    'answer_text' => $answer->answer_text,
                    'is_correct'  => $answer->is_correct,
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Quiz dupliqué avec succès.',
            'data'    => [
                'quiz'    => $this->formatQuizDetail($newQuiz->load([
                    'category:id,name', 'subcategory:id,name',
                ])),
                'quiz_id' => $newQuiz->quiz_id,
            ],
        ], 201);
    }

    // =========================================================
    // QUIZ PUBLICS (bibliothèque)
    // GET /api/v1/quizzes/public
    // =========================================================
    public function publicIndex(Request $request): JsonResponse
    {
        $query = Quiz::where('is_public', true)
                     ->where('status', 'published')
                     ->with([
                         'user:id,name',
                         'category:id,name,icon,color',
                         'subcategory:id,name',
                     ])
                     ->withCount('questions');

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }
        if ($request->subcategory_id) {
            $query->where('subcategory_id', $request->subcategory_id);
        }
        if ($request->search) {
            $query->where('title', 'like', "%{$request->search}%");
        }
        if ($request->difficulty) {
            $query->where('difficulty', $request->difficulty);
        }
        if ($request->game_mode) {
            $query->whereIn('game_mode', [$request->game_mode, 'all']);
        }

        $quizzes = $query->orderByDesc('play_count')
                         ->paginate($request->per_page ?? 12);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // RÉCUPÉRER UN QUIZ PAR QUIZ_ID
    // GET /api/v1/game/{quiz_id}
    // Public - Endpoint critique pour Neurona Arena
    // =========================================================
    public function getByQuizId(string $quizId): JsonResponse
    {
        $quiz = Quiz::where('quiz_id', strtoupper($quizId))
                    ->where('status', 'published')
                    ->with([
                        'category:id,name,icon,color',
                        'subcategory:id,name',
                        'questions' => function ($q) {
                            $q->orderBy('round_number')
                              ->orderBy('question_order')
                              ->with('answers');
                        },
                    ])
                    ->first();

        if (!$quiz) {
            return response()->json([
                'success' => false,
                'message' => 'Quiz introuvable. Vérifiez le code et réessayez.',
            ], 404);
        }

        // Incrémenter le compteur de parties
        $quiz->incrementPlayCount();

        // Retourner le JSON formaté pour Neurona Arena
        return response()->json([
            'success' => true,
            'data'    => $this->buildGameJson($quiz),
        ]);
    }

    // =========================================================
    // EXPORT JSON COMPLET
    // GET /api/v1/quizzes/{quiz}/export
    // Authentifié - pour preview avant de jouer
    // =========================================================
    public function exportJson(Request $request, Quiz $quiz): JsonResponse
    {
        if ($quiz->user_id !== $request->user()->id
            && $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé.',
            ], 403);
        }

        $quiz->load([
            'category:id,name,icon,color',
            'subcategory:id,name',
            'questions' => function ($q) {
                $q->orderBy('round_number')
                  ->orderBy('question_order')
                  ->with('answers');
            },
        ]);

        return response()->json([
            'success' => true,
            'data'    => $this->buildGameJson($quiz),
        ]);
    }

    // =========================================================
    // CONSTRUIRE LE JSON FINAL POUR NEURONA ARENA
    // =========================================================
    private function buildGameJson(Quiz $quiz): array
    {
        $questionsByRound = $quiz->questions->groupBy('round_number');

        return [
            'game' => [
                'id'          => $quiz->quiz_id,
                'title'       => $quiz->title,
                'description' => $quiz->description,
                'category'    => $quiz->category?->name ?? 'Culture Générale',
                'subcategory' => $quiz->subcategory?->name ?? null,
                'language'    => $quiz->language,
                'difficulty'  => $quiz->difficulty,
                'game_mode'   => $quiz->game_mode,
                'created_at'  => $quiz->created_at->toIso8601String(),
                'rounds'      => [
                    'round1' => $this->buildRound(
                        1,
                        'La Sélection',
                        'buzzer_rebond',
                        [
                            'correct_buzz'   => 2,
                            'wrong_buzz'     => -1,
                            'correct_rebond' => 1,
                        ],
                        15,
                        $questionsByRound->get(1, collect())
                    ),
                    'round2' => $this->buildRound(
                        2,
                        'Le Face à Face Rapide',
                        'all_answer',
                        [
                            'fastest_correct' => 3,
                            'second_correct'  => 1,
                            'wrong'           => -1,
                        ],
                        8,
                        $questionsByRound->get(2, collect())
                    ),
                    'round3' => $this->buildRound(
                        3,
                        'Le Défi',
                        'buzzer_bet',
                        [
                            'bet_options'         => [1, 2, 3],
                            'correct_multiplier'  => 2,
                            'wrong_loses_bet'     => true,
                        ],
                        12,
                        $questionsByRound->get(3, collect())
                    ),
                    'round4' => $this->buildRound(
                        4,
                        'La Finale Ultime',
                        'buzzer_escalation',
                        [
                            'points_sequence'     => [2, 4, 6, 8, 10],
                            'target_score'        => 16,
                            'wrong_penalty_ratio' => 0.5,
                        ],
                        15,
                        $questionsByRound->get(4, collect())
                    ),
                ],
                'mode_config' => [
                    '1_player' => [
                        'round1_min_score' => 10,
                        'round2_min_score' => 20,
                        'round3_min_score' => 30,
                        'round4_target'    => 20,
                        'top5_enabled'     => true,
                    ],
                    '2_players' => [
                        'round1_elimination' => false,
                        'round2_elimination' => false,
                    ],
                    '3_players' => [
                        'round1_elimination' => true,
                        'round2_elimination' => true,
                        'finalist_count'     => 2,
                    ],
                ],
            ],
        ];
    }

    // =========================================================
    // CONSTRUIRE UN ROUND
    // =========================================================
    private function buildRound(
        int    $number,
        string $name,
        string $type,
        array  $scoring,
        int    $defaultTimer,
               $questions
    ): array {
        return [
            'round_number'  => $number,
            'name'          => $name,
            'type'          => $type,
            'timer_seconds' => $defaultTimer,
            'scoring'       => $scoring,
            'questions'     => $questions->map(function ($q) {
                return [
                    'id'             => $q->id,
                    'text'           => $q->question_text,
                    'media_type'     => $q->media_type,
                    'media_url'      => $q->media_url,
                    'difficulty'     => $q->difficulty,
                    'timer_seconds'  => $q->timer_seconds,
                    'explanation'    => $q->explanation,
                    'answers'        => $q->answers->map(fn($a) => [
                        'letter'     => $a->letter,
                        'text'       => $a->answer_text,
                        'is_correct' => $a->is_correct,
                    ])->values()->toArray(),
                ];
            })->values()->toArray(),
        ];
    }

    // =========================================================
    // FORMATER UN QUIZ POUR LA RÉPONSE API
    // =========================================================
    private function formatQuizDetail(Quiz $quiz): array
    {
        return [
            'id'               => $quiz->id,
            'quiz_id'          => $quiz->quiz_id,
            'title'            => $quiz->title,
            'description'      => $quiz->description,
            'language'         => $quiz->language,
            'difficulty'       => $quiz->difficulty,
            'game_mode'        => $quiz->game_mode,
            'status'           => $quiz->status,
            'source'           => $quiz->source,
            'is_public'        => $quiz->is_public,
            'play_count'       => $quiz->play_count,
            'category'         => $quiz->category
                ? ['id' => $quiz->category->id,
                   'name' => $quiz->category->name,
                   'icon' => $quiz->category->icon,
                   'color'=> $quiz->category->color]
                : null,
            'subcategory'      => $quiz->subcategory
                ? ['id' => $quiz->subcategory->id, 'name' => $quiz->subcategory->name]
                : null,
            'category_display' => $quiz->category_full_name,
            'questions_count'  => $quiz->questions_count ?? 0,
            'is_complete'      => $quiz->is_complete,
            'created_at'       => $quiz->created_at->toIso8601String(),
            'updated_at'       => $quiz->updated_at->toIso8601String(),
        ];
    }

    // =========================================================
    // GROUPER LES QUESTIONS PAR ROUND
    // =========================================================
    private function groupQuestionsByRound(Quiz $quiz): array
    {
        $result = [];
        $roundNames = [
            1 => 'La Sélection',
            2 => 'Le Face à Face Rapide',
            3 => 'Le Défi',
            4 => 'La Finale Ultime',
        ];

        for ($round = 1; $round <= 4; $round++) {
            $questions = $quiz->questions
                ->where('round_number', $round)
                ->values();

            $result["round{$round}"] = [
                'round_number' => $round,
                'name'         => $roundNames[$round],
                'count'        => $questions->count(),
                'questions'    => $questions->map(fn($q) => [
                    'id'            => $q->id,
                    'order'         => $q->question_order,
                    'text'          => $q->question_text,
                    'media_type'    => $q->media_type,
                    'media_url'     => $q->media_url,
                    'difficulty'    => $q->difficulty,
                    'timer_seconds' => $q->timer_seconds,
                    'answers'       => $q->answers->map(fn($a) => [
                        'id'         => $a->id,
                        'letter'     => $a->letter,
                        'text'       => $a->answer_text,
                        'is_correct' => $a->is_correct,
                    ])->values(),
                ])->values(),
            ];
        }

        return $result;
    }

    // =========================================================
    // STATUT DE COMPLÉTION DU QUIZ
    // =========================================================
    private function getCompletionStatus(Quiz $quiz): array
    {
        $mode       = $quiz->game_mode === 'all' ? '3_players' : $quiz->game_mode;
        $required   = self::QUESTIONS_CONFIG[$mode] ?? self::QUESTIONS_CONFIG['all'];
        $counts     = $quiz->questions
                           ->groupBy('round_number')
                           ->map->count();

        $status = [];
        for ($r = 1; $r <= 4; $r++) {
            $current  = $counts->get($r, 0);
            $needed   = $required[$r];
            $status["round{$r}"] = [
                'round_number' => $r,
                'current'      => $current,
                'required'     => $needed,
                'complete'     => $current >= $needed,
                'missing'      => max(0, $needed - $current),
            ];
        }

        return $status;
    }

    // =========================================================
    // SUPPRIMER LES MÉDIAS D'UN QUIZ
    // =========================================================
    private function deleteQuizMediaFiles(Quiz $quiz): void
    {
        foreach ($quiz->questions as $question) {
            if ($question->media_url) {
                $path = str_replace(
                    config('app.url') . '/storage/',
                    '',
                    $question->media_url
                );
                \Storage::disk('public')->delete($path);
            }
        }
    }
}
4.3 - Ajouter les routes manquantes
PHP

// Ajouter dans routes/api.php dans le groupe auth:sanctum

// Quiz publics (sans auth)
Route::get('/quizzes/public', [QuizController::class, 'publicIndex']);

// Dupliquer un quiz
Route::post('/quizzes/{quiz}/duplicate', [QuizController::class, 'duplicate']);
4.4 - Mise à jour Modèle Quiz (is_complete corrigé)
PHP

// Dans app/Models/Quiz.php
// Remplacer getIsCompleteAttribute par :

public function getIsCompleteAttribute(): bool
{
    $mode     = $this->game_mode === 'all' ? '3_players' : $this->game_mode;
    $required = [
        '3_players' => [1 => 9, 2 => 8, 3 => 6, 4 => 5],
        '2_players' => [1 => 7, 2 => 6, 3 => 5, 4 => 5],
        '1_player'  => [1 => 6, 2 => 5, 3 => 4, 4 => 5],
    ];

    $config = $required[$mode] ?? $required['3_players'];
    $counts = $this->questions
                   ->groupBy('round_number')
                   ->map->count();

    for ($r = 1; $r <= 4; $r++) {
        if (($counts->get($r, 0)) < $config[$r]) {
            return false;
        }
    }

    return true;
}
✅ TEST RAPIDE
Bash

# Tester avec curl ou Postman

# 1. Login
POST http://localhost:8000/api/v1/login
Body: { "email": "superadmin@neurona-arena.com", "password": "NeuronaAdmin@2025!" }

# 2. Créer un quiz
POST http://localhost:8000/api/v1/quizzes
Header: Authorization: Bearer {token}
Body: {
    "title": "Quiz Football Test",
    "category_id": 2,
    "subcategory_id": 10,
    "difficulty": "mixed",
    "game_mode": "all"
}

# 3. Récupérer catégories (public)
GET http://localhost:8000/api/v1/categories

# 4. Récupérer quiz par code (Neurona Arena)
GET http://localhost:8000/api/v1/game/NAFO1234ABCD
✅ RÉCAPITULATIF ÉTAPE 4
Élément	Status
CategoryController complet (CRUD + subcategories)	✅
Validation max 2 niveaux catégories	✅
QuizController CRUD complet	✅
Validation propriétaire du quiz	✅
Endpoint GET /game/{quiz_id} pour Neurona Arena	✅
JSON complet avec 4 rounds et scoring	✅
Export JSON authentifié	✅
Duplication de quiz	✅
getCompletionStatus() par mode de jeu	✅
Suppression médias en cascade	✅
Voulez-vous continuer avec l'Étape 5/10 : QuestionController + AnswerController (CRUD questions et réponses A/B/C/D) ?





Passe à l"ETAPE 4


Max


Correction de l'erreur Foreign Key
🔍 DIAGNOSTIC
text

Le problème vient du fait que la table `quizzes` utilise 
$table->id() qui génère un BIGINT UNSIGNED
mais la foreign key dans `questions` utilise 
$table->foreignId() qui doit pointer vers un BIGINT UNSIGNED

Le vrai problème ici est l'ORDRE des migrations.
La table `quizzes` doit exister AVANT `questions`.
Vérifier l'ordre de vos fichiers de migration
Bash

# Lister vos migrations dans l'ordre
php artisan migrate:status
text

Vérifiez que vos fichiers sont nommés dans CET ordre :
✅ 0001_01_01_000000_create_users_table.php
✅ 2024_01_01_000001_create_categories_table.php
✅ 2024_01_01_000002_create_quizzes_table.php       ← AVANT questions
✅ 2024_01_01_000003_create_questions_table.php
✅ 2024_01_01_000004_create_answers_table.php
✅ SOLUTION COMPLÈTE - Migrations corrigées
Étape 1 : Supprimer et recréer
Bash

# Supprimer toutes les tables et recommencer
php artisan migrate:fresh
Migration 1 - users (déjà ok)
PHP

<?php
// database/migrations/0001_01_01_000000_create_users_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id(); // BIGINT UNSIGNED AUTO_INCREMENT
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('avatar')->nullable();
            $table->enum('role', ['superadmin', 'user'])->default('user');
            $table->boolean('is_active')->default(true);
            $table->timestamp('last_login_at')->nullable();
            $table->rememberToken();
            $table->timestamps();

            $table->index('role');
            $table->index('is_active');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
Migration 2 - categories
PHP

<?php
// database/migrations/2024_01_01_000001_create_categories_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Créer d'abord SANS la foreign key parent_id
        Schema::create('categories', function (Blueprint $table) {
            $table->id(); // BIGINT UNSIGNED
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->string('color', 7)->default('#6C63FF');
            
            // BIGINT UNSIGNED nullable pour correspondre à id()
            $table->unsignedBigInteger('parent_id')->nullable();
            
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        // Ajouter la foreign key APRÈS création de la table
        Schema::table('categories', function (Blueprint $table) {
            $table->foreign('parent_id')
                  ->references('id')
                  ->on('categories')
                  ->onDelete('cascade');

            $table->index(['parent_id', 'is_active']);
            $table->index('slug');
        });
    }

    public function down(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->dropForeign(['parent_id']);
        });
        Schema::dropIfExists('categories');
    }
};
Migration 3 - quizzes
PHP

<?php
// database/migrations/2024_01_01_000002_create_quizzes_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quizzes', function (Blueprint $table) {
            $table->id(); // BIGINT UNSIGNED

            $table->string('quiz_id', 12)->unique();

            $table->string('title');
            $table->text('description')->nullable();

            // FK vers users.id (BIGINT UNSIGNED)
            $table->unsignedBigInteger('user_id');
            $table->foreign('user_id')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            // FK vers categories.id (BIGINT UNSIGNED) - nullable
            $table->unsignedBigInteger('category_id')->nullable();
            $table->foreign('category_id')
                  ->references('id')
                  ->on('categories')
                  ->onDelete('set null');

            // FK vers categories.id pour sous-catégorie - nullable
            $table->unsignedBigInteger('subcategory_id')->nullable();
            $table->foreign('subcategory_id')
                  ->references('id')
                  ->on('categories')
                  ->onDelete('set null');

            $table->string('language', 5)->default('fr');
            $table->enum('source', ['manual', 'deepseek'])->default('manual');
            $table->enum('status', ['draft', 'published', 'archived'])->default('draft');
            $table->enum('difficulty', ['easy', 'medium', 'hard', 'mixed'])->default('mixed');
            $table->enum('game_mode', ['1_player', '2_players', '3_players', 'all'])->default('all');
            $table->boolean('is_public')->default(false);
            $table->integer('play_count')->default(0);
            $table->text('deepseek_prompt')->nullable();
            $table->timestamps();

            // Index
            $table->index('quiz_id');
            $table->index(['user_id', 'status']);
            $table->index(['category_id', 'subcategory_id']);
            $table->index(['is_public', 'status']);
        });
    }

    public function down(): void
    {
        Schema::table('quizzes', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropForeign(['category_id']);
            $table->dropForeign(['subcategory_id']);
        });
        Schema::dropIfExists('quizzes');
    }
};
Migration 4 - questions
PHP

<?php
// database/migrations/2024_01_01_000003_create_questions_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
            $table->id(); // BIGINT UNSIGNED

            // FK vers quizzes.id (BIGINT UNSIGNED)
            $table->unsignedBigInteger('quiz_id');
            $table->foreign('quiz_id')
                  ->references('id')
                  ->on('quizzes')
                  ->onDelete('cascade');

            $table->unsignedTinyInteger('round_number');
            $table->unsignedSmallInteger('question_order')->default(0);
            $table->text('question_text');
            $table->enum('media_type', ['none', 'image', 'audio'])->default('none');
            $table->string('media_url')->nullable();
            $table->enum('difficulty', ['easy', 'medium', 'hard'])->default('medium');
            $table->unsignedSmallInteger('timer_seconds')->default(15);
            $table->text('explanation')->nullable();
            $table->timestamps();

            $table->index(['quiz_id', 'round_number', 'question_order']);
        });
    }

    public function down(): void
    {
        Schema::table('questions', function (Blueprint $table) {
            $table->dropForeign(['quiz_id']);
        });
        Schema::dropIfExists('questions');
    }
};
Migration 5 - answers
PHP

<?php
// database/migrations/2024_01_01_000004_create_answers_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('answers', function (Blueprint $table) {
            $table->id(); // BIGINT UNSIGNED

            // FK vers questions.id (BIGINT UNSIGNED)
            $table->unsignedBigInteger('question_id');
            $table->foreign('question_id')
                  ->references('id')
                  ->on('questions')
                  ->onDelete('cascade');

            $table->char('letter', 1);
            $table->text('answer_text');
            $table->boolean('is_correct')->default(false);
            $table->timestamps();

            $table->unique(['question_id', 'letter']);
            $table->index('question_id');
        });
    }

    public function down(): void
    {
        Schema::table('answers', function (Blueprint $table) {
            $table->dropForeign(['question_id']);
        });
        Schema::dropIfExists('answers');
    }
};
🚀 Lancer les migrations
Bash

# Repartir de zéro proprement
php artisan migrate:fresh --seed

# Si succès vous devriez voir :
#  INFO  Running migrations.
#  ✅ 0001_01_01_000000_create_users_table ............. done
#  ✅ 2024_01_01_000001_create_categories_table ........ done
#  ✅ 2024_01_01_000002_create_quizzes_table ........... done
#  ✅ 2024_01_01_000003_create_questions_table ......... done
#  ✅ 2024_01_01_000004_create_answers_table ........... done
#
#  INFO  Running seeders.
#  ✅ SuperAdminSeeder ...... done
#  ✅ CategorySeeder ........ done
📋 Règle à retenir
text

⚠️  RÈGLE FOREIGN KEY MYSQL :

Les deux colonnes liées DOIVENT avoir exactement 
le même type :

$table->id()                    → BIGINT UNSIGNED
$table->unsignedBigInteger()    → BIGINT UNSIGNED ✅

$table->foreignId()             → utilise unsignedBigInteger()
                                  en interne, mais peut causer
                                  des conflits de nommage.

✅ SOLUTION FIABLE : toujours utiliser
   $table->unsignedBigInteger('colonne_id')
   + $table->foreign('colonne_id')->references('id')->on('table')
Essayez php artisan migrate:fresh --seed et dites-moi si ça passe. Ensuite nous attaquons l'Étape 4/10 : CategoryController + QuizController !





Illuminate\Database\QueryException

SQLSTATE[HY000]: General error: 1005 Can't create table neurona_arena.questions (errno: 150 "Foreign key constraint is incorrectly formed") (Connection: mysql, SQL: alter table questions add constraint questions_quiz_id_foreign foreign key (quiz_id) references quizzes (id) on delete cascade)

at vendor\laravel\framework\src\Illuminate\Database\Connection.php:825
821▕ $this->getName(), $query, $this->prepareBindings($bindings), $e
822▕ );
823▕ }
824▕
➜ 825▕ throw new QueryException(
826▕ $this->getName(), $query, $this->prepareBindings($bindings), $e
827▕ );
828▕ }
829▕ }

1 vendor\laravel\framework\src\Illuminate\Database\Connection.php:571
PDOException::("SQLSTATE[HY000]: General error: 1005 Can't create table neurona_arena.questions (errno: 150 "Foreign key constraint is incorrectly formed")")

2 vendor\laravel\framework\src\Illuminate\Database\Connection.php:571
PDOStatement::execute()


Max


ÉTAPE 3/10 - Authentification API + Super Admin + Dashboard
🔐 SYSTÈME DE RÔLES
text

SuperAdmin  → Droits sur TOUT (utilisateurs + tous les quiz)
User        → Droits sur SES quiz uniquement (son dashboard)

Règles :
✅ SuperAdmin peut voir/modifier/supprimer tous les utilisateurs
✅ SuperAdmin peut voir/modifier/supprimer tous les quiz
✅ SuperAdmin ne peut pas se supprimer lui-même
✅ User ne voit que ses propres quiz dans son dashboard
✅ User ne peut pas accéder aux données des autres users
✅ Un seul SuperAdmin possible (ou plusieurs si besoin)
3.1 - Mise à jour Migration users + Seeder SuperAdmin
PHP

<?php
// database/migrations/0001_01_01_000000_create_users_table.php
// (Remplacer la migration existante)

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('avatar')->nullable();
            
            // ================================================
            // RÔLES :
            // superadmin → accès total
            // user       → accès à ses quiz uniquement
            // ================================================
            $table->enum('role', ['superadmin', 'user'])
                  ->default('user');

            $table->boolean('is_active')
                  ->default(true)
                  ->comment('SuperAdmin peut désactiver un user');

            $table->timestamp('last_login_at')->nullable();
            $table->rememberToken();
            $table->timestamps();

            $table->index('role');
            $table->index('is_active');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
3.2 - Seeder SuperAdmin
PHP

<?php
// database/seeders/SuperAdminSeeder.php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        // Créer le SuperAdmin s'il n'existe pas déjà
        User::firstOrCreate(
            ['email' => 'superadmin@neurona-arena.com'],
            [
                'name'     => 'Super Admin',
                'password' => Hash::make('NeuronaAdmin@2025!'),
                'role'     => 'superadmin',
                'is_active' => true,
            ]
        );

        $this->command->info('✅ SuperAdmin créé : superadmin@neurona-arena.com');
        $this->command->warn('⚠️  Changez le mot de passe en production !');
    }
}
PHP

<?php
// database/seeders/DatabaseSeeder.php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            SuperAdminSeeder::class,
            CategorySeeder::class,
        ]);
    }
}
3.3 - Seeder Catégories
PHP

<?php
// database/seeders/CategorySeeder.php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name'  => 'Culture Générale',
                'slug'  => 'culture-generale',
                'icon'  => '🌍',
                'color' => '#6C63FF',
                'children' => [],
            ],
            [
                'name'  => 'Sport',
                'slug'  => 'sport',
                'icon'  => '⚽',
                'color' => '#FF6B6B',
                'children' => [
                    ['name' => 'Football',    'slug' => 'football',    'icon' => '⚽', 'color' => '#FF6B6B'],
                    ['name' => 'Basketball',  'slug' => 'basketball',  'icon' => '🏀', 'color' => '#FF6B6B'],
                    ['name' => 'Tennis',      'slug' => 'tennis',      'icon' => '🎾', 'color' => '#FF6B6B'],
                    ['name' => 'Rugby',       'slug' => 'rugby',       'icon' => '🏉', 'color' => '#FF6B6B'],
                    ['name' => 'Natation',    'slug' => 'natation',    'icon' => '🏊', 'color' => '#FF6B6B'],
                    ['name' => 'Athlétisme',  'slug' => 'athletisme',  'icon' => '🏃', 'color' => '#FF6B6B'],
                ],
            ],
            [
                'name'  => 'Sciences',
                'slug'  => 'sciences',
                'icon'  => '🔬',
                'color' => '#4ECDC4',
                'children' => [
                    ['name' => 'Physique',    'slug' => 'physique',    'icon' => '⚛️',  'color' => '#4ECDC4'],
                    ['name' => 'Biologie',    'slug' => 'biologie',    'icon' => '🧬', 'color' => '#4ECDC4'],
                    ['name' => 'Chimie',      'slug' => 'chimie',      'icon' => '🧪', 'color' => '#4ECDC4'],
                    ['name' => 'Astronomie',  'slug' => 'astronomie',  'icon' => '🔭', 'color' => '#4ECDC4'],
                    ['name' => 'Mathématiques','slug'=> 'mathematiques','icon'=> '📐', 'color' => '#4ECDC4'],
                ],
            ],
            [
                'name'  => 'Histoire',
                'slug'  => 'histoire',
                'icon'  => '📜',
                'color' => '#F7DC6F',
                'children' => [
                    ['name' => 'Antiquité',       'slug' => 'antiquite',        'icon' => '🏛️',  'color' => '#F7DC6F'],
                    ['name' => 'Moyen Âge',       'slug' => 'moyen-age',        'icon' => '⚔️',  'color' => '#F7DC6F'],
                    ['name' => 'Histoire Moderne', 'slug'=> 'histoire-moderne', 'icon' => '🗺️',  'color' => '#F7DC6F'],
                    ['name' => 'Seconde Guerre',  'slug' => 'seconde-guerre',   'icon' => '🎖️',  'color' => '#F7DC6F'],
                ],
            ],
            [
                'name'  => 'Géographie',
                'slug'  => 'geographie',
                'icon'  => '🗺️',
                'color' => '#27AE60',
                'children' => [
                    ['name' => 'Capitales',    'slug' => 'capitales',    'icon' => '🏙️', 'color' => '#27AE60'],
                    ['name' => 'Pays',         'slug' => 'pays',         'icon' => '🌍', 'color' => '#27AE60'],
                    ['name' => 'Océans & Mers','slug' => 'oceans-mers',  'icon' => '🌊', 'color' => '#27AE60'],
                ],
            ],
            [
                'name'  => 'Cinéma',
                'slug'  => 'cinema',
                'icon'  => '🎬',
                'color' => '#8E44AD',
                'children' => [
                    ['name' => 'Films',       'slug' => 'films',        'icon' => '🎥', 'color' => '#8E44AD'],
                    ['name' => 'Acteurs',     'slug' => 'acteurs',      'icon' => '🎭', 'color' => '#8E44AD'],
                    ['name' => 'Réalisateurs','slug' => 'realisateurs', 'icon' => '🎞️', 'color' => '#8E44AD'],
                ],
            ],
            [
                'name'  => 'Musique',
                'slug'  => 'musique',
                'icon'  => '🎵',
                'color' => '#E74C3C',
                'children' => [
                    ['name' => 'Pop',         'slug' => 'pop',          'icon' => '🎤', 'color' => '#E74C3C'],
                    ['name' => 'Rock',        'slug' => 'rock',         'icon' => '🎸', 'color' => '#E74C3C'],
                    ['name' => 'Jazz',        'slug' => 'jazz',         'icon' => '🎺', 'color' => '#E74C3C'],
                    ['name' => 'Classique',   'slug' => 'classique',    'icon' => '🎻', 'color' => '#E74C3C'],
                ],
            ],
            [
                'name'  => 'Technologie',
                'slug'  => 'technologie',
                'icon'  => '💻',
                'color' => '#2980B9',
                'children' => [
                    ['name' => 'Informatique', 'slug' => 'informatique', 'icon' => '🖥️', 'color' => '#2980B9'],
                    ['name' => 'Intelligence Artificielle', 'slug' => 'ia', 'icon' => '🤖', 'color' => '#2980B9'],
                    ['name' => 'Internet',     'slug' => 'internet',     'icon' => '🌐', 'color' => '#2980B9'],
                ],
            ],
            [
                'name'  => 'Littérature',
                'slug'  => 'litterature',
                'icon'  => '📚',
                'color' => '#D35400',
                'children' => [
                    ['name' => 'Romans',       'slug' => 'romans',       'icon' => '📖', 'color' => '#D35400'],
                    ['name' => 'Poésie',       'slug' => 'poesie',       'icon' => '✍️',  'color' => '#D35400'],
                    ['name' => 'BD & Manga',   'slug' => 'bd-manga',     'icon' => '📕', 'color' => '#D35400'],
                ],
            ],
        ];

        foreach ($categories as $catData) {
            $children = $catData['children'];
            unset($catData['children']);

            // Créer la catégorie racine
            $parent = Category::firstOrCreate(
                ['slug' => $catData['slug']],
                array_merge($catData, ['parent_id' => null])
            );

            // Créer les sous-catégories
            foreach ($children as $childData) {
                Category::firstOrCreate(
                    ['slug' => $childData['slug']],
                    array_merge($childData, ['parent_id' => $parent->id])
                );
            }
        }

        $this->command->info('✅ Catégories et sous-catégories créées !');
    }
}
3.4 - Middlewares
PHP

<?php
// app/Http/Middleware/IsSuperAdmin.php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class IsSuperAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès refusé. Droits SuperAdmin requis.',
            ], 403);
        }

        return $next($request);
    }
}
PHP

<?php
// app/Http/Middleware/IsActiveUser.php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class IsActiveUser
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user() && !$request->user()->is_active) {
            // Révoquer tous les tokens si compte désactivé
            $request->user()->tokens()->delete();

            return response()->json([
                'success' => false,
                'message' => 'Votre compte a été désactivé. Contactez l\'administrateur.',
            ], 403);
        }

        return $next($request);
    }
}
PHP

<?php
// bootstrap/app.php - Enregistrement des middlewares dans Laravel 11

use App\Http\Middleware\IsSuperAdmin;
use App\Http\Middleware\IsActiveUser;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->alias([
            'superadmin'  => IsSuperAdmin::class,
            'active.user' => IsActiveUser::class,
        ]);

        // Appliquer IsActiveUser sur toutes les routes auth
        $middleware->appendToGroup('api', IsActiveUser::class);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
3.5 - AuthController
PHP

<?php
// app/Http/Controllers/Api/AuthController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // =========================================================
    // REGISTER
    // =========================================================
    public function register(RegisterRequest $request): JsonResponse
    {
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => 'user', // Toujours 'user' à l'inscription
        ]);

        $token = $user->createToken('neurona-arena-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Compte créé avec succès !',
            'data'    => [
                'user'  => $this->formatUser($user),
                'token' => $token,
            ],
        ], 201);
    }

    // =========================================================
    // LOGIN
    // =========================================================
    public function login(LoginRequest $request): JsonResponse
    {
        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email ou mot de passe incorrect.',
            ], 401);
        }

        if (!$user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Votre compte a été désactivé. Contactez l\'administrateur.',
            ], 403);
        }

        // Mettre à jour last_login_at
        $user->update(['last_login_at' => now()]);

        // Révoquer les anciens tokens et créer un nouveau
        $user->tokens()->delete();
        $token = $user->createToken('neurona-arena-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Connexion réussie !',
            'data'    => [
                'user'  => $this->formatUser($user),
                'token' => $token,
            ],
        ]);
    }

    // =========================================================
    // LOGOUT
    // =========================================================
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
        ]);
    }

    // =========================================================
    // PROFIL UTILISATEUR CONNECTÉ
    // =========================================================
    public function user(Request $request): JsonResponse
    {
        $user = $request->user()->load([]);

        return response()->json([
            'success' => true,
            'data'    => [
                'user'  => $this->formatUser($user),
                'stats' => $user->dashboard_stats,
            ],
        ]);
    }

    // =========================================================
    // MISE À JOUR PROFIL
    // =========================================================
    public function updateProfile(Request $request): JsonResponse
    {
        $request->validate([
            'name'     => 'sometimes|string|max:255',
            'password' => 'sometimes|string|min:8|confirmed',
        ]);

        $user = $request->user();
        $data = [];

        if ($request->has('name')) {
            $data['name'] = $request->name;
        }

        if ($request->has('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Profil mis à jour.',
            'data'    => ['user' => $this->formatUser($user)],
        ]);
    }

    // =========================================================
    // HELPER FORMAT USER
    // =========================================================
    private function formatUser(User $user): array
    {
        return [
            'id'            => $user->id,
            'name'          => $user->name,
            'email'         => $user->email,
            'role'          => $user->role,
            'is_superadmin' => $user->role === 'superadmin',
            'is_active'     => $user->is_active,
            'avatar'        => $user->avatar,
            'last_login_at' => $user->last_login_at?->toIso8601String(),
            'created_at'    => $user->created_at->toIso8601String(),
        ];
    }
}
3.6 - SuperAdminController
PHP

<?php
// app/Http/Controllers/Api/SuperAdminController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class SuperAdminController extends Controller
{
    // =========================================================
    // DASHBOARD SUPERADMIN
    // =========================================================
    public function dashboard(): JsonResponse
    {
        $stats = [
            'total_users'      => User::where('role', 'user')->count(),
            'active_users'     => User::where('role', 'user')->where('is_active', true)->count(),
            'inactive_users'   => User::where('role', 'user')->where('is_active', false)->count(),
            'total_quizzes'    => Quiz::count(),
            'published_quizzes'=> Quiz::where('status', 'published')->count(),
            'draft_quizzes'    => Quiz::where('status', 'draft')->count(),
            'deepseek_quizzes' => Quiz::where('source', 'deepseek')->count(),
            'manual_quizzes'   => Quiz::where('source', 'manual')->count(),
            'total_plays'      => Quiz::sum('play_count'),
        ];

        $recentUsers = User::where('role', 'user')
                           ->latest()
                           ->take(5)
                           ->get(['id', 'name', 'email', 'is_active', 'created_at']);

        $recentQuizzes = Quiz::with(['user:id,name', 'category:id,name'])
                             ->latest()
                             ->take(5)
                             ->get(['id', 'quiz_id', 'title', 'user_id',
                                    'category_id', 'status', 'play_count', 'created_at']);

        return response()->json([
            'success' => true,
            'data'    => [
                'stats'          => $stats,
                'recent_users'   => $recentUsers,
                'recent_quizzes' => $recentQuizzes,
            ],
        ]);
    }

    // =========================================================
    // LISTE TOUS LES UTILISATEURS
    // =========================================================
    public function listUsers(Request $request): JsonResponse
    {
        $query = User::where('role', 'user');

        // Recherche
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%");
            });
        }

        // Filtre actif/inactif
        if ($request->has('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $users = $query->withCount('quizzes')
                       ->latest()
                       ->paginate($request->per_page ?? 15);

        return response()->json([
            'success' => true,
            'data'    => $users,
        ]);
    }

    // =========================================================
    // VOIR UN UTILISATEUR + SES QUIZ
    // =========================================================
    public function showUser(User $user): JsonResponse
    {
        // Empêcher de voir les autres superadmins
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Action non autorisée sur ce compte.',
            ], 403);
        }

        $user->loadCount('quizzes');
        $quizzes = Quiz::where('user_id', $user->id)
                       ->with(['category:id,name', 'subcategory:id,name'])
                       ->withCount('questions')
                       ->latest()
                       ->paginate(10);

        return response()->json([
            'success' => true,
            'data'    => [
                'user'   => array_merge($user->toArray(), [
                    'stats' => $user->dashboard_stats,
                ]),
                'quizzes' => $quizzes,
            ],
        ]);
    }

    // =========================================================
    // MODIFIER UN UTILISATEUR
    // =========================================================
    public function updateUser(Request $request, User $user): JsonResponse
    {
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de modifier un SuperAdmin.',
            ], 403);
        }

        $validated = $request->validate([
            'name'      => 'sometimes|string|max:255',
            'email'     => ['sometimes', 'email', Rule::unique('users')->ignore($user->id)],
            'password'  => 'sometimes|string|min:8',
            'is_active' => 'sometimes|boolean',
        ]);

        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);

        // Si désactivé, révoquer ses tokens
        if (isset($validated['is_active']) && !$validated['is_active']) {
            $user->tokens()->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Utilisateur mis à jour.',
            'data'    => ['user' => $user->fresh()],
        ]);
    }

    // =========================================================
    // SUPPRIMER UN UTILISATEUR (+ ses quiz en cascade)
    // =========================================================
    public function deleteUser(User $user): JsonResponse
    {
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de supprimer un SuperAdmin.',
            ], 403);
        }

        // Révoquer les tokens
        $user->tokens()->delete();

        // Supprimer (cascade sur les quiz grâce à onDelete('cascade'))
        $userName = $user->name;
        $quizCount = $user->quizzes()->count();
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => "Utilisateur '{$userName}' et ses {$quizCount} quiz supprimés.",
        ]);
    }

    // =========================================================
    // ACTIVER / DÉSACTIVER UN UTILISATEUR
    // =========================================================
    public function toggleUserStatus(User $user): JsonResponse
    {
        if ($user->role === 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Action non autorisée sur un SuperAdmin.',
            ], 403);
        }

        $user->update(['is_active' => !$user->is_active]);

        // Si désactivé, révoquer ses tokens
        if (!$user->is_active) {
            $user->tokens()->delete();
        }

        $status = $user->is_active ? 'activé' : 'désactivé';

        return response()->json([
            'success' => true,
            'message' => "Compte de {$user->name} {$status}.",
            'data'    => ['is_active' => $user->is_active],
        ]);
    }

    // =========================================================
    // LISTE TOUS LES QUIZ (tous les utilisateurs)
    // =========================================================
    public function listAllQuizzes(Request $request): JsonResponse
    {
        $query = Quiz::with([
            'user:id,name,email',
            'category:id,name',
            'subcategory:id,name',
        ])->withCount('questions');

        // Filtres
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('quiz_id', 'like', "%{$request->search}%");
            });
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->user_id) {
            $query->where('user_id', $request->user_id);
        }

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->source) {
            $query->where('source', $request->source);
        }

        $quizzes = $query->latest()->paginate($request->per_page ?? 15);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }

    // =========================================================
    // MODIFIER UN QUIZ (n'importe quel utilisateur)
    // =========================================================
    public function updateQuiz(Request $request, Quiz $quiz): JsonResponse
    {
        $validated = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'description'    => 'sometimes|nullable|string',
            'status'         => 'sometimes|in:draft,published,archived',
            'is_public'      => 'sometimes|boolean',
            'difficulty'     => 'sometimes|in:easy,medium,hard,mixed',
            'category_id'    => 'sometimes|nullable|exists:categories,id',
            'subcategory_id' => 'sometimes|nullable|exists:categories,id',
        ]);

        $quiz->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Quiz mis à jour par SuperAdmin.',
            'data'    => ['quiz' => $quiz->fresh(['user', 'category', 'subcategory'])],
        ]);
    }

    // =========================================================
    // SUPPRIMER UN QUIZ (n'importe quel utilisateur)
    // =========================================================
    public function deleteQuiz(Quiz $quiz): JsonResponse
    {
        $quizTitle = $quiz->title;
        $quizId    = $quiz->quiz_id;

        // Supprimer médias si existants
        $this->deleteQuizMedia($quiz);

        $quiz->delete();

        return response()->json([
            'success' => true,
            'message' => "Quiz '{$quizTitle}' ({$quizId}) supprimé.",
        ]);
    }

    // =========================================================
    // HELPER : Supprimer médias d'un quiz
    // =========================================================
    private function deleteQuizMedia(Quiz $quiz): void
    {
        foreach ($quiz->questions as $question) {
            if ($question->media_url) {
                $path = str_replace('/storage/', '', $question->media_url);
                \Storage::disk('public')->delete($path);
            }
        }
    }
}
3.7 - UserDashboardController
PHP

<?php
// app/Http/Controllers/Api/UserDashboardController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserDashboardController extends Controller
{
    // =========================================================
    // DASHBOARD UTILISATEUR CONNECTÉ
    // =========================================================
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $stats = $user->dashboard_stats;

        $recentQuizzes = Quiz::where('user_id', $user->id)
                             ->with(['category:id,name,icon,color',
                                     'subcategory:id,name'])
                             ->withCount('questions')
                             ->latest()
                             ->take(5)
                             ->get();

        return response()->json([
            'success' => true,
            'data'    => [
                'user'           => [
                    'id'    => $user->id,
                    'name'  => $user->name,
                    'email' => $user->email,
                    'role'  => $user->role,
                ],
                'stats'          => $stats,
                'recent_quizzes' => $recentQuizzes,
            ],
        ]);
    }

    // =========================================================
    // LISTE DES QUIZ DE L'UTILISATEUR CONNECTÉ
    // =========================================================
    public function myQuizzes(Request $request): JsonResponse
    {
        $user  = $request->user();
        $query = Quiz::where('user_id', $user->id)
                     ->with(['category:id,name,icon,color',
                             'subcategory:id,name'])
                     ->withCount('questions');

        // Recherche par titre ou quiz_id
        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('quiz_id', $request->search);
            });
        }

        // Filtre par statut
        if ($request->status) {
            $query->where('status', $request->status);
        }

        // Filtre par catégorie
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Tri
        $sortBy  = $request->sort_by ?? 'created_at';
        $sortDir = $request->sort_dir ?? 'desc';
        $query->orderBy($sortBy, $sortDir);

        $quizzes = $query->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data'    => $quizzes,
        ]);
    }
}
3.8 - Form Requests
PHP

<?php
// app/Http/Requests/Auth/RegisterRequest.php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'name'     => 'required|string|min:2|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required'      => 'Le nom est obligatoire.',
            'name.min'           => 'Le nom doit contenir au moins 2 caractères.',
            'email.required'     => 'L\'email est obligatoire.',
            'email.email'        => 'L\'email n\'est pas valide.',
            'email.unique'       => 'Cet email est déjà utilisé.',
            'password.required'  => 'Le mot de passe est obligatoire.',
            'password.min'       => 'Le mot de passe doit contenir au moins 8 caractères.',
            'password.confirmed' => 'Les mots de passe ne correspondent pas.',
        ];
    }
}
PHP

<?php
// app/Http/Requests/Auth/LoginRequest.php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'email'    => 'required|email',
            'password' => 'required|string',
        ];
    }

    public function messages(): array
    {
        return [
            'email.required'    => 'L\'email est obligatoire.',
            'email.email'       => 'Format email invalide.',
            'password.required' => 'Le mot de passe est obligatoire.',
        ];
    }
}
3.9 - Routes API Complètes
PHP

<?php
// routes/api.php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SuperAdminController;
use App\Http\Controllers\Api\UserDashboardController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\QuizController;
use App\Http\Controllers\Api\QuestionController;
use App\Http\Controllers\Api\AnswerController;
use App\Http\Controllers\Api\DeepSeekController;
use App\Http\Controllers\Api\MediaController;

Route::prefix('v1')->group(function () {

    // ===========================================================
    // ROUTES PUBLIQUES (sans authentification)
    // ===========================================================
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);

    // Récupérer un quiz par quiz_id (endpoint critique pour Neurona Arena)
    Route::get('/game/{quiz_id}', [QuizController::class, 'getByQuizId']);

    // Catégories publiques (pour Neurona Arena - sélection thème)
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{category}/subcategories',
                [CategoryController::class, 'subcategories']);

    // ===========================================================
    // ROUTES AUTHENTIFIÉES (tous les users connectés)
    // ===========================================================
    Route::middleware(['auth:sanctum', 'active.user'])->group(function () {

        // Auth
        Route::post('/logout',         [AuthController::class, 'logout']);
        Route::get('/user',            [AuthController::class, 'user']);
        Route::put('/user/profile',    [AuthController::class, 'updateProfile']);

        // Dashboard utilisateur
        Route::get('/dashboard',       [UserDashboardController::class, 'index']);
        Route::get('/dashboard/quizzes',[UserDashboardController::class, 'myQuizzes']);

        // Quiz (CRUD - seulement ses propres quiz)
        Route::apiResource('/quizzes', QuizController::class);

        // Export JSON pour Neurona Arena
        Route::get('/quizzes/{quiz}/export', [QuizController::class, 'exportJson']);

        // Questions
        Route::apiResource('/quizzes/{quiz}/questions', QuestionController::class);

        // Réponses
        Route::post('/questions/{question}/answers',
                    [AnswerController::class, 'storeAll']);
        Route::put('/answers/{answer}',
                   [AnswerController::class, 'update']);
        Route::delete('/answers/{answer}',
                      [AnswerController::class, 'destroy']);

        // Génération DeepSeek
        Route::post('/generate-quiz',  [DeepSeekController::class, 'generateQuiz']);

        // Upload médias
        Route::post('/upload/image',   [MediaController::class, 'uploadImage']);
        Route::post('/upload/audio',   [MediaController::class, 'uploadAudio']);
        Route::delete('/upload',       [MediaController::class, 'deleteMedia']);

        // Catégories (modification réservée superadmin)
        Route::get('/categories/{category}', [CategoryController::class, 'show']);

        // ===========================================================
        // ROUTES SUPERADMIN UNIQUEMENT
        // ===========================================================
        Route::middleware('superadmin')->prefix('admin')->group(function () {

            // Dashboard SuperAdmin
            Route::get('/dashboard', [SuperAdminController::class, 'dashboard']);

            // Gestion utilisateurs
            Route::get('/users',                  [SuperAdminController::class, 'listUsers']);
            Route::get('/users/{user}',           [SuperAdminController::class, 'showUser']);
            Route::put('/users/{user}',           [SuperAdminController::class, 'updateUser']);
            Route::delete('/users/{user}',        [SuperAdminController::class, 'deleteUser']);
            Route::patch('/users/{user}/toggle',  [SuperAdminController::class, 'toggleUserStatus']);

            // Gestion de tous les quiz
            Route::get('/quizzes',                [SuperAdminController::class, 'listAllQuizzes']);
            Route::put('/quizzes/{quiz}',         [SuperAdminController::class, 'updateQuiz']);
            Route::delete('/quizzes/{quiz}',      [SuperAdminController::class, 'deleteQuiz']);

            // CRUD Catégories (admin uniquement)
            Route::post('/categories',            [CategoryController::class, 'store']);
            Route::put('/categories/{category}',  [CategoryController::class, 'update']);
            Route::delete('/categories/{category}',[CategoryController::class, 'destroy']);
        });
    });
});
3.10 - Commandes de démarrage
Bash

# Lancer les migrations et seeders
php artisan migrate:fresh --seed

# Vérifier les routes
php artisan route:list --path=api/v1

# Résumé des routes créées :
# POST   api/v1/register
# POST   api/v1/login
# GET    api/v1/game/{quiz_id}          ← Neurona Arena
# GET    api/v1/categories
# POST   api/v1/logout
# GET    api/v1/user
# GET    api/v1/dashboard
# GET    api/v1/dashboard/quizzes
# CRUD   api/v1/quizzes
# CRUD   api/v1/quizzes/{quiz}/questions
# POST   api/v1/generate-quiz
# POST   api/v1/upload/image
# POST   api/v1/upload/audio
# GET    api/v1/admin/dashboard
# CRUD   api/v1/admin/users
# CRUD   api/v1/admin/quizzes
# CRUD   api/v1/admin/categories
✅ RÉCAPITULATIF ÉTAPE 3
Élément	Status
Rôles superadmin / user	✅
Champ is_active + last_login_at	✅
Middleware IsSuperAdmin	✅
Middleware IsActiveUser	✅
AuthController (register/login/logout)	✅
SuperAdminController (users + quiz)	✅
UserDashboardController (ses quiz)	✅
SuperAdmin ne peut pas se supprimer lui-même	✅
Seeder SuperAdmin + Catégories	✅
Routes API complètes et organisées	✅
Form Requests avec messages FR	✅
Voulez-vous continuer avec l'Étape 4/10 : CategoryController + QuizController + CRUD complet ?





EtAPE 3 . Il faut aussi un super admin qui a droit sur tous les utilisateurs et leur quiz . Il peut modifier supprimer aussi un utilisateur , modifier ou supprimer leur quiz.


Max


Gestion des Sous-Catégories + Quiz ID + Dashboard Utilisateur
🗂️ GESTION DES SOUS-CATÉGORIES
J'utilise le pattern Adjacency List (self-referencing) avec parent_id. Voici la logique complète :

text

categories
│
├── id: 1  | name: "Culture Générale" | parent_id: NULL  (Catégorie racine)
├── id: 2  | name: "Sport"            | parent_id: NULL  (Catégorie racine)
│   ├── id: 10 | name: "Football"    | parent_id: 2     (Sous-catégorie)
│   ├── id: 11 | name: "Basketball"  | parent_id: 2     (Sous-catégorie)
│   └── id: 12 | name: "Tennis"      | parent_id: 2     (Sous-catégorie)
├── id: 3  | name: "Sciences"         | parent_id: NULL
│   ├── id: 13 | name: "Physique"    | parent_id: 3
│   ├── id: 14 | name: "Biologie"    | parent_id: 3
│   └── id: 15 | name: "Chimie"      | parent_id: 3
├── id: 4  | name: "Histoire"         | parent_id: NULL
│   ├── id: 16 | name: "Antiquité"   | parent_id: 4
│   └── id: 17 | name: "Moderne"     | parent_id: 4
├── id: 5  | name: "Géographie"       | parent_id: NULL
├── id: 6  | name: "Cinéma"           | parent_id: NULL
├── id: 7  | name: "Musique"          | parent_id: NULL
├── id: 8  | name: "Technologie"      | parent_id: NULL
└── id: 9  | name: "Littérature"      | parent_id: NULL
Règles métier :
text

✅ Maximum 2 niveaux (Catégorie → Sous-catégorie)
✅ Un quiz peut être lié à une catégorie racine SANS sous-catégorie
✅ Un quiz lié à une sous-catégorie hérite automatiquement de la catégorie parente
❌ Pas de sous-sous-catégorie (3 niveaux interdits)
🔑 QUIZ ID - Format Définitif
text

Format  : [4 lettres majuscules][4 chiffres][4 lettres/chiffres mixtes]
Exemple : NASP4521KX9B
          │             │
          NA = Neurona   SP = initiales catégorie Sport
          Arena          4521 = partie aléatoire
                         KX9B = suffixe unique

Longueur : 12 caractères exactement
Caractères : A-Z + 0-9 (pas de caractères ambigus : 0/O, 1/I/L)
Unicité : vérifiée en DB avant attribution
🏗️ ÉTAPE 1 COMPLÈTE ET DÉFINITIVE - Laravel 11
1.1 - Création projet
Bash

composer create-project laravel/laravel:^11.0 neurona-arena-backend
cd neurona-arena-backend
composer require laravel/sanctum
composer require guzzlehttp/guzzle
composer require intervention/image:^3.0
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
1.2 - Migration users
PHP

<?php
// database/migrations/0001_01_01_000000_create_users_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('avatar')->nullable();
            $table->enum('role', ['admin', 'user'])->default('user');
            $table->rememberToken();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
1.3 - Migration categories
PHP

<?php
// database/migrations/2024_01_01_000001_create_categories_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon')->nullable()->comment('Nom icône Material ou emoji');
            $table->string('color', 7)->default('#6C63FF')->comment('Couleur hex');
            
            // Clé pour les sous-catégories
            // NULL = catégorie racine
            // integer = sous-catégorie (pointe vers la catégorie parente)
            $table->unsignedBigInteger('parent_id')
                  ->nullable()
                  ->comment('NULL=categorie racine, sinon=sous-categorie');

            $table->foreign('parent_id')
                  ->references('id')
                  ->on('categories')
                  ->onDelete('cascade');

            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();

            // Index pour requêtes fréquentes
            $table->index('parent_id');
            $table->index(['parent_id', 'is_active']);
            $table->index('slug');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
1.4 - Migration quizzes
PHP

<?php
// database/migrations/2024_01_01_000002_create_quizzes_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quizzes', function (Blueprint $table) {
            $table->id();

            // =====================================================
            // QUIZ_ID : identifiant public 12 caractères
            // Format : NASP4521KX9B
            // C'est CE code que l'utilisateur tape dans Neurona Arena
            // =====================================================
            $table->string('quiz_id', 12)
                  ->unique()
                  ->comment('Code public 12 chars ex: NASP4521KX9B');

            $table->string('title');
            $table->text('description')->nullable();

            // Propriétaire du quiz
            $table->foreignId('user_id')
                  ->constrained()
                  ->onDelete('cascade');

            // =====================================================
            // Catégorie et sous-catégorie
            // category_id    → toujours une catégorie RACINE (parent_id = NULL)
            // subcategory_id → une catégorie ENFANT (parent_id = category_id)
            // Les deux sont optionnels (Culture Générale = pas de catégorie)
            // =====================================================
            $table->foreignId('category_id')
                  ->nullable()
                  ->constrained('categories')
                  ->onDelete('set null')
                  ->comment('Catégorie racine');

            $table->foreignId('subcategory_id')
                  ->nullable()
                  ->constrained('categories')
                  ->onDelete('set null')
                  ->comment('Sous-catégorie (enfant de category_id)');

            $table->string('language', 5)->default('fr');

            $table->enum('source', ['manual', 'deepseek'])
                  ->default('manual')
                  ->comment('Créé manuellement ou généré par DeepSeek');

            $table->enum('status', ['draft', 'published', 'archived'])
                  ->default('draft');

            $table->enum('difficulty', ['easy', 'medium', 'hard', 'mixed'])
                  ->default('mixed');

            // Mode jeu pour lequel ce quiz est optimisé
            $table->enum('game_mode', ['1_player', '2_players', '3_players', 'all'])
                  ->default('all');

            $table->boolean('is_public')
                  ->default(false)
                  ->comment('Visible dans la bibliothèque publique');

            $table->integer('play_count')->default(0);

            // Prompt DeepSeek utilisé (pour référence et re-génération)
            $table->text('deepseek_prompt')->nullable();

            $table->timestamps();

            // Index
            $table->index('quiz_id');
            $table->index(['user_id', 'status']);
            $table->index(['category_id', 'subcategory_id']);
            $table->index(['is_public', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quizzes');
    }
};
1.5 - Migration questions
PHP

<?php
// database/migrations/2024_01_01_000003_create_questions_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
            $table->id();

            $table->foreignId('quiz_id')
                  ->constrained()
                  ->onDelete('cascade');

            // Round 1=Sélection, 2=Face à Face, 3=Défi, 4=Finale
            $table->unsignedTinyInteger('round_number')
                  ->comment('1, 2, 3 ou 4');

            $table->unsignedSmallInteger('question_order')
                  ->default(0)
                  ->comment('Ordre dans le round');

            $table->text('question_text');

            $table->enum('media_type', ['none', 'image', 'audio'])
                  ->default('none');

            $table->string('media_url')
                  ->nullable()
                  ->comment('URL image ou audio');

            $table->enum('difficulty', ['easy', 'medium', 'hard'])
                  ->default('medium');

            $table->unsignedSmallInteger('timer_seconds')
                  ->default(15)
                  ->comment('Timer spécifique à cette question');

            $table->text('explanation')
                  ->nullable()
                  ->comment('Explication de la bonne réponse');

            $table->timestamps();

            $table->index(['quiz_id', 'round_number', 'question_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
1.6 - Migration answers
PHP

<?php
// database/migrations/2024_01_01_000004_create_answers_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('answers', function (Blueprint $table) {
            $table->id();

            $table->foreignId('question_id')
                  ->constrained()
                  ->onDelete('cascade');

            // Lettre de la réponse : A, B, C ou D
            $table->char('letter', 1)
                  ->comment('A, B, C ou D');

            $table->text('answer_text');

            $table->boolean('is_correct')->default(false);

            $table->timestamps();

            // Unicité : une seule lettre par question
            $table->unique(['question_id', 'letter']);
            $table->index('question_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('answers');
    }
};
🔧 ÉTAPE 2/10 - Modèles Eloquent Complets
2.1 - Modèle Category
PHP

<?php
// app/Models/Category.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Category extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'icon',
        'color',
        'parent_id',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    // =========================================================
    // BOOT : auto-génération du slug
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Category $category) {
            if (empty($category->slug)) {
                $category->slug = Str::slug($category->name);
            }
        });
    }

    // =========================================================
    // RELATIONS
    // =========================================================

    /**
     * Catégorie parente (NULL si catégorie racine)
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    /**
     * Sous-catégories de cette catégorie
     */
    public function children(): HasMany
    {
        return $this->hasMany(Category::class, 'parent_id')
                    ->orderBy('sort_order')
                    ->orderBy('name');
    }

    /**
     * Quiz ayant cette catégorie comme catégorie principale
     */
    public function quizzes(): HasMany
    {
        return $this->hasMany(Quiz::class, 'category_id');
    }

    /**
     * Quiz ayant cette catégorie comme sous-catégorie
     */
    public function quizzesAsSubcategory(): HasMany
    {
        return $this->hasMany(Quiz::class, 'subcategory_id');
    }

    // =========================================================
    // SCOPES
    // =========================================================

    /**
     * Uniquement les catégories racines (sans parent)
     */
    public function scopeRoots($query)
    {
        return $query->whereNull('parent_id');
    }

    /**
     * Uniquement les sous-catégories
     */
    public function scopeChildren($query)
    {
        return $query->whereNotNull('parent_id');
    }

    /**
     * Uniquement les catégories actives
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Catégories avec leurs sous-catégories
     */
    public function scopeWithChildren($query)
    {
        return $query->with(['children' => function ($q) {
            $q->active()->orderBy('sort_order');
        }]);
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    /**
     * Vérifie si c'est une catégorie racine
     */
    public function getIsRootAttribute(): bool
    {
        return is_null($this->parent_id);
    }

    /**
     * Vérifie si c'est une sous-catégorie
     */
    public function getIsSubcategoryAttribute(): bool
    {
        return !is_null($this->parent_id);
    }

    /**
     * Nom complet : "Sport > Football"
     */
    public function getFullNameAttribute(): string
    {
        if ($this->parent) {
            return $this->parent->name . ' > ' . $this->name;
        }
        return $this->name;
    }
}
2.2 - Modèle Quiz
PHP

<?php
// app/Models/Quiz.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Quiz extends Model
{
    protected $fillable = [
        'quiz_id',
        'title',
        'description',
        'user_id',
        'category_id',
        'subcategory_id',
        'language',
        'source',
        'status',
        'difficulty',
        'game_mode',
        'is_public',
        'play_count',
        'deepseek_prompt',
    ];

    protected $casts = [
        'is_public'  => 'boolean',
        'play_count' => 'integer',
    ];

    // =========================================================
    // BOOT : génération automatique du quiz_id
    // =========================================================
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Quiz $quiz) {
            if (empty($quiz->quiz_id)) {
                $quiz->quiz_id = self::generateQuizId($quiz);
            }
        });
    }

    /**
     * Génère un Quiz ID unique de 12 caractères
     * Format : NA + [2 lettres catégorie] + [4 chiffres] + [4 alphanum]
     * Exemple : NASP4521KX9B
     *
     * Caractères autorisés : A-Z 2-9 (exclusion 0/O, 1/I/L pour éviter confusion)
     */
    public static function generateQuizId(?Quiz $quiz = null): string
    {
        // Caractères sans ambiguïté
        $safeChars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
        $safeAlpha = 'ABCDEFGHJKMNPQRSTUVWXYZ';
        $safeNums  = '0123456789';

        do {
            // Préfixe fixe Neurona Arena
            $prefix = 'NA';

            // 2 lettres de la catégorie (ou aléatoires si pas de catégorie)
            if ($quiz && $quiz->category_id) {
                $category = Category::find($quiz->category_id);
                $catPrefix = $category
                    ? strtoupper(substr(preg_replace('/[^A-Z]/i', '', $category->name), 0, 2))
                    : substr(str_shuffle($safeAlpha), 0, 2);
                $catPrefix = str_pad($catPrefix, 2, 'X');
            } else {
                $catPrefix = substr(str_shuffle($safeAlpha), 0, 2);
            }

            // 4 chiffres aléatoires
            $numbers = '';
            for ($i = 0; $i < 4; $i++) {
                $numbers .= $safeNums[random_int(0, 9)];
            }

            // 4 caractères alphanumériques
            $suffix = '';
            for ($i = 0; $i < 4; $i++) {
                $suffix .= $safeChars[random_int(0, strlen($safeChars) - 1)];
            }

            $quizId = $prefix . $catPrefix . $numbers . $suffix;

        } while (self::where('quiz_id', $quizId)->exists()); // Garantie unicité

        return $quizId;
    }

    // =========================================================
    // RELATIONS
    // =========================================================

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function subcategory(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'subcategory_id');
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class)
                    ->orderBy('round_number')
                    ->orderBy('question_order');
    }

    /**
     * Questions d'un round spécifique
     */
    public function questionsForRound(int $round): HasMany
    {
        return $this->hasMany(Question::class)
                    ->where('round_number', $round)
                    ->orderBy('question_order');
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function scopePublic($query)
    {
        return $query->where('is_public', true);
    }

    public function scopeForUser($query, int $userId)
    {
        return $query->where('user_id', $userId);
    }

    public function scopeByCategory($query, int $categoryId)
    {
        return $query->where('category_id', $categoryId);
    }

    public function scopeBySubcategory($query, int $subcategoryId)
    {
        return $query->where('subcategory_id', $subcategoryId);
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    /**
     * Nom complet de la catégorie : "Sport > Football"
     */
    public function getCategoryFullNameAttribute(): string
    {
        if ($this->subcategory) {
            return ($this->category?->name ?? '') . ' > ' . $this->subcategory->name;
        }
        return $this->category?->name ?? 'Culture Générale';
    }

    /**
     * Nombre de questions par round
     */
    public function getQuestionsCountByRoundAttribute(): array
    {
        return $this->questions()
                    ->selectRaw('round_number, COUNT(*) as count')
                    ->groupBy('round_number')
                    ->pluck('count', 'round_number')
                    ->toArray();
    }

    /**
     * Le quiz est-il complet (4 rounds avec assez de questions) ?
     */
    public function getIsCompleteAttribute(): bool
    {
        $counts = $this->questions_count_by_round;
        return isset($counts[1]) && $counts[1] >= 5
            && isset($counts[2]) && $counts[2] >= 5
            && isset($counts[3]) && $counts[3] >= 4
            && isset($counts[4]) && $counts[4] >= 5;
    }

    // =========================================================
    // MÉTHODES MÉTIER
    // =========================================================

    /**
     * Incrémenter le compteur de parties jouées
     */
    public function incrementPlayCount(): void
    {
        $this->increment('play_count');
    }

    /**
     * Publier le quiz
     */
    public function publish(): bool
    {
        if (!$this->is_complete) {
            return false;
        }
        $this->update(['status' => 'published']);
        return true;
    }
}
2.3 - Modèle Question
PHP

<?php
// app/Models/Question.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Question extends Model
{
    protected $fillable = [
        'quiz_id',
        'round_number',
        'question_order',
        'question_text',
        'media_type',
        'media_url',
        'difficulty',
        'timer_seconds',
        'explanation',
    ];

    protected $casts = [
        'round_number'    => 'integer',
        'question_order'  => 'integer',
        'timer_seconds'   => 'integer',
    ];

    // Noms des rounds pour affichage
    const ROUND_NAMES = [
        1 => 'La Sélection',
        2 => 'Le Face à Face Rapide',
        3 => 'Le Défi',
        4 => 'La Finale Ultime',
    ];

    // Timer par défaut selon le round
    const DEFAULT_TIMERS = [
        1 => 15,
        2 => 8,
        3 => 12,
        4 => 15,
    ];

    // =========================================================
    // RELATIONS
    // =========================================================

    public function quiz(): BelongsTo
    {
        return $this->belongsTo(Quiz::class);
    }

    public function answers(): HasMany
    {
        return $this->hasMany(Answer::class)
                    ->orderBy('letter');
    }

    public function correctAnswer(): HasMany
    {
        return $this->hasMany(Answer::class)
                    ->where('is_correct', true);
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopeForRound($query, int $round)
    {
        return $query->where('round_number', $round);
    }

    public function scopeWithAnswers($query)
    {
        return $query->with('answers');
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    public function getRoundNameAttribute(): string
    {
        return self::ROUND_NAMES[$this->round_number] ?? 'Round ' . $this->round_number;
    }

    public function getHasMediaAttribute(): bool
    {
        return $this->media_type !== 'none' && !empty($this->media_url);
    }
}
2.4 - Modèle Answer
PHP

<?php
// app/Models/Answer.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Answer extends Model
{
    protected $fillable = [
        'question_id',
        'letter',
        'answer_text',
        'is_correct',
    ];

    protected $casts = [
        'is_correct' => 'boolean',
    ];

    // =========================================================
    // RELATIONS
    // =========================================================

    public function question(): BelongsTo
    {
        return $this->belongsTo(Question::class);
    }

    // =========================================================
    // SCOPES
    // =========================================================

    public function scopeCorrect($query)
    {
        return $query->where('is_correct', true);
    }
}
2.5 - Modèle User (mis à jour)
PHP

<?php
// app/Models/User.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed',
    ];

    // =========================================================
    // RELATIONS
    // =========================================================

    /**
     * Tous les quiz de cet utilisateur
     */
    public function quizzes(): HasMany
    {
        return $this->hasMany(Quiz::class)->latest();
    }

    /**
     * Quiz publiés de cet utilisateur
     */
    public function publishedQuizzes(): HasMany
    {
        return $this->hasMany(Quiz::class)
                    ->where('status', 'published');
    }

    // =========================================================
    // ACCESSORS
    // =========================================================

    public function getIsAdminAttribute(): bool
    {
        return $this->role === 'admin';
    }

    /**
     * Statistiques dashboard
     */
    public function getDashboardStatsAttribute(): array
    {
        return [
            'total_quizzes'     => $this->quizzes()->count(),
            'published_quizzes' => $this->quizzes()->published()->count(),
            'draft_quizzes'     => $this->quizzes()->where('status', 'draft')->count(),
            'total_plays'       => $this->quizzes()->sum('play_count'),
            'public_quizzes'    => $this->quizzes()->where('is_public', true)->count(),
        ];
    }
}
🔗 RÉCAPITULATIF DES RELATIONS
text

User ──────────────────── HasMany ──► Quiz
                                       │
                          ┌────────────┤
                          │            │
Category ◄── BelongsTo ──┤            ├──► HasMany ──► Question
(racine)                  │            │                    │
                          │            │                    └──► HasMany ──► Answer (A/B/C/D)
Category ◄── BelongsTo ──┘            │
(enfant/sous-cat)                      │
                                       │
                          Category ────┘
                          parent ──► children (self-referencing)
✅ RÉCAPITULATIF ÉTAPES 1 & 2
Élément	Status
Laravel 11 + packages	✅
Migrations (5 tables)	✅
Gestion sous-catégories (parent_id, max 2 niveaux)	✅
Quiz ID 12 chars unique (NASP4521KX9B)	✅
Modèle Category + scopes roots/children	✅
Modèle Quiz + auto-génération quiz_id	✅
Modèle Question + round_number	✅
Modèle Answer (A/B/C/D)	✅
Modèle User + dashboard stats	✅
Voulez-vous continuer avec l'Étape 3/10 : Authentification API (Sanctum) + Controllers Auth + Dashboard utilisateur ?





Comment tu comptes gérer les sous catégories ? . il faut aussi noter que chaque utilisateur qui s'inscrit et qui se connecte pour créér un quiz ou une partie de jeu a automatiquement son propre dashboard pour pouvoir manager ses propres quiz . Il peut alors modifier, supprimer des quiz. L'identifiant d'un quiz ( quiz_id) lui permet de le taper plutard sur l'app NEURONA ARENA pour que l'app recupère le JSON correspondant pour démarrer la partie . Le quiz_id est un mélange de chiffres et de lettres et composer de 12 caractères.


Max


Clarification Architecture + Choix Laravel
✅ Réponse : Laravel 11
text

Laravel 11 (LTS stable - 2024)
PHP >= 8.2
🏗️ ARCHITECTURE RÉVISÉE ET SIMPLIFIÉE
Excellent point ! L'architecture est maintenant beaucoup plus claire :

text

┌─────────────────────────────────────────────────────────────┐
│                    PHASE 1 : PRÉPARATION                     │
│                                                             │
│  [Backend Laravel 11] ──── JSON ────► [Neurona Arena App]   │
│                                                             │
│  • Génération quiz via DeepSeek API                         │
│  • Création manuelle de quiz                                │
│  • Export JSON propre                                       │
│  • Récupération par Game Code                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Neurona Arena reçoit le JSON
                            │ et se DÉCONNECTE du backend
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    PHASE 2 : JEU LOCAL                       │
│                                                             │
│  [Neurona Arena App] ◄──WebSocket──► [ESP32 SoftAP]         │
│                                                             │
│  • Plus besoin d'internet                                   │
│  • ESP32 génère son propre WiFi (SoftAP)                    │
│  • Gestion buzzer (3 gros boutons LED)                      │
│  • Gestion réponses (3×4 petits boutons)                    │
│  • Top 5 stocké dans ESP32 (Preferences.h)                  │
│  • Communication temps réel WebSocket                       │
└─────────────────────────────────────────────────────────────┘
🎯 CE QUE FAIT VRAIMENT LE BACKEND LARAVEL
text

Backend Laravel 11
│
├── ENTRÉE
│   ├── Utilisateur crée un quiz manuellement (CRUD)
│   ├── OU utilisateur demande génération via DeepSeek
│   └── OU utilisateur entre un Game Code existant
│
├── TRAITEMENT
│   ├── Stockage des questions/réponses en DB
│   ├── Gestion médias (images/audio)
│   └── Génération/formatage du JSON final
│
└── SORTIE (UN SEUL ENDPOINT CRITIQUE)
    └── GET /api/v1/game/{game_code}
        └── Retourne le JSON complet prêt pour Neurona Arena
📦 JSON FINAL - Structure Complète et Définitive
JSON

{
  "game": {
    "id": "NABC1234",
    "title": "Quiz Football",
    "category": "Sport",
    "subcategory": "Football",
    "language": "fr",
    "difficulty": "mixed",
    "created_at": "2025-01-15T10:30:00Z",
    "rounds": {
      "round1": {
        "round_number": 1,
        "name": "La Sélection",
        "type": "buzzer_rebond",
        "timer_seconds": 15,
        "scoring": {
          "correct_buzz": 2,
          "wrong_buzz": -1,
          "correct_rebond": 1
        },
        "elimination": {
          "enabled": true,
          "eliminate_last": true
        },
        "questions": [
          {
            "id": 1,
            "text": "Quel pays a remporté la Coupe du Monde 2022 ?",
            "media_type": "none",
            "media_url": null,
            "difficulty": "easy",
            "timer_seconds": 15,
            "answers": [
              {"letter": "A", "text": "Brésil",    "is_correct": false},
              {"letter": "B", "text": "Argentine", "is_correct": true},
              {"letter": "C", "text": "France",    "is_correct": false},
              {"letter": "D", "text": "Croatie",   "is_correct": false}
            ]
          },
          {
            "id": 2,
            "text": "Combien de buts a marqué Mbappé en finale 2022 ?",
            "media_type": "image",
            "media_url": "https://backend.com/storage/images/mbappe.jpg",
            "difficulty": "medium",
            "timer_seconds": 15,
            "answers": [
              {"letter": "A", "text": "1", "is_correct": false},
              {"letter": "B", "text": "2", "is_correct": false},
              {"letter": "C", "text": "3", "is_correct": true},
              {"letter": "D", "text": "4", "is_correct": false}
            ]
          }
        ]
      },
      "round2": {
        "round_number": 2,
        "name": "Le Face à Face Rapide",
        "type": "all_answer",
        "timer_seconds": 8,
        "scoring": {
          "fastest_correct": 3,
          "second_correct": 1,
          "wrong": -1
        },
        "elimination": {
          "enabled": true,
          "eliminate_last": true
        },
        "questions": [
          {
            "id": 10,
            "text": "Qui est le meilleur buteur de l'histoire de la Champions League ?",
            "media_type": "audio",
            "media_url": "https://backend.com/storage/audio/question10.mp3",
            "difficulty": "easy",
            "timer_seconds": 8,
            "answers": [
              {"letter": "A", "text": "Messi",       "is_correct": false},
              {"letter": "B", "text": "Ronaldo",     "is_correct": true},
              {"letter": "C", "text": "Benzema",     "is_correct": false},
              {"letter": "D", "text": "Raul",        "is_correct": false}
            ]
          }
        ]
      },
      "round3": {
        "round_number": 3,
        "name": "Le Défi",
        "type": "buzzer_bet",
        "timer_seconds": 12,
        "scoring": {
          "bet_options": [1, 2, 3],
          "correct_multiplier": 2,
          "wrong_loses_bet": true
        },
        "elimination": {
          "enabled": false
        },
        "questions": []
      },
      "round4": {
        "round_number": 4,
        "name": "La Finale Ultime",
        "type": "buzzer_escalation",
        "timer_seconds": 15,
        "scoring": {
          "points_sequence": [2, 4, 6, 8, 10],
          "target_score": 16,
          "wrong_penalty_ratio": 0.5
        },
        "tiebreak": {
          "enabled": true,
          "type": "sudden_death",
          "points": 2
        },
        "elimination": {
          "enabled": false
        },
        "questions": []
      }
    },
    "mode_config": {
      "1_player": {
        "round1_min_score": 10,
        "round2_min_score": 20,
        "round3_min_score": 30,
        "round4_target": 20,
        "top5_enabled": true
      },
      "2_players": {
        "round1_elimination": false,
        "round2_elimination": false,
        "direct_to_final": false
      },
      "3_players": {
        "round1_elimination": true,
        "round2_elimination": true,
        "finalist_count": 2
      }
    }
  }
}
🔄 MIGRATIONS RÉVISÉES - Plus simples
Ce qu'on GARDE :
text

✅ users          → créateurs de quiz
✅ categories     → avec parent_id pour sous-catégories
✅ quizzes        → métadonnées du quiz
✅ questions      → avec round_number et media
✅ answers        → A/B/C/D avec is_correct
Ce qu'on SUPPRIME :
text

❌ game_sessions  → géré dans l'app Flutter localement
❌ top_scores     → stocké dans ESP32 (Preferences.h)
📊 Nombre de questions par round et par mode
text

Mode 3 joueurs (≈20 min total)
├── Round 1 : 9  questions (La Sélection)
├── Round 2 : 8  questions (Face à Face Rapide)
├── Round 3 : 6  questions (Le Défi)
└── Round 4 : 5  questions (La Finale Ultime)
    Total   : 28 questions

Mode 2 joueurs (≈15 min total)
├── Round 1 : 7  questions
├── Round 2 : 6  questions
├── Round 3 : 5  questions
└── Round 4 : 5  questions
    Total   : 23 questions

Mode 1 joueur (≈8 min total)
├── Round 1 : 6  questions
├── Round 2 : 5  questions
├── Round 3 : 4  questions
└── Round 4 : 5  questions
    Total   : 20 questions
🚀 BACKEND LARAVEL 11 - ÉTAPE 1 RÉVISÉE
Création du projet
Bash

# Laravel 11 avec PHP 8.2+
composer create-project laravel/laravel:^11.0 neurona-arena-backend
cd neurona-arena-backend

# Packages nécessaires (uniquement l'utile)
composer require laravel/sanctum          # Auth API
composer require guzzlehttp/guzzle        # Appels DeepSeek API
composer require intervention/image:^3.0  # Resize images
composer require league/flysystem-aws-s3-v3  # Optionnel: stockage cloud

# Publier Sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
.env simplifié
env

APP_NAME="Neurona Arena Backend"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://votre-domaine.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=neurona_arena
DB_USERNAME=root
DB_PASSWORD=secret

# DeepSeek API
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxx
DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions
DEEPSEEK_MODEL=deepseek-chat

# Stockage médias
FILESYSTEM_DISK=public
MAX_IMAGE_SIZE=2048
MAX_AUDIO_SIZE=10240
✅ RÉCAPITULATIF ARCHITECTURE FINALE
Composant	Rôle	Technologie
Backend	Créer/stocker/exporter quiz en JSON	Laravel 11
Frontend créateur	Interface création quiz	Flutter (mobile + web)
Neurona Arena	Jeu - charge JSON puis joue offline	Flutter (mobile + Windows)
Hardware	Buzzer, boutons, WiFi local	ESP32 SoftAP
Top 5	Stockage scores mode 1 joueur	ESP32 Preferences.h
Communication jeu	Temps réel bidirectionnel	WebSocket local
Voulez-vous que je continue avec l'Étape 2/10 du Backend Laravel 11 (Modèles Eloquent + Relations + le endpoint critique d'export JSON) ?





Le backend servira seulement à recupérer le JSON générer d'une partie de jeu . Une fois que Neurona Arena le recupère , il pourra se déconnecter de se backend et se connecter au wifi du hardware esp32 en local en softAP. La communication se fera par websocket. Plus besoin d'internet pour jouer toute la partie . En mode 1 joueur , le top 5 sera toujours enregistrer dans le esp32 avec Preferences.h. Quelle version de laravel tu as choisi .?


Max


SCÉNARIO 4 SÉLECTIONNÉ : "Le Tournoi des Champions" 🏆
Excellent choix ! Avant de commencer le codage, laissez-moi d'abord détailler l'architecture complète, puis nous attaquerons l'Étape 1/10 du Backend Laravel.

📋 ARCHITECTURE GLOBALE DÉTAILLÉE
Structure JSON finale qu'une partie génère
JSON

{
  "game": {
    "id": "uuid",
    "title": "Partie Sport/Football",
    "mode": "3_players",
    "category": "Sport",
    "subcategory": "Football",
    "language": "fr",
    "created_at": "2025-01-01T00:00:00Z",
    "created_by": "user_id ou deepseek",
    "rounds": [
      {
        "round_number": 1,
        "name": "La Sélection",
        "type": "buzzer_rebond",
        "timer_seconds": 15,
        "points_correct": 2,
        "points_wrong": -1,
        "points_rebond": 1,
        "questions": [
          {
            "id": 1,
            "text": "Quel pays a remporté la Coupe du Monde 2022 ?",
            "media_type": "none",
            "media_url": null,
            "difficulty": "easy",
            "answers": [
              {"id": "A", "text": "Brésil", "is_correct": false},
              {"id": "B", "text": "Argentine", "is_correct": true},
              {"id": "C", "text": "France", "is_correct": false},
              {"id": "D", "text": "Croatie", "is_correct": false}
            ]
          }
        ]
      },
      {
        "round_number": 2,
        "name": "Le Face à Face Rapide",
        "type": "all_answer",
        "timer_seconds": 8,
        "points_fastest_correct": 3,
        "points_second_correct": 1,
        "points_wrong": -1,
        "questions": []
      },
      {
        "round_number": 3,
        "name": "Le Défi",
        "type": "buzzer_bet",
        "timer_seconds": 12,
        "bet_options": [1, 2, 3],
        "multiplier_correct": 2,
        "questions": []
      },
      {
        "round_number": 4,
        "name": "La Finale Ultime",
        "type": "buzzer_escalation",
        "timer_seconds": 15,
        "points_sequence": [2, 4, 6, 8, 10],
        "target_score": 16,
        "wrong_penalty_ratio": 0.5,
        "questions": []
      }
    ]
  }
}
🗺️ ROADMAP COMPLÈTE - 30 ÉTAPES
Backend Laravel (10 étapes)
text

Étape 1  : Setup projet, config DB, migrations principales
Étape 2  : Modèles Eloquent et relations
Étape 3  : Système d'authentification API (Sanctum)
Étape 4  : CRUD Catégories et Sous-catégories
Étape 5  : CRUD Quiz/Game avec questions et réponses
Étape 6  : Upload médias (images + audio) pour questions
Étape 7  : Intégration API DeepSeek - génération auto de quiz
Étape 8  : Export JSON pour Neurona Arena + API endpoint
Étape 9  : Système de partage (Game ID public)
Étape 10 : Tests, validation, seeds et déploiement
Frontend Flutter Quiz Creator (10 étapes)
text

Étape 11 : Setup projet Flutter, GetX, routing, thème
Étape 12 : Écrans auth (login/register) responsive
Étape 13 : Dashboard et liste des quiz
Étape 14 : Création de catégories/sous-catégories
Étape 15 : Formulaire création de quiz (métadonnées)
Étape 16 : Ajout de questions avec 4 réponses
Étape 17 : Upload images et audio pour questions
Étape 18 : Génération auto via DeepSeek (interface)
Étape 19 : Prévisualisation et partage (Game ID)
Étape 20 : Responsive Web + finitions
Neurona Arena - App de Jeu (10 étapes)
text

Étape 21 : Setup projet, GetX, thème gaming
Étape 22 : Écran accueil + sélection mode (1/2/3 joueurs)
Étape 23 : Chargement quiz (online par ID ou DeepSeek)
Étape 24 : Saisie noms joueurs + connexion WiFi ESP32
Étape 25 : Communication WebSocket avec ESP32
Étape 26 : Manche 1 - La Sélection (buzzer + rebond)
Étape 27 : Manche 2 - Face à Face Rapide
Étape 28 : Manche 3 - Le Défi (enchères)
Étape 29 : Manche 4 - La Finale Ultime + déclaration vainqueur
Étape 30 : Top 5, TTS, animations, responsive Windows
🔧 BACKEND LARAVEL - ÉTAPE 1/10
Setup projet, configuration DB, migrations principales
1.1 Création du projet
Bash

composer create-project laravel/laravel neurona-arena-backend
cd neurona-arena-backend

# Installer les dépendances nécessaires
composer require laravel/sanctum
composer require intervention/image
composer require guzzlehttp/guzzle

# Publier les configurations
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
1.2 Configuration .env
env

APP_NAME="Neurona Arena Backend"
APP_ENV=local
APP_KEY=base64:GENERATE_WITH_ARTISAN
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=neurona_arena
DB_USERNAME=root
DB_PASSWORD=

DEEPSEEK_API_KEY=your_deepseek_api_key_here
DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions

FILESYSTEM_DISK=public

SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,127.0.0.1,127.0.0.1:8000
1.3 Configuration config/deepseek.php
PHP

<?php

return [
    'api_key' => env('DEEPSEEK_API_KEY', ''),
    'api_url' => env('DEEPSEEK_API_URL', 'https://api.deepseek.com/v1/chat/completions'),
    'model' => env('DEEPSEEK_MODEL', 'deepseek-chat'),
    'max_tokens' => env('DEEPSEEK_MAX_TOKENS', 4096),
    'temperature' => env('DEEPSEEK_TEMPERATURE', 0.7),
];
1.4 Migration - Table users (modifier l'existante)
PHP

<?php
// database/migrations/2024_01_01_000000_create_users_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('avatar')->nullable();
            $table->enum('role', ['admin', 'user'])->default('user');
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
1.5 Migration - Table categories
PHP

<?php
// database/migrations/2024_01_01_000001_create_categories_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->string('color', 7)->default('#6C63FF');
            $table->foreignId('parent_id')
                  ->nullable()
                  ->constrained('categories')
                  ->onDelete('cascade');
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();

            $table->index(['parent_id', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
1.6 Migration - Table quizzes
PHP

<?php
// database/migrations/2024_01_01_000002_create_quizzes_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quizzes', function (Blueprint $table) {
            $table->id();
            $table->uuid('game_code')->unique();
            $table->string('title');
            $table->text('description')->nullable();
            $table->foreignId('user_id')
                  ->constrained()
                  ->onDelete('cascade');
            $table->foreignId('category_id')
                  ->nullable()
                  ->constrained()
                  ->onDelete('set null');
            $table->foreignId('subcategory_id')
                  ->nullable()
                  ->constrained('categories')
                  ->onDelete('set null');
            $table->string('language', 5)->default('fr');
            $table->enum('source', ['manual', 'deepseek'])->default('manual');
            $table->enum('status', ['draft', 'published', 'archived'])
                  ->default('draft');
            $table->enum('difficulty', ['easy', 'medium', 'hard', 'mixed'])
                  ->default('mixed');
            $table->boolean('is_public')->default(false);
            $table->integer('play_count')->default(0);
            $table->float('rating', 3, 2)->default(0);
            $table->json('metadata')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'status']);
            $table->index(['category_id', 'is_public']);
            $table->index('game_code');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quizzes');
    }
};
1.7 Migration - Table questions
PHP

<?php
// database/migrations/2024_01_01_000003_create_questions_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quiz_id')
                  ->constrained()
                  ->onDelete('cascade');
            $table->integer('round_number')
                  ->comment('1=Sélection, 2=Face à Face, 3=Défi, 4=Finale');
            $table->integer('question_order')->default(0);
            $table->text('question_text');
            $table->enum('media_type', ['none', 'image', 'audio'])
                  ->default('none');
            $table->string('media_url')->nullable();
            $table->enum('difficulty', ['easy', 'medium', 'hard'])
                  ->default('medium');
            $table->string('explanation')->nullable();
            $table->integer('timer_seconds')->default(15);
            $table->timestamps();

            $table->index(['quiz_id', 'round_number', 'question_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
1.8 Migration - Table answers
PHP

<?php
// database/migrations/2024_01_01_000004_create_answers_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('answers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('question_id')
                  ->constrained()
                  ->onDelete('cascade');
            $table->char('letter', 1)
                  ->comment('A, B, C ou D');
            $table->text('answer_text');
            $table->boolean('is_correct')->default(false);
            $table->string('media_url')->nullable();
            $table->timestamps();

            $table->index(['question_id', 'letter']);
            $table->unique(['question_id', 'letter']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('answers');
    }
};
1.9 Migration - Table game_sessions (historique des parties jouées)
PHP

<?php
// database/migrations/2024_01_01_000005_create_game_sessions_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('game_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quiz_id')
                  ->constrained()
                  ->onDelete('cascade');
            $table->enum('mode', ['1_player', '2_players', '3_players']);
            $table->json('players')
                  ->comment('Array of player names and scores');
            $table->json('results')
                  ->nullable()
                  ->comment('Final results with detailed scores per round');
            $table->string('winner_name')->nullable();
            $table->integer('duration_seconds')->nullable();
            $table->enum('status', ['in_progress', 'completed', 'abandoned'])
                  ->default('in_progress');
            $table->timestamps();

            $table->index(['quiz_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('game_sessions');
    }
};
1.10 Migration - Table top_scores (Top 5 mode 1 joueur)
PHP

<?php
// database/migrations/2024_01_01_000006_create_top_scores_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('top_scores', function (Blueprint $table) {
            $table->id();
            $table->string('player_name');
            $table->integer('score');
            $table->integer('total_correct');
            $table->integer('total_questions');
            $table->integer('duration_seconds');
            $table->foreignId('quiz_id')
                  ->constrained()
                  ->onDelete('cascade');
            $table->string('category_name')->nullable();
            $table->timestamps();

            $table->index(['score', 'duration_seconds']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('top_scores');
    }
};
1.11 Exécuter les migrations
Bash

# Créer la base de données
mysql -u root -e "CREATE DATABASE neurona_arena CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Lancer les migrations
php artisan migrate

# Créer le lien symbolique pour le storage
php artisan storage:link
1.12 Configuration CORS config/cors.php
PHP

<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['*'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
1.13 Routes API de base routes/api.php
PHP

<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - Neurona Arena Backend
|--------------------------------------------------------------------------
*/

// Routes publiques
Route::prefix('v1')->group(function () {

    // Auth
    Route::post('/register', [\App\Http\Controllers\Api\AuthController::class, 'register']);
    Route::post('/login', [\App\Http\Controllers\Api\AuthController::class, 'login']);

    // Récupérer un quiz par game_code (pour Neurona Arena app)
    Route::get('/game/{game_code}', [\App\Http\Controllers\Api\GameController::class, 'getByCode']);

    // Catégories publiques
    Route::get('/categories', [\App\Http\Controllers\Api\CategoryController::class, 'index']);

    // Quiz publics
    Route::get('/quizzes/public', [\App\Http\Controllers\Api\QuizController::class, 'publicIndex']);
});

// Routes protégées
Route::prefix('v1')->middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout']);
    Route::get('/user', [\App\Http\Controllers\Api\AuthController::class, 'user']);

    // Catégories (CRUD complet pour admin)
    Route::apiResource('/categories', \App\Http\Controllers\Api\CategoryController::class)
         ->except(['index']);

    // Quiz (CRUD complet)
    Route::apiResource('/quizzes', \App\Http\Controllers\Api\QuizController::class);

    // Questions
    Route::apiResource('/quizzes/{quiz}/questions', \App\Http\Controllers\Api\QuestionController::class);

    // Answers
    Route::post('/questions/{question}/answers', [\App\Http\Controllers\Api\AnswerController::class, 'store']);
    Route::put('/answers/{answer}', [\App\Http\Controllers\Api\AnswerController::class, 'update']);
    Route::delete('/answers/{answer}', [\App\Http\Controllers\Api\AnswerController::class, 'destroy']);

    // DeepSeek génération
    Route::post('/quizzes/generate', [\App\Http\Controllers\Api\DeepSeekController::class, 'generateQuiz']);

    // Export JSON pour Neurona Arena
    Route::get('/quizzes/{quiz}/export', [\App\Http\Controllers\Api\QuizController::class, 'exportJson']);

    // Upload médias
    Route::post('/upload/image', [\App\Http\Controllers\Api\MediaController::class, 'uploadImage']);
    Route::post('/upload/audio', [\App\Http\Controllers\Api\MediaController::class, 'uploadAudio']);

    // Game sessions et scores
    Route::post('/game-sessions', [\App\Http\Controllers\Api\GameSessionController::class, 'store']);
    Route::get('/top-scores', [\App\Http\Controllers\Api\TopScoreController::class, 'index']);
    Route::post('/top-scores', [\App\Http\Controllers\Api\TopScoreController::class, 'store']);
});
1.14 Structure des dossiers
text

neurona-arena-backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/
│   │   │       ├── AuthController.php
│   │   │       ├── CategoryController.php
│   │   │       ├── QuizController.php
│   │   │       ├── QuestionController.php
│   │   │       ├── AnswerController.php
│   │   │       ├── DeepSeekController.php
│   │   │       ├── GameController.php
│   │   │       ├── GameSessionController.php
│   │   │       ├── MediaController.php
│   │   │       └── TopScoreController.php
│   │   ├── Requests/
│   │   │   ├── StoreQuizRequest.php
│   │   │   ├── StoreQuestionRequest.php
│   │   │   ├── StoreCategoryRequest.php
│   │   │   └── GenerateQuizRequest.php
│   │   └── Resources/
│   │       ├── QuizResource.php
│   │       ├── QuestionResource.php
│   │       ├── CategoryResource.php
│   │       └── GameExportResource.php
│   ├── Models/
│   │   ├── User.php
│   │   ├── Category.php
│   │   ├── Quiz.php
│   │   ├── Question.php
│   │   ├── Answer.php
│   │   ├── GameSession.php
│   │   └── TopScore.php
│   └── Services/
│       └── DeepSeekService.php
├── config/
│   └── deepseek.php
├── database/
│   ├── migrations/
│   └── seeders/
│       ├── CategorySeeder.php
│       └── DatabaseSeeder.php
├── routes/
│   └── api.php
└── storage/
    └── app/public/
        ├── images/
        └── audio/
1.15 Vérification
Bash

# Vérifier que tout fonctionne
php artisan migrate:status
php artisan route:list --path=api

# Lancer le serveur
php artisan serve
✅ ÉTAPE 1 TERMINÉE
Récapitulatif de ce qui a été fait :
Élément	Status
Projet Laravel créé	✅
Packages installés (Sanctum, Guzzle, Intervention)	✅
Configuration DeepSeek	✅
Migration users	✅
Migration categories (avec parent_id pour sous-catégories)	✅
Migration quizzes (avec game_code UUID)	✅
Migration questions (avec round_number 1-4, media)	✅
Migration answers (A/B/C/D avec is_correct)	✅
Migration game_sessions	✅
Migration top_scores	✅
Routes API structurées	✅
Configuration CORS	✅
Prochaine étape :
Étape 2/10 - Modèles Eloquent et Relations : User, Category, Quiz, Question, Answer, GameSession, TopScore avec toutes leurs relations, accessors, mutators et scopes.

Voulez-vous continuer avec l'Étape 2 ?





Je choisis le SCÉNARIO 4.


Max


NEURONA ARENA - Architecture Complète
🎮 4 SCÉNARIOS DE JEU PROPOSÉS
SCÉNARIO 1 : "Le Classique Progressif"
Structure : 4 manches avec difficulté croissante

Manche 1 - "La Mêlée" (Tous les joueurs)

10 questions QCM (4 choix) en mode buzzer
Le plus rapide à buzzer choisit sa réponse parmi A/B/C/D
Bonne réponse = +2 points, Mauvaise réponse = -1 point
En mode 3 joueurs : le dernier du classement est éliminé
En mode 2 joueurs : accumulation de points
En mode 1 joueur : il faut un minimum de 12/20 points pour continuer
Manche 2 - "Le Sprint" (Joueurs restants)

8 questions avec timer de 10 secondes chacune
Pas de buzzer : tous répondent simultanément via leurs 4 boutons
Bonne réponse dans les 5 premières secondes = +3 points
Bonne réponse entre 5-10 secondes = +1 point
Mauvaise réponse = 0 point
En mode 3 joueurs : le dernier est éliminé (reste 1 finaliste + le meilleur éliminé revient)
En mode 1 joueur : il faut un minimum cumulé de 25 points
Manche 3 - "Le Duel" (2 joueurs ou 1 joueur vs score cible)

6 questions en face à face buzzer
Bonne réponse = +3 points, Mauvaise = l'adversaire gagne +1
En mode 1 joueur : chaque bonne réponse +3, chaque erreur -2, cible = 40 points cumulés
Manche 4 - "La Finale" (2 joueurs ou 1 joueur)

5 questions "tout ou rien"
Le joueur mise ses points (1 à 5) avant chaque question
Premier à atteindre un score cible OU meilleur score après 5 questions gagne
En mode 1 joueur : atteindre 50 points cumulés = victoire, entrer dans le Top 5
SCÉNARIO 2 : "L'Arène Éliminatoire"
Manche 1 - "Les Portes" (Tous les joueurs)

9 questions (3 séries de 3 questions de difficulté croissante : facile/moyen/difficile)
Mode buzzer pour chaque question
Facile = +1pt, Moyen = +2pts, Difficile = +3pts
Mauvaise réponse = passage au joueur suivant
Le dernier au classement est éliminé (mode 3 joueurs)
Manche 2 - "Le Chrono Inversé"

Timer commence à 30 secondes et diminue de 3 secondes à chaque question
8 questions, mode buzzer
Réponse correcte = points × multiplicateur (×1, ×1.5, ×2 selon la rapidité)
Élimination du dernier (mode 3 joueurs)
Manche 3 - "Le Choix Stratégique"

Chaque joueur choisit à tour de rôle la catégorie parmi 3 proposées
6 questions alternées, le joueur qui a choisi la catégorie doit répondre en premier
Bonne réponse = +4, Mauvaise = l'adversaire gagne +2
Manche 4 - "Le Final Countdown"

5 questions, les scores précédents sont convertis en "étoiles" (1 étoile = 5 points)
Chaque bonne réponse = 1 étoile, première à 3 étoiles d'avance ou meilleur après 5 questions
Mode 1 joueur : collecter 5 étoiles pour entrer au Top 5
SCÉNARIO 3 : "La Pyramide du Savoir"
Manche 1 - "La Base" (Tous ensemble)

12 questions faciles, mode buzzer, timer 15 secondes
+1 point par bonne réponse, 0 pour mauvaise
Pas d'élimination, construction du capital de points
Manche 2 - "L'Ascension" (Tous les joueurs restants)

8 questions moyennes, timer 12 secondes
Mode buzzer : +2 par bonne réponse, -1 par mauvaise
En mode 3 joueurs : le dernier est éliminé
Manche 3 - "Le Sommet" (2 joueurs)

6 questions difficiles, timer 10 secondes
Mode buzzer : +3 par bonne réponse, -2 par mauvaise
En mode 3 joueurs : le 2ème éliminé part
Manche 4 - "Le Sacre" (Finale)

Le finaliste (ou les 2) affronte "La Pyramide" : 4 questions de difficulté extrême
Chaque bonne réponse monte d'un étage (4 étages = victoire)
Une mauvaise réponse = redescend d'un étage
En mode 2 joueurs : premier à atteindre le sommet
En mode 1 joueur : atteindre le sommet en max 4 erreurs = Top 5
SCÉNARIO 4 : "Le Tournoi des Champions" ⭐ (RECOMMANDÉ)
Manche 1 - "La Sélection" (Tous les joueurs - 5 min max)

Phase de qualification rapide
9 questions QCM mode buzzer, timer 15 secondes par question
Le joueur qui buzze choisit parmi A/B/C/D avec ses 4 petits boutons
Bonne réponse = +2 points
Mauvaise réponse = -1 point ET les autres joueurs peuvent répondre (rebond)
Rebond correct = +1 point
Mode 3 joueurs : le dernier est éliminé
Mode 2 joueurs : simple accumulation
Mode 1 joueur : minimum 10 points requis pour continuer
Manche 2 - "Le Face à Face Rapide" (4 min max)

8 questions en mode "tous répondent"
Chaque joueur appuie sur son bouton choix (A/B/C/D) - pas de buzzer
Le plus rapide à répondre correctement = +3 points
Le deuxième correct = +1 point
Mauvaise réponse = -1 point
Timer de 8 secondes par question
Mode 3 joueurs : le 2ème éliminé part
Mode 1 joueur : minimum 20 points cumulés
Manche 3 - "Le Défi" (5 min max)

6 questions avec enchères
Avant chaque question, une catégorie est annoncée
Chaque joueur mise 1, 2 ou 3 points (via TTS : "Misez !")
Mode buzzer : le premier qui buzze répond
Bonne réponse = gagne sa mise × 2
Mauvaise réponse = perd sa mise
Mode 1 joueur : minimum 30 points cumulés
Manche 4 - "La Finale Ultime" (6 min max)

Les scores sont réinitialisés pour cette manche (mais le total est gardé pour départage)
5 questions "en or" - mode buzzer
Question 1 = 2 points, Q2 = 4 points, Q3 = 6 points, Q4 = 8 points, Q5 = 10 points
Mauvaise réponse = l'adversaire gagne la moitié des points
Premier à 16 points dans cette manche = CHAMPION
Si personne n'atteint 16 après 5 questions = celui avec le plus de points gagne
Égalité = question de la mort subite
Mode 1 joueur : atteindre 20 points dans cette manche = Top 5
Le vainqueur est déclaré "Champion Neurona Arena" avec animation + son TTS
Comparatif des scénarios
Critère	Scénario 1	Scénario 2	Scénario 3	Scénario 4
Complexité code	Moyenne	Haute	Moyenne	Moyenne-Haute
Fun factor	⭐⭐⭐	⭐⭐⭐⭐	⭐⭐⭐	⭐⭐⭐⭐⭐
Stratégie	Faible	Haute	Moyenne	Haute
Timing respect	✅	⚠️	✅	✅
Adapté ESP32	✅	✅	✅	✅
Mode 1 joueur	Bon	Moyen	Bon	Excellent
Quel scénario choisissez-vous ? Une fois votre choix fait, je commencerai immédiatement par :

Étape 1/10 du Backend Laravel - Setup du projet, migrations, modèles (Quiz, Question, Answer, Game, Category)
La roadmap complète sera :

Backend Laravel : 10 étapes
Frontend Flutter (créateur de quiz) : 10 étapes
Neurona Arena (app de jeu) : 10 étapes
Code ESP32 : en bonus
Total : 30 étapes + ESP32





je voudrais créer une application flutter basée sur ce jeu . Ce sera une version modifiée pour ne pas faire du plagiat. mais sous forme de quiz.Appelons cette app Neurona Arena . Pour notre jeu , on peut avoir le mode 1 joueur(faire tout pour faire partir des top5 one player mode) ; 2 joueurs (les deux candidats s'affronteront jusqu'en final) ; 3 joueurs (proceder par élimination jusqu'en final face à face) . Nous aurons 4 manches pour tous les modes ( 1 , 2 , ou 3 joueurs) . Le jeu doit durer en moyenne 20 minutes pour le mode 3 joueurs ; en moyenne 15 minutes pour le mode 2 joueurs , et en moyenne 8 minutes pour le mode 1 joueur . Pour chaque partie on doit pouvoir choisir un thème . Culture générale . on peut aussi choisi dans une catégorie ( par exemple Sport ) ou dans une sous categorie ( par exemple Sport/Football) . L'application flutter sera connectée au module esp32 . voici les librairies probables du côté de esp32 : #include <WiFi.h>
#include <WebServer.h>
#include <WebSocketsServer.h>
#include <Preferences.h>
#include <driver/ledc.h>
#include <ArduinoJson.h> . L'application flutter utilisera aussi les websocket pour la communication wifi avec le esp32 . le esp32 va générer son propre réseau wifi et premettra à l'app flutter de s'y connecter. le esp32 va gérer le buzzer et la prise de main . Nous aurons 3 grands buttons leds pour buzzer et prendre la main pour choisir la bonne réponse parmi 4 propositions. Le joueur le plus rapide appui sur son button buzzer pour prendre la main. Chaque joueur dispose aussi devant lui de 4 petits buttons pour le choix de sa réponse . Nous aurons deux variantes pour le chargement des questionnaires du jeu : 1 - Chargement online . dans un premier temps l'app flutter va se connecter à internet pour charger les question soit en utilisant l'api deepseek free ou que les utilisateurs pourraient taper l'ID de la partie qu'ils auraient eux même créer déjà manuellement via une autre app avec backend laravel et front en responsive flutter mobile intégrer dans le Neurona Arena ( le front de ce backend devra aussi etre en responsive flutter web ) . Ensuite notre appli flutter variante de Question pour un champion(Neurona Arena) pourra se reconnecter au réseau wifi du esp32 pour lancer la partie. 2- Nous donnerons la possibilité aux utillisateurs de créer leur quiz ou leur propre partie à jouer . Ce sera un backend laravel api avec un front responsive en flutter mobile et flutter web . L'appli flutter variante de Question pour un champion(le Neurona Arena) devra être responsive flutter mobile et responsive pour flutter windows fullscreen . Dans un premier temps tu me proposeras 4 scénarios au choix pour le déroulement d'une partie de ce jeu jusqu'en final et déclaration du vainqueur . Une fois que j'aurais choisi mon scénario . Nous allons commencer d'abord par le backend laravel dont tu diviseras le processus de codage complet en 10 étapes ( génération de quiz ou partie d'un jeu avec l'api deepseek free ou création manuelle de quiz par les utilisateurs) . Les quiz pourront aussi proposer en dehors du texte des questionnaires avec images ou de l'audio . Ensuite tu vas m'aider aussi à coder le côté front de créations de quiz ou de partie de jeu en 10 étapes pour le front du backend en responsive flutter mobile et responsive flutter web . Ensuite nous allons coder en 10 étapes le Neurona Arena en responsive flutter mobile et en responsive flutter windows. les joeurs devront rentrer leur nom avant le début d'une partie . Le plugin flutter_tts 4.2.5 servira à lire les questions audiblement . Le backend servira seulemnt à générer le fichier json qui servira de bases des questionnaires et propositons de 4 réponses dont une seule réponse est juste . Après cela le Neurona Arena en flutter ira seulement recupéré le JSON pour le lancement de la partie. Le state management getx sera utilisé pour flutter.

Ask followup…




Inputs are processed by third-party AI and responses may be inaccurate.

Arena | Benchmark & Compare the Best AI Models