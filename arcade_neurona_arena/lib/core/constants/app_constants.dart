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