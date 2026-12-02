// lib/core/models/quiz_model.dart

import 'dart:convert';

class QuizModel {
  final int? id;
  final String quizId;
  final String title;
  final String? description;
  final String language;
  final String difficulty;
  final String gameMode;
  final String status;
  final String source;
  final bool isPublic;
  final int playCount;
  final int questionsCount;
  final bool isComplete;
  final Map<String, dynamic>? category;
  final Map<String, dynamic>? subcategory;
  final String? categoryDisplay;
  final String createdAt;
  final String updatedAt;

  QuizModel({
    this.id,
    required this.quizId,
    required this.title,
    this.description,
    this.language = 'fr',
    this.difficulty = 'mixed',
    this.gameMode = 'all',
    this.status = 'draft',
    this.source = 'manual',
    this.isPublic = false,
    this.playCount = 0,
    this.questionsCount = 0,
    this.isComplete = false,
    this.category,
    this.subcategory,
    this.categoryDisplay,
    this.createdAt = '',
    this.updatedAt = '',
  });

  // ==========================================
  // HELPER : Convertir en bool
  // ==========================================
  static bool _toBool(dynamic value) {
    if (value == null) return false;
    if (value is bool) return value;
    if (value is int) return value == 1;
    if (value is String) return value == '1' || value.toLowerCase() == 'true';
    return false;
  }

  // ==========================================
  // HELPER : Convertir en int
  // ==========================================
  static int _toInt(dynamic value) {
    if (value == null) return 0;
    if (value is int) return value;
    if (value is double) return value.toInt();
    if (value is String) return int.tryParse(value) ?? 0;
    return 0;
  }

  factory QuizModel.fromJson(Map<String, dynamic> json) {
    return QuizModel(
      id:               json['id'],
      quizId:           json['quiz_id']?.toString() ?? '',
      title:            json['title']?.toString() ?? '',
      description:      json['description']?.toString(),
      language:         json['language']?.toString() ?? 'fr',
      difficulty:       json['difficulty']?.toString() ?? 'mixed',
      gameMode:         json['game_mode']?.toString() ?? 'all',
      status:           json['status']?.toString() ?? 'draft',
      source:           json['source']?.toString() ?? 'manual',
      isPublic:         _toBool(json['is_public']),
      playCount:        _toInt(json['play_count']),
      questionsCount:   _toInt(json['questions_count']),
      isComplete:       _toBool(json['is_complete']),
      category:         json['category'] is Map
          ? Map<String, dynamic>.from(json['category'])
          : null,
      subcategory:      json['subcategory'] is Map
          ? Map<String, dynamic>.from(json['subcategory'])
          : null,
      categoryDisplay:  json['category_display']?.toString(),
      createdAt:        json['created_at']?.toString() ?? '',
      updatedAt:        json['updated_at']?.toString() ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'title':          title,
      'description':    description,
      'language':       language,
      'difficulty':     difficulty,
      'game_mode':      gameMode,
      'is_public':      isPublic,
      'category_id':    category?['id'],
      'subcategory_id': subcategory?['id'],
    };
  }

  // ==========================================
  // GETTERS
  // ==========================================
  String get categoryName   => category?['name']?.toString() ?? 'Culture Générale';
  String? get subcategoryName => subcategory?['name']?.toString();
  String get categoryIcon   => category?['icon']?.toString() ?? '🌍';
  String get categoryColor  => category?['color']?.toString() ?? '#6C63FF';

  String get fullCategoryName {
    if (categoryDisplay != null) return categoryDisplay!;
    if (subcategoryName != null) return '$categoryName > $subcategoryName';
    return categoryName;
  }

  String get statusLabel => switch (status) {
    'draft'     => 'Brouillon',
    'published' => 'Publié',
    'archived'  => 'Archivé',
    _           => status,
  };

  String get difficultyLabel => switch (difficulty) {
    'easy'   => 'Facile',
    'medium' => 'Moyen',
    'hard'   => 'Difficile',
    'mixed'  => 'Mixte',
    _        => difficulty,
  };

  String get gameModeLabel => switch (gameMode) {
    '1_player'  => '1 Joueur',
    '2_players' => '2 Joueurs',
    '3_players' => '3 Joueurs',
    'all'       => 'Tous modes',
    _           => gameMode,
  };

  String get sourceLabel => switch (source) {
    'manual'   => 'Manuel',
    'deepseek' => 'DeepSeek AI',
    _          => source,
  };

  bool get isDraft     => status == 'draft';
  bool get isPublished => status == 'published';
  bool get isArchived  => status == 'archived';
}