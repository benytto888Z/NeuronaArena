// lib/core/utils/validators.dart

class Validators {
  Validators._();

  static String? email(String? value) {
    if (value == null || value.isEmpty) {
      return 'L\'email est obligatoire.';
    }
    final emailRegex = RegExp(
      r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$',
    );
    if (!emailRegex.hasMatch(value)) {
      return 'Email invalide.';
    }
    return null;
  }

  static String? password(String? value) {
    if (value == null || value.isEmpty) {
      return 'Le mot de passe est obligatoire.';
    }
    if (value.length < 8) {
      return 'Minimum 8 caractères.';
    }
    return null;
  }

  static String? confirmPassword(String? value, String? password) {
    if (value == null || value.isEmpty) {
      return 'Confirmez le mot de passe.';
    }
    if (value != password) {
      return 'Les mots de passe ne correspondent pas.';
    }
    return null;
  }

  static String? required(String? value, [String? fieldName]) {
    if (value == null || value.trim().isEmpty) {
      return '${fieldName ?? 'Ce champ'} est obligatoire.';
    }
    return null;
  }

  static String? minLength(String? value, int min, [String? fieldName]) {
    if (value == null || value.length < min) {
      return '${fieldName ?? 'Ce champ'} doit contenir au moins $min caractères.';
    }
    return null;
  }

  static String? maxLength(String? value, int max, [String? fieldName]) {
    if (value != null && value.length > max) {
      return '${fieldName ?? 'Ce champ'} ne peut pas dépasser $max caractères.';
    }
    return null;
  }

  static String? name(String? value) {
    if (value == null || value.trim().isEmpty) {
      return 'Le nom est obligatoire.';
    }
    if (value.trim().length < 2) {
      return 'Le nom doit contenir au moins 2 caractères.';
    }
    return null;
  }

  static String? quizTitle(String? value) {
    if (value == null || value.trim().isEmpty) {
      return 'Le titre est obligatoire.';
    }
    if (value.trim().length < 3) {
      return 'Le titre doit contenir au moins 3 caractères.';
    }
    return null;
  }

  static String? questionText(String? value) {
    if (value == null || value.trim().isEmpty) {
      return 'La question est obligatoire.';
    }
    if (value.trim().length < 5) {
      return 'La question est trop courte.';
    }
    return null;
  }

  static String? answerText(String? value) {
    if (value == null || value.trim().isEmpty) {
      return 'La réponse est obligatoire.';
    }
    return null;
  }

  static String? quizId(String? value) {
    if (value == null || value.trim().isEmpty) {
      return 'Le code du quiz est obligatoire.';
    }
    if (value.trim().length != 12) {
      return 'Le code doit contenir exactement 12 caractères.';
    }
    return null;
  }
}