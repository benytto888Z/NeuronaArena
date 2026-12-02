// lib/features/auth/views/login_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/validators.dart';
import '../../../shared/widgets/common/na_text_field.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../controllers/auth_controller.dart';
import 'widgets/auth_layout.dart';

class LoginView extends GetView<AuthController> {
  const LoginView({super.key});

  @override
  Widget build(BuildContext context) {
    return AuthLayout(
      title: 'Connexion',
      subtitle: 'Connectez-vous pour gérer vos quiz',
      child: _buildForm(context),
    );
  }

  Widget _buildForm(BuildContext context) {
    return Form(
      key: controller.loginFormKey,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // ==========================================
          // EMAIL
          // ==========================================
          NaTextField(
            controller:      controller.emailController,
            label:           'Email',
            hint:            'votre@email.com',
            keyboardType:    TextInputType.emailAddress,
            textInputAction: TextInputAction.next,
            validator:       Validators.email,
            prefixIcon:      const Icon(
              Icons.email_outlined,
              color: AppColors.textSecondary,
              size: 20,
            ),
          ),
          const SizedBox(height: 20),

          // ==========================================
          // MOT DE PASSE
          // ==========================================
          Obx(() => NaTextField(
            controller:      controller.passwordController,
            label:           'Mot de passe',
            hint:            '••••••••',
            obscureText:     controller.obscurePassword.value,
            textInputAction: TextInputAction.done,
            validator:       Validators.password,
            onSubmitted:     (_) => controller.login(),
            prefixIcon: const Icon(
              Icons.lock_outline,
              color: AppColors.textSecondary,
              size: 20,
            ),
            suffixIcon: IconButton(
              icon: Icon(
                controller.obscurePassword.value
                    ? Icons.visibility_off_outlined
                    : Icons.visibility_outlined,
                color: AppColors.textSecondary,
                size: 20,
              ),
              onPressed: controller.togglePasswordVisibility,
            ),
          )),
          const SizedBox(height: 32),

          // ==========================================
          // BOUTON LOGIN
          // ==========================================
          Obx(() => NaButton(
            text:      'Se connecter',
            onPressed: controller.login,
            isLoading: controller.isLoading.value,
            icon:      Icons.login,
          )),
          const SizedBox(height: 24),

          // ==========================================
          // DIVIDER
          // ==========================================
          Row(
            children: [
              const Expanded(child: Divider(color: AppColors.border)),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: Text(
                  'OU',
                  style: TextStyle(
                    fontSize: 12,
                    color: AppColors.textSecondary,
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ),
              const Expanded(child: Divider(color: AppColors.border)),
            ],
          ),
          const SizedBox(height: 24),

          // ==========================================
          // LIEN INSCRIPTION
          // ==========================================
          NaButton(
            text:      'Créer un compte',
            onPressed: controller.goToRegister,
            type:      NaButtonType.outline,
            icon:      Icons.person_add_outlined,
          ),
          const SizedBox(height: 24),

          // ==========================================
          // INFO
          // ==========================================
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.infoLight,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(
                color: AppColors.info.withOpacity(0.2),
              ),
            ),
            child: Row(
              children: [
                Icon(
                  Icons.info_outline,
                  color: AppColors.info,
                  size: 20,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    'Créez des quiz, générez-les avec l\'IA et jouez avec le hardware Neurona Arena !',
                    style: TextStyle(
                      fontSize: 12,
                      color: AppColors.info,
                      height: 1.4,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}