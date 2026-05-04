import 'package:flutter/material.dart';

class QuizModel {
  final int id;
  final String quizId;
  final String title;
  final String? description;
  final int userId;
  final String? userName;
  final int? categoryId;
  final String? categoryName;
  final String? categoryIcon;
  final String? categoryColor;
  final int? subcategoryId;
  final String? subcategoryName;
  final String language;
  final String source;
   String status;
  final String difficulty;
  final String gameMode;
   bool isPublic;
  final int playCount;
  final int questionsCount;
  final bool isComplete;
  final DateTime createdAt;
  final DateTime updatedAt;

  QuizModel({
    required this.id,
    required this.quizId,
    required this.title,
    this.description,
    required this.userId,
    this.userName,
    this.categoryId,
    this.categoryName,
    this.categoryIcon,
    this.categoryColor,
    this.subcategoryId,
    this.subcategoryName,
    required this.language,
    required this.source,
    required this.status,
    required this.difficulty,
    required this.gameMode,
    required this.isPublic,
    required this.playCount,
    required this.questionsCount,
    required this.isComplete,
    required this.createdAt,
    required this.updatedAt,
  });

  factory QuizModel.fromJson(Map<String, dynamic> json) {
    return QuizModel(
      id: json['id'] ?? 0,
      quizId: json['quiz_id'] ?? '',
      title: json['title'] ?? '',
      description: json['description'],
      userId: json['user_id'] ?? 0,
      userName: json['user']?['name'],
      categoryId: json['category']?['id'],
      categoryName: json['category']?['name'],
      categoryIcon: json['category']?['icon'],
      categoryColor: json['category']?['color'],
      subcategoryId: json['subcategory']?['id'],
      subcategoryName: json['subcategory']?['name'],
      language: json['language'] ?? 'fr',
      source: json['source'] ?? 'manual',
      status: json['status'] ?? 'draft',
      difficulty: json['difficulty'] ?? 'moyen',
      gameMode: json['game_mode'] ?? '3_players',
      isPublic: json['is_public'] ?? false,
      playCount: json['play_count'] ?? 0,
      questionsCount: json['questions_count'] ?? 0,
      isComplete: json['is_complete'] ?? false,
      createdAt: DateTime.parse(json['created_at'] ?? DateTime.now().toIso8601String()),
      updatedAt: DateTime.parse(json['updated_at'] ?? DateTime.now().toIso8601String()),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'title': title,
      'description': description,
      'category_id': categoryId,
      'subcategory_id': subcategoryId,
      'language': language,
      'difficulty': difficulty,
      'game_mode': gameMode,
      'is_public': isPublic,
    };
  }

  String get statusLabel {
    switch (status) {
      case 'published': return 'Publié';
      case 'draft': return 'Brouillon';
      case 'archived': return 'Archivé';
      default: return status;
    }
  }

  Color get statusColor {
    switch (status) {
      case 'published': return Colors.green;
      case 'draft': return Colors.orange;
      case 'archived': return Colors.grey;
      default: return Colors.grey;
    }
  }

  String get difficultyLabel {
    switch (difficulty) {
      case 'facile': return 'Facile';
      case 'moyen': return 'Moyen';
      case 'difficile': return 'Difficile';
      default: return difficulty;
    }
  }

  IconData get difficultyIcon {
    switch (difficulty) {
      case 'facile': return Icons.sentiment_satisfied;
      case 'moyen': return Icons.sentiment_neutral;
      case 'difficile': return Icons.sentiment_very_dissatisfied;
      default: return Icons.help_outline;
    }
  }

  String get gameModeLabel {
    switch (gameMode) {
      case '1_player': return '1 Joueur';
      case '2_players': return '2 Joueurs';
      case '3_players': return '3 Joueurs';
      case '4_players': return '4 Joueurs';
      default: return gameMode;
    }
  }
}