// lib/features/auth/views/register_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/validators.dart';
import '../../../shared/widgets/common/na_text_field.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../controllers/auth_controller.dart';
import 'widgets/auth_layout.dart';

class RegisterView extends GetView<AuthController> {
  const RegisterView({super.key});

  @override
  Widget build(BuildContext context) {
    return AuthLayout(
      title: 'Créer un compte',
      subtitle: 'Rejoignez Neurona Arena et créez vos quiz',
      child: _buildForm(context),
    );
  }

  Widget _buildForm(BuildContext context) {
    return Form(
      key: controller.registerFormKey,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // ==========================================
          // NOM
          // ==========================================
          NaTextField(
            controller:      controller.nameController,
            label:           'Nom complet',
            hint:            'Votre nom',
            textInputAction: TextInputAction.next,
            validator:       Validators.name,
            prefixIcon: const Icon(
              Icons.person_outline,
              color: AppColors.textSecondary,
              size: 20,
            ),
          ),
          const SizedBox(height: 20),

          // ==========================================
          // EMAIL
          // ==========================================
          NaTextField(
            controller:      controller.regEmailController,
            label:           'Email',
            hint:            'votre@email.com',
            keyboardType:    TextInputType.emailAddress,
            textInputAction: TextInputAction.next,
            validator:       Validators.email,
            prefixIcon: const Icon(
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
            controller:      controller.regPasswordController,
            label:           'Mot de passe',
            hint:            'Minimum 8 caractères',
            obscureText:     controller.obscurePassword.value,
            textInputAction: TextInputAction.next,
            validator:       Validators.password,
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
          const SizedBox(height: 20),

          // ==========================================
          // CONFIRMATION MOT DE PASSE
          // ==========================================
          Obx(() => NaTextField(
            controller:      controller.regConfirmPasswordController,
            label:           'Confirmer le mot de passe',
            hint:            'Retapez le mot de passe',
            obscureText:     controller.obscureConfirm.value,
            textInputAction: TextInputAction.done,
            validator: (value) => Validators.confirmPassword(
              value,
              controller.regPasswordController.text,
            ),
            onSubmitted: (_) => controller.register(),
            prefixIcon: const Icon(
              Icons.lock_outline,
              color: AppColors.textSecondary,
              size: 20,
            ),
            suffixIcon: IconButton(
              icon: Icon(
                controller.obscureConfirm.value
                    ? Icons.visibility_off_outlined
                    : Icons.visibility_outlined,
                color: AppColors.textSecondary,
                size: 20,
              ),
              onPressed: controller.toggleConfirmVisibility,
            ),
          )),
          const SizedBox(height: 32),

          // ==========================================
          // BOUTON REGISTER
          // ==========================================
          Obx(() => NaButton(
            text:      'Créer mon compte',
            onPressed: controller.register,
            isLoading: controller.isLoading.value,
            icon:      Icons.person_add,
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
          // LIEN RETOUR LOGIN
          // ==========================================
          NaButton(
            text:      'J\'ai déjà un compte',
            onPressed: controller.goToLogin,
            type:      NaButtonType.outline,
            icon:      Icons.login,
          ),
          const SizedBox(height: 16),

          // ==========================================
          // CONDITIONS
          // ==========================================
          Center(
            child: Text(
              'En créant un compte, vous acceptez les conditions\nd\'utilisation de Neurona Arena.',
              style: TextStyle(
                fontSize: 11,
                color: AppColors.textSecondary,
                height: 1.5,
              ),
              textAlign: TextAlign.center,
            ),
          ),
        ],
      ),
    );
  }
}