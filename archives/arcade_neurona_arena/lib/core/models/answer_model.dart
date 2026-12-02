// lib/core/models/answer_model.dart

class AnswerModel {
  final int? id;
  final String letter;
  final String text;
  final bool isCorrect;

  AnswerModel({
    this.id,
    required this.letter,
    required this.text,
    required this.isCorrect,
  });

  static bool _toBool(dynamic value) {
    if (value == null) return false;
    if (value is bool) return value;
    if (value is int) return value == 1;
    if (value is String) return value == '1' || value.toLowerCase() == 'true';
    return false;
  }

  factory AnswerModel.fromJson(Map<String, dynamic> json) {
    return AnswerModel(
      id:        json['id'],
      letter:    json['letter']?.toString() ?? '',
      text:      json['text']?.toString() ?? '',
      isCorrect: _toBool(json['is_correct']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'letter':     letter,
      'text':       text,
      'is_correct': isCorrect,
    };
  }

  AnswerModel copyWith({
    String? text,
    bool? isCorrect,
  }) {
    return AnswerModel(
      id:        id,
      letter:    letter,
      text:      text ?? this.text,
      isCorrect: isCorrect ?? this.isCorrect,
    );
  }
}