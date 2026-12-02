// lib/core/models/user_model.dart

import 'dart:convert';

class UserModel {
  final int id;
  final String name;
  final String email;
  final String role;
  final bool isSuperAdmin;
  final bool isActive;
  final String? avatar;
  final String? lastLoginAt;
  final String createdAt;

  UserModel({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
    this.isSuperAdmin = false,
    this.isActive = true,
    this.avatar,
    this.lastLoginAt,
    required this.createdAt,
  });

  // ==========================================
  // HELPER : Convertir n'importe quoi en bool
  // Laravel peut renvoyer : true, false, 1, 0, "1", "0"
  // ==========================================
  static bool _toBool(dynamic value) {
    if (value == null) return false;
    if (value is bool) return value;
    if (value is int) return value == 1;
    if (value is String) return value == '1' || value.toLowerCase() == 'true';
    return false;
  }

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id:           json['id'] ?? 0,
      name:         json['name'] ?? '',
      email:        json['email'] ?? '',
      role:         json['role'] ?? 'user',
      isSuperAdmin: _toBool(json['is_superadmin']) || json['role'] == 'superadmin',
      isActive:     _toBool(json['is_active']),
      avatar:       json['avatar'],
      lastLoginAt:  json['last_login_at'],
      createdAt:    json['created_at']?.toString() ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id':            id,
      'name':          name,
      'email':         email,
      'role':          role,
      'is_superadmin': isSuperAdmin,
      'is_active':     isActive,
      'avatar':        avatar,
      'last_login_at': lastLoginAt,
      'created_at':    createdAt,
    };
  }

  String toJsonString() => jsonEncode(toJson());

  factory UserModel.fromJsonString(String jsonString) {
    return UserModel.fromJson(jsonDecode(jsonString));
  }

  UserModel copyWith({
    String? name,
    String? email,
    String? avatar,
  }) {
    return UserModel(
      id:           id,
      name:         name ?? this.name,
      email:        email ?? this.email,
      role:         role,
      isSuperAdmin: isSuperAdmin,
      isActive:     isActive,
      avatar:       avatar ?? this.avatar,
      lastLoginAt:  lastLoginAt,
      createdAt:    createdAt,
    );
  }
}