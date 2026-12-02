// lib/core/models/dashboard_model.dart

import 'quiz_model.dart';

class DashboardModel {
  final UserStats user;
  final DashboardStats stats;
  final List<QuizModel> recentQuizzes;

  DashboardModel({
    required this.user,
    required this.stats,
    required this.recentQuizzes,
  });

  factory DashboardModel.fromJson(Map<String, dynamic> json) {
    return DashboardModel(
      user:  UserStats.fromJson(json['user'] ?? {}),
      stats: DashboardStats.fromJson(json['stats'] ?? {}),
      recentQuizzes: json['recent_quizzes'] != null
          ? (json['recent_quizzes'] as List)
          .map((q) => QuizModel.fromJson(q as Map<String, dynamic>))
          .toList()
          : [],
    );
  }
}

class UserStats {
  final int id;
  final String name;
  final String email;
  final String role;

  UserStats({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
  });

  static int _toInt(dynamic value) {
    if (value == null) return 0;
    if (value is int) return value;
    return 0;
  }

  factory UserStats.fromJson(Map<String, dynamic> json) {
    return UserStats(
      id:    _toInt(json['id']),
      name:  json['name']?.toString() ?? '',
      email: json['email']?.toString() ?? '',
      role:  json['role']?.toString() ?? 'user',
    );
  }
}

class DashboardStats {
  final int totalQuizzes;
  final int publishedQuizzes;
  final int draftQuizzes;
  final int totalPlays;
  final int publicQuizzes;

  DashboardStats({
    this.totalQuizzes = 0,
    this.publishedQuizzes = 0,
    this.draftQuizzes = 0,
    this.totalPlays = 0,
    this.publicQuizzes = 0,
  });

  static int _toInt(dynamic value) {
    if (value == null) return 0;
    if (value is int) return value;
    if (value is double) return value.toInt();
    if (value is String) return int.tryParse(value) ?? 0;
    return 0;
  }

  factory DashboardStats.fromJson(Map<String, dynamic> json) {
    return DashboardStats(
      totalQuizzes:     _toInt(json['total_quizzes']),
      publishedQuizzes: _toInt(json['published_quizzes']),
      draftQuizzes:     _toInt(json['draft_quizzes']),
      totalPlays:       _toInt(json['total_plays']),
      publicQuizzes:    _toInt(json['public_quizzes']),
    );
  }
}