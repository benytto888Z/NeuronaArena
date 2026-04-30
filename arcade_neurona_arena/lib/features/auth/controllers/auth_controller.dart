// lib/features/auth/controllers/auth_controller.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../core/services/auth_service.dart';
import '../../../core/utils/helpers.dart';

class AuthController extends GetxController {
  final AuthService _authService = Get.find<AuthService>();

  // Form keys
  final loginFormKey    = GlobalKey<FormState>();
  final registerFormKey = GlobalKey<FormState>();

  // Login controllers
  final emailController    = TextEditingController();
  final passwordController = TextEditingController();

  // Register controllers
  final nameController               = TextEditingController();
  final regEmailController           = TextEditingController();
  final regPasswordController        = TextEditingController();
  final regConfirmPasswordController = TextEditingController();

  // States
  final RxBool isLoading       = false.obs;
  final RxBool obscurePassword = true.obs;
  final RxBool obscureConfirm  = true.obs;

  // ==========================================
  // LOGIN
  // ==========================================
  Future<void> login() async {
    if (!loginFormKey.currentState!.validate()) return;

    isLoading.value = true;

    final result = await _authService.login(
      emailController.text.trim(),
      passwordController.text,
    );

    isLoading.value = false;

    if (result['success'] == true) {
      Helpers.showSuccess(result['message']);
      _clearLoginFields();
      Get.offAllNamed(AppRoutes.dashboard);
    } else {
      Helpers.showError(result['message']);
    }
  }

  // ==========================================
  // REGISTER
  // ==========================================
  Future<void> register() async {
    if (!registerFormKey.currentState!.validate()) return;

    isLoading.value = true;

    final result = await _authService.register(
      nameController.text.trim(),
      regEmailController.text.trim(),
      regPasswordController.text,
      regConfirmPasswordController.text,
    );

    isLoading.value = false;

    if (result['success'] == true) {
      Helpers.showSuccess(result['message']);
      _clearRegisterFields();
      Get.offAllNamed(AppRoutes.dashboard);
    } else {
      Helpers.showError(result['message']);
    }
  }

  // ==========================================
  // NAVIGATION
  // ==========================================
  void goToRegister() {
    _clearLoginFields();
    Get.toNamed(AppRoutes.register);
  }

  void goToLogin() {
    _clearRegisterFields();
    Get.back();
  }

  // ==========================================
  // TOGGLE PASSWORD VISIBILITY
  // ==========================================
  void togglePasswordVisibility() =>
      obscurePassword.value = !obscurePassword.value;

  void toggleConfirmVisibility() =>
      obscureConfirm.value = !obscureConfirm.value;

  // ==========================================
  // CLEAR FIELDS
  // ==========================================
  void _clearLoginFields() {
    emailController.clear();
    passwordController.clear();
    obscurePassword.value = true;
  }

  void _clearRegisterFields() {
    nameController.clear();
    regEmailController.clear();
    regPasswordController.clear();
    regConfirmPasswordController.clear();
    obscurePassword.value = true;
    obscureConfirm.value  = true;
  }

  @override
  void onClose() {
    emailController.dispose();
    passwordController.dispose();
    nameController.dispose();
    regEmailController.dispose();
    regPasswordController.dispose();
    regConfirmPasswordController.dispose();
    super.onClose();
  }
}