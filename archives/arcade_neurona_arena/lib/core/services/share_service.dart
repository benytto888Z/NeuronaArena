// lib/core/services/share_service.dart

import 'package:get/get.dart' hide Response;
import '../constants/api_constants.dart';
import 'api_service.dart';

class ShareService extends GetxService {
  final ApiService _api = Get.find<ApiService>();

  // ==========================================
  // CRÉER UN LIEN DE PARTAGE
  // ==========================================
  Future<Map<String, dynamic>> createShare({
    required String quizId,
    String permission = 'play',
    int? maxUses,
    int? expiresInDays,
    String? sharedToEmail,
  }) async {
    final response = await _api.post(
      ApiConstants.quizShare(quizId),
      data: {
        'permission':      permission,
        'max_uses':        maxUses,
        'expires_in':      expiresInDays,
        'shared_to_email': sharedToEmail,
      },
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur création partage');
  }

  // ==========================================
  // MES PARTAGES
  // ==========================================
  Future<Map<String, dynamic>> getMyShares({
    int page = 1,
    int perPage = 10,
  }) async {
    final response = await _api.get(
      ApiConstants.myShares,
      queryParameters: {
        'page':     page,
        'per_page': perPage,
      },
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur chargement partages');
  }

  // ==========================================
  // QUIZ PARTAGÉS AVEC MOI
  // ==========================================
  Future<Map<String, dynamic>> getSharedWithMe({
    int page = 1,
    int perPage = 10,
  }) async {
    final response = await _api.get(
      ApiConstants.sharedWithMe,
      queryParameters: {
        'page':     page,
        'per_page': perPage,
      },
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur chargement');
  }

  // ==========================================
  // DÉSACTIVER UN PARTAGE
  // ==========================================
  Future<String> deleteShare(String shareCode) async {
    final response = await _api.delete(
      ApiConstants.shareDelete(shareCode),
    );

    if (_api.isSuccess(response)) {
      return _api.getMessage(response) ?? 'Partage désactivé';
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur');
  }

  // ==========================================
  // BIBLIOTHÈQUE PUBLIQUE
  // ==========================================
  Future<Map<String, dynamic>> getLibrary({
    int page = 1,
    int perPage = 12,
    String? search,
    int? categoryId,
    int? subcategoryId,
    String? difficulty,
    String? gameMode,
    String sortBy = 'popular',
  }) async {
    final params = <String, dynamic>{
      'page':     page,
      'per_page': perPage,
      'sort_by':  sortBy,
    };

    if (search != null && search.isNotEmpty) params['search'] = search;
    if (categoryId != null) params['category_id'] = categoryId;
    if (subcategoryId != null) params['subcategory_id'] = subcategoryId;
    if (difficulty != null && difficulty.isNotEmpty) params['difficulty'] = difficulty;
    if (gameMode != null && gameMode.isNotEmpty) params['game_mode'] = gameMode;

    final response = await _api.get(
      ApiConstants.library,
      queryParameters: params,
    );

    if (_api.isSuccess(response)) {
      return _api.extractData(response);
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur bibliothèque');
  }

  // ==========================================
  // QUIZ POPULAIRES
  // ==========================================
  Future<List<dynamic>> getPopular() async {
    final response = await _api.get(ApiConstants.libraryPopular);

    if (_api.isSuccess(response)) {
      return _api.extractData(response) as List;
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur');
  }

  // ==========================================
  // QUIZ RÉCENTS
  // ==========================================
  Future<List<dynamic>> getRecent() async {
    final response = await _api.get(ApiConstants.libraryRecent);

    if (_api.isSuccess(response)) {
      return _api.extractData(response) as List;
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur');
  }

  // ==========================================
  // CATÉGORIES AVEC COMPTEURS
  // ==========================================
  Future<List<dynamic>> getLibraryCategories() async {
    final response = await _api.get(ApiConstants.libraryCategories);

    if (_api.isSuccess(response)) {
      return _api.extractData(response) as List;
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur');
  }
}