// lib/core/models/category_model.dart

class CategoryModel {
  final int id;
  final String name;
  final String slug;
  final String? icon;
  final String? color;
  final String? description;
  final int? parentId;
  final int quizCount;
  final List<CategoryModel> children;

  CategoryModel({
    required this.id,
    required this.name,
    required this.slug,
    this.icon,
    this.color,
    this.description,
    this.parentId,
    this.quizCount = 0,
    this.children = const [],
  });

  static int _toInt(dynamic value) {
    if (value == null) return 0;
    if (value is int) return value;
    if (value is double) return value.toInt();
    if (value is String) return int.tryParse(value) ?? 0;
    return 0;
  }

  factory CategoryModel.fromJson(Map<String, dynamic> json) {
    return CategoryModel(
      id:          _toInt(json['id']),
      name:        json['name']?.toString() ?? '',
      slug:        json['slug']?.toString() ?? '',
      icon:        json['icon']?.toString(),
      color:       json['color']?.toString(),
      description: json['description']?.toString(),
      parentId:    json['parent_id'] != null ? _toInt(json['parent_id']) : null,
      quizCount:   _toInt(json['quiz_count']),
      children:    json['children'] != null
          ? (json['children'] as List)
          .map((c) => CategoryModel.fromJson(c as Map<String, dynamic>))
          .toList()
          : [],
    );
  }

  bool get isRoot => parentId == null;
  bool get hasChildren => children.isNotEmpty;
}