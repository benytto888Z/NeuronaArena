// lib/core/services/api_service.dart

import 'dart:io';

import 'package:dio/dio.dart';
import 'package:dio/io.dart';
import 'package:get/get.dart' hide Response, FormData, MultipartFile;
import 'package:pretty_dio_logger/pretty_dio_logger.dart';
import 'package:flutter/foundation.dart';
import '../constants/api_constants.dart';
import '../interceptors/auth_interceptor.dart';
import '../interceptors/error_interceptor.dart';

class ApiService extends GetxService {
  late Dio _dio;

  Dio get dio => _dio;

  @override
  void onInit() {
    super.onInit();
    _initDio();
  }

  void _initDio() {
    _dio = Dio(
      BaseOptions(
        baseUrl: ApiConstants.baseUrl,
        connectTimeout: const Duration(
            milliseconds: ApiConstants.connectTimeout),
        receiveTimeout: const Duration(
            milliseconds: ApiConstants.receiveTimeout),
        headers: {
          'Accept':       'application/json',
          'Content-Type': 'application/json',
        },
      ),
    );

    // ✅ ACCEPTER LES CERTIFICATS SSL SUR ANDROID/iOS
    if (!kIsWeb) {
      (_dio.httpClientAdapter as IOHttpClientAdapter).createHttpClient = () {
        final client = HttpClient();
        // Accepter tous les certificats (développement)
        client.badCertificateCallback =
            (X509Certificate cert, String host, int port) => true;
        return client;
      };
    }

    // Intercepteurs dans l'ordre
    _dio.interceptors.addAll([
      AuthInterceptor(),
      ErrorInterceptor(),
      if (kDebugMode)
        PrettyDioLogger(
          requestHeader:  true,
          requestBody:    true,
          responseBody:   true,
          responseHeader: false,
          error:          true,
          compact:        true,
          maxWidth:       100,
        ),
    ]);
  }

  // ==========================================
  // MÉTHODES HTTP GÉNÉRIQUES
  // ==========================================

  Future<Response> get(
      String path, {
        Map<String, dynamic>? queryParameters,
        Options? options,
        CancelToken? cancelToken,
      }) async {
    return _dio.get(
      path,
      queryParameters: queryParameters,
      options:         options,
      cancelToken:     cancelToken,
    );
  }

  Future<Response> post(
      String path, {
        dynamic data,
        Map<String, dynamic>? queryParameters,
        Options? options,
        CancelToken? cancelToken,
      }) async {
    return _dio.post(
      path,
      data:            data,
      queryParameters: queryParameters,
      options:         options,
      cancelToken:     cancelToken,
    );
  }

  Future<Response> put(
      String path, {
        dynamic data,
        Options? options,
        CancelToken? cancelToken,
      }) async {
    return _dio.put(
      path,
      data:        data,
      options:     options,
      cancelToken: cancelToken,
    );
  }

  Future<Response> patch(
      String path, {
        dynamic data,
        Options? options,
        CancelToken? cancelToken,
      }) async {
    return _dio.patch(
      path,
      data:        data,
      options:     options,
      cancelToken: cancelToken,
    );
  }

  Future<Response> delete(
      String path, {
        dynamic data,
        Options? options,
        CancelToken? cancelToken,
      }) async {
    return _dio.delete(
      path,
      data:        data,
      options:     options,
      cancelToken: cancelToken,
    );
  }

  // ==========================================
  // UPLOAD FICHIER
  // ==========================================

  Future<Response> uploadFile({
    required String path,
    required String filePath,
    required String fieldName,
    Map<String, dynamic>? extraFields,
    Function(int, int)? onSendProgress,
    CancelToken? cancelToken,
  }) async {
    final formData = FormData.fromMap({
      fieldName: await MultipartFile.fromFile(filePath),
      if (extraFields != null) ...extraFields,
    });

    return _dio.post(
      path,
      data: formData,
      options: Options(
        contentType: 'multipart/form-data',
      ),
      onSendProgress: onSendProgress,
      cancelToken:    cancelToken,
    );
  }

  Future<Response> uploadBytes({
    required String path,
    required List<int> bytes,
    required String fileName,
    required String fieldName,
    Map<String, dynamic>? extraFields,
    Function(int, int)? onSendProgress,
  }) async {
    final formData = FormData.fromMap({
      fieldName: MultipartFile.fromBytes(bytes, filename: fileName),
      if (extraFields != null) ...extraFields,
    });

    return _dio.post(
      path,
      data: formData,
      options: Options(
        contentType: 'multipart/form-data',
      ),
      onSendProgress: onSendProgress,
    );
  }

  // ==========================================
  // HELPER : EXTRAIRE LES DONNÉES
  // ==========================================

  /// Extrait le champ 'data' de la réponse API
  dynamic extractData(Response response) {
    if (response.data is Map<String, dynamic>) {
      return response.data['data'];
    }
    return response.data;
  }

  /// Vérifie si la réponse est un succès
  bool isSuccess(Response response) {
    if (response.data is Map<String, dynamic>) {
      return response.data['success'] == true;
    }
    return response.statusCode == 200 || response.statusCode == 201;
  }

  /// Extrait le message de la réponse
  String? getMessage(Response response) {
    if (response.data is Map<String, dynamic>) {
      return response.data['message'];
    }
    return null;
  }
}