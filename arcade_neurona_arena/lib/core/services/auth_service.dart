// lib/core/services/auth_service.dart

import 'dart:convert';
import 'package:dio/dio.dart';
import 'package:get/get.dart' hide Response;
import '../constants/api_constants.dart';
import '../models/user_model.dart';
import 'api_service.dart';
import 'storage_service.dart';

class AuthService extends GetxService {
  final Rx<UserModel?> currentUser = Rx<UserModel?>(null);
  final RxBool isLoggedIn    = false.obs;
  final RxBool isLoading     = false.obs;
  final RxBool isSuperAdmin  = false.obs;

  ApiService get _api => Get.find<ApiService>();
  StorageService get _storage => Get.find<StorageService>();

  @override
  void onInit() {
    super.onInit();
    _loadSavedUser();
  }

  // ==========================================
  // CHARGER UTILISATEUR SAUVEGARDÉ
  // ==========================================
  void _loadSavedUser() {
    final userJson = _storage.getUser();
    final token = _storage.getToken();

    if (userJson != null && token != null && token.isNotEmpty) {
      try {
        currentUser.value = UserModel.fromJsonString(userJson);
        isLoggedIn.value  = true;
        isSuperAdmin.value = currentUser.value?.isSuperAdmin ?? false;
      } catch (e) {
        _clearAuth();
      }
    }
  }

  // ==========================================
  // LOGIN
  // ==========================================
  Future<Map<String, dynamic>> login(
      String email,
      String password,
      ) async {
    isLoading.value = true;

    try {
      final response = await _api.post(
        ApiConstants.login,
        data: {
          'email':    email,
          'password': password,
        },
      );

      final data = response.data;

      if (data['success'] == true) {
        final userData = data['data']['user'];
        final token    = data['data']['token'];

        // Sauvegarder
        final user = UserModel.fromJson(userData);
        await _storage.saveToken(token);
        await _storage.saveUser(user.toJsonString());

        // Mettre à jour l'état
        currentUser.value  = user;
        isLoggedIn.value   = true;
        isSuperAdmin.value = user.isSuperAdmin;

        return {
          'success': true,
          'message': data['message'] ?? 'Connexion réussie !',
          'user':    user,
        };
      }

      return {
        'success': false,
        'message': data['message'] ?? 'Identifiants incorrects.',
      };
    } on DioException catch (e) {
      return {
        'success': false,
        'message': e.message ?? 'Erreur de connexion.',
      };
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // REGISTER
  // ==========================================
  Future<Map<String, dynamic>> register(
      String name,
      String email,
      String password,
      String passwordConfirmation,
      ) async {
    isLoading.value = true;

    try {
      final response = await _api.post(
        ApiConstants.register,
        data: {
          'name':                  name,
          'email':                 email,
          'password':              password,
          'password_confirmation': passwordConfirmation,
        },
      );

      final data = response.data;

      if (data['success'] == true) {
        final userData = data['data']['user'];
        final token    = data['data']['token'];

        final user = UserModel.fromJson(userData);
        await _storage.saveToken(token);
        await _storage.saveUser(user.toJsonString());

        currentUser.value  = user;
        isLoggedIn.value   = true;
        isSuperAdmin.value = user.isSuperAdmin;

        return {
          'success': true,
          'message': data['message'] ?? 'Compte créé avec succès !',
          'user':    user,
        };
      }

      return {
        'success': false,
        'message': data['message'] ?? 'Erreur lors de l\'inscription.',
      };
    } on DioException catch (e) {
      String errorMsg = e.message ?? 'Erreur de connexion.';

      // Gérer les erreurs de validation Laravel
      if (e.response?.data is Map && e.response?.data['errors'] != null) {
        final errors = e.response!.data['errors'] as Map<String, dynamic>;
        errorMsg = errors.values
            .map((v) => v is List ? v.first : v.toString())
            .join('\n');
      }

      return {
        'success': false,
        'message': errorMsg,
      };
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // LOGOUT
  // ==========================================
  Future<void> logout() async {
    try {
      await _api.post(ApiConstants.logout);
    } catch (_) {
      // Ignorer les erreurs de logout
    } finally {
      _clearAuth();
    }
  }

  // ==========================================
  // RÉCUPÉRER LE PROFIL ACTUEL
  // ==========================================
  Future<Map<String, dynamic>> fetchProfile() async {
    try {
      final response = await _api.get(ApiConstants.user);
      final data = response.data;

      if (data['success'] == true) {
        final userData = data['data']['user'];
        final user = UserModel.fromJson(userData);

        currentUser.value = user;
        await _storage.saveUser(user.toJsonString());

        return {
          'success': true,
          'user':    user,
          'stats':   data['data']['stats'],
        };
      }

      return {'success': false, 'message': 'Erreur profil.'};
    } on DioException catch (e) {
      return {
        'success': false,
        'message': e.message ?? 'Erreur.',
      };
    }
  }

  // ==========================================
  // METTRE À JOUR LE PROFIL
  // ==========================================
  Future<Map<String, dynamic>> updateProfile({
    String? name,
    String? password,
    String? passwordConfirmation,
  }) async {
    isLoading.value = true;

    try {
      final Map<String, dynamic> data = {};
      if (name != null) data['name'] = name;
      if (password != null) {
        data['password']              = password;
        data['password_confirmation'] = passwordConfirmation;
      }

      final response = await _api.put(
        ApiConstants.profile,
        data: data,
      );

      final resData = response.data;

      if (resData['success'] == true) {
        final user = UserModel.fromJson(resData['data']['user']);
        currentUser.value = user;
        await _storage.saveUser(user.toJsonString());

        return {
          'success': true,
          'message': resData['message'] ?? 'Profil mis à jour.',
        };
      }

      return {
        'success': false,
        'message': resData['message'] ?? 'Erreur.',
      };
    } on DioException catch (e) {
      return {
        'success': false,
        'message': e.message ?? 'Erreur.',
      };
    } finally {
      isLoading.value = false;
    }
  }

  // ==========================================
  // VÉRIFIER SI L'UTILISATEUR EST CONNECTÉ
  // ==========================================
  Future<bool> checkAuth() async {
    if (!_storage.isLoggedIn) {
      _clearAuth();
      return false;
    }

    try {
      final response = await _api.get(ApiConstants.user);
      if (response.data['success'] == true) {
        final user = UserModel.fromJson(response.data['data']['user']);
        currentUser.value  = user;
        isLoggedIn.value   = true;
        isSuperAdmin.value = user.isSuperAdmin;
        await _storage.saveUser(user.toJsonString());
        return true;
      }
    } catch (_) {
      // Token invalide
    }

    _clearAuth();
    return false;
  }

  // ==========================================
  // VIDER L'AUTHENTIFICATION
  // ==========================================
  void _clearAuth() {
    currentUser.value  = null;
    isLoggedIn.value   = false;
    isSuperAdmin.value = false;
    _storage.clearAll();
  }

  // ==========================================
  // GETTERS
  // ==========================================
  String get userName  => currentUser.value?.name ?? '';
  String get userEmail => currentUser.value?.email ?? '';
  String get userRole  => currentUser.value?.role ?? 'user';
  int get userId       => currentUser.value?.id ?? 0;
}