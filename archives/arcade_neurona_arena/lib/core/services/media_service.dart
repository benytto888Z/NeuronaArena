// lib/core/services/media_service.dart

import 'package:get/get.dart' hide Response, MultipartFile, FormData;
import 'package:dio/dio.dart';
import '../constants/api_constants.dart';
import 'api_service.dart';

class MediaService extends GetxService {
  final ApiService _api = Get.find<ApiService>();

  // ==========================================
  // UPLOAD IMAGE DEPUIS PATH (Mobile)
  // ==========================================
  Future<Map<String, dynamic>> uploadImage({
    required String filePath,
    int? questionId,
    Function(int, int)? onProgress,
  }) async {
    final formData = FormData.fromMap({
      'image': await MultipartFile.fromFile(filePath),
      if (questionId != null) 'question_id': questionId,
    });

    final response = await _api.dio.post(
      ApiConstants.uploadImage,
      data: formData,
      options: Options(contentType: 'multipart/form-data'),
      onSendProgress: onProgress,
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur upload image');
  }

  // ==========================================
  // UPLOAD IMAGE DEPUIS BYTES (Web)
  // ==========================================
  Future<Map<String, dynamic>> uploadImageBytes({
    required List<int> bytes,
    required String fileName,
    int? questionId,
  }) async {
    final formData = FormData.fromMap({
      'image': MultipartFile.fromBytes(
        bytes,
        filename: fileName,
      ),
      if (questionId != null) 'question_id': questionId,
    });

    final response = await _api.dio.post(
      ApiConstants.uploadImage,
      data: formData,
      options: Options(contentType: 'multipart/form-data'),
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur upload image');
  }

  // ==========================================
  // UPLOAD AUDIO DEPUIS PATH (Mobile)
  // ==========================================
  Future<Map<String, dynamic>> uploadAudio({
    required String filePath,
    int? questionId,
    Function(int, int)? onProgress,
  }) async {
    final formData = FormData.fromMap({
      'audio': await MultipartFile.fromFile(filePath),
      if (questionId != null) 'question_id': questionId,
    });

    final response = await _api.dio.post(
      ApiConstants.uploadAudio,
      data: formData,
      options: Options(contentType: 'multipart/form-data'),
      onSendProgress: onProgress,
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur upload audio');
  }

  // ==========================================
  // UPLOAD AUDIO DEPUIS BYTES (Web)
  // ==========================================
  Future<Map<String, dynamic>> uploadAudioBytes({
    required List<int> bytes,
    required String fileName,
    int? questionId,
  }) async {
    final formData = FormData.fromMap({
      'audio': MultipartFile.fromBytes(
        bytes,
        filename: fileName,
      ),
      if (questionId != null) 'question_id': questionId,
    });

    final response = await _api.dio.post(
      ApiConstants.uploadAudio,
      data: formData,
      options: Options(contentType: 'multipart/form-data'),
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur upload audio');
  }

  // ==========================================
  // SUPPRIMER UN MÉDIA
  // ==========================================
  Future<void> deleteMedia(int questionId) async {
    final response = await _api.delete(
      ApiConstants.deleteUpload,
      data: {'question_id': questionId},
    );

    if (!_api.isSuccess(response)) {
      throw Exception(_api.getMessage(response) ?? 'Erreur suppression');
    }
  }

  // ==========================================
  // LISTER LES MÉDIAS D'UN QUIZ
  // ==========================================
  Future<Map<String, dynamic>> listQuizMedia(String quizId) async {
    final response = await _api.get(ApiConstants.quizMedia(quizId));

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur chargement médias');
  }
}