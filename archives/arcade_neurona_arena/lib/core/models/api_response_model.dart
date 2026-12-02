// lib/core/models/api_response_model.dart

class ApiResponse<T> {
  final bool success;
  final String? message;
  final T? data;
  final Map<String, dynamic>? errors;
  final String? code;

  ApiResponse({
    required this.success,
    this.message,
    this.data,
    this.errors,
    this.code,
  });

  factory ApiResponse.fromJson(
      Map<String, dynamic> json,
      T Function(dynamic)? fromJsonT,
      ) {
    return ApiResponse(
      success: json['success'] ?? false,
      message: json['message'],
      data: json['data'] != null && fromJsonT != null
          ? fromJsonT(json['data'])
          : json['data'],
      errors: json['errors'] != null
          ? Map<String, dynamic>.from(json['errors'])
          : null,
      code: json['code'],
    );
  }

  bool get hasErrors => errors != null && errors!.isNotEmpty;

  String get errorMessage {
    if (message != null) return message!;
    if (hasErrors) {
      return errors!.values
          .map((e) => e is List ? e.first : e.toString())
          .join('\n');
    }
    return 'Une erreur est survenue.';
  }
}