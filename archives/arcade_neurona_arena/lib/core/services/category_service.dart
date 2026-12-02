// lib/core/services/category_service.dart

import 'package:get/get.dart' hide Response;
import '../constants/api_constants.dart';
import '../models/category_model.dart';
import 'api_service.dart';

class CategoryService extends GetxService {
  final ApiService _api = Get.find<ApiService>();

  // ==========================================
  // TOUTES LES CATÉGORIES (avec enfants)
  // ==========================================
  Future<List<CategoryModel>> getCategories() async {
    final response = await _api.get(ApiConstants.categories);

    if (_api.isSuccess(response)) {
      final data = _api.extractData(response);
      return (data as List)
          .map((c) => CategoryModel.fromJson(c as Map<String, dynamic>))
          .toList();
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur catégories');
  }

  // ==========================================
  // SOUS-CATÉGORIES D'UNE CATÉGORIE
  // ==========================================
  Future<List<CategoryModel>> getSubcategories(int categoryId) async {
    final response = await _api.get(
      ApiConstants.subcategories(categoryId),
    );

    if (_api.isSuccess(response)) {
      final data = _api.extractData(response);
      return (data as List)
          .map((c) => CategoryModel.fromJson(c as Map<String, dynamic>))
          .toList();
    }

    throw Exception(_api.getMessage(response) ?? 'Erreur sous-catégories');
  }
}