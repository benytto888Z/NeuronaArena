// lib/core/models/question_model.dart

import 'answer_model.dart';

class QuestionModel {
  final int? id;
  final int roundNumber;
  final String roundName;
  final int questionOrder;
  final String text;
  final String mediaType;
  final String? mediaUrl;
  final bool hasMedia;
  final String difficulty;
  final int timerSeconds;
  final String? explanation;
  final List<AnswerModel> answers;

  QuestionModel({
    this.id,
    required this.roundNumber,
    this.roundName = '',
    this.questionOrder = 0,
    required this.text,
    this.mediaType = 'none',
    this.mediaUrl,
    this.hasMedia = false,
    this.difficulty = 'medium',
    this.timerSeconds = 15,
    this.explanation,
    this.answers = const [],
  });

  static bool _toBool(dynamic value) {
    if (value == null) return false;
    if (value is bool) return value;
    if (value is int) return value == 1;
    if (value is String) return value == '1' || value.toLowerCase() == 'true';
    return false;
  }

  static int _toInt(dynamic value) {
    if (value == null) return 0;
    if (value is int) return value;
    if (value is double) return value.toInt();
    if (value is String) return int.tryParse(value) ?? 0;
    return 0;
  }

  factory QuestionModel.fromJson(Map<String, dynamic> json) {
    return QuestionModel(
      id:             json['id'],
      roundNumber:    _toInt(json['round_number']),
      roundName:      json['round_name']?.toString() ?? '',
      questionOrder:  _toInt(json['question_order'] ?? json['order']),
      text:           json['text']?.toString() ?? json['question_text']?.toString() ?? '',
      mediaType:      json['media_type']?.toString() ?? 'none',
      mediaUrl:       json['media_url']?.toString(),
      hasMedia:       _toBool(json['has_media']),
      difficulty:     json['difficulty']?.toString() ?? 'medium',
      timerSeconds:   _toInt(json['timer_seconds']),
      explanation:    json['explanation']?.toString(),
      answers:        json['answers'] != null
          ? (json['answers'] as List)
          .map((a) => AnswerModel.fromJson(a as Map<String, dynamic>))
          .toList()
          : [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'round_number':  roundNumber,
      'question_text': text,
      'media_type':    mediaType,
      'media_url':     mediaUrl,
      'difficulty':    difficulty,
      'timer_seconds': timerSeconds,
      'explanation':   explanation,
      'answers':       answers.map((a) => a.toJson()).toList(),
    };
  }

  AnswerModel? get correctAnswer {
    try {
      return answers.firstWhere((a) => a.isCorrect);
    } catch (_) {
      return null;
    }
  }

  String get difficultyLabel => switch (difficulty) {
    'easy'   => 'Facile',
    'medium' => 'Moyen',
    'hard'   => 'Difficile',
    _        => 'Moyen',
  };

  static const Map<int, String> roundNames = {
    1: 'La Sélection',
    2: 'Le Face à Face Rapide',
    3: 'Le Défi',
    4: 'La Finale Ultime',
  };
}