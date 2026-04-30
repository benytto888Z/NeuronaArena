// lib/features/quiz/views/quiz_create_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/models/category_model.dart';
import '../../../core/utils/responsive.dart';
import '../../../core/utils/validators.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../../../shared/widgets/common/na_dropdown.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/common/na_option_selector.dart';
import '../../../shared/widgets/common/na_switch.dart';
import '../../../shared/widgets/common/na_text_field.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/quiz_form_controller.dart';

class QuizCreateView extends GetView<QuizFormController> {
  const QuizCreateView({super.key});

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        controller.pageTitle,
      currentRoute: AppRoutes.quizCreate,
      body: Obx(() {
        if (controller.isLoading.value) {
          return const NaLoading(message: 'Chargement...');
        }

        return SingleChildScrollView(
          padding: r.pagePaddingAll,
          child: Center(
            child: ConstrainedBox(
              constraints: BoxConstraints(maxWidth: r.maxFormWidth),
              child: Form(
                key: controller.formKey,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // ==========================================
                    // EN-TÊTE
                    // ==========================================
                    _buildFormHeader(r),
                    SizedBox(height: r.spaceLG),

                    // ==========================================
                    // SECTION 1 : INFORMATIONS DE BASE
                    // ==========================================
                    _buildSectionCard(
                      r:       r,
                      title:   'Informations',
                      icon:    Icons.info_outline_rounded,
                      child:   _buildBasicInfoSection(r),
                    ),
                    SizedBox(height: r.spaceMD),

                    // ==========================================
                    // SECTION 2 : CATÉGORIE
                    // ==========================================
                    _buildSectionCard(
                      r:     r,
                      title: 'Catégorie',
                      icon:  Icons.category_rounded,
                      child: _buildCategorySection(r),
                    ),
                    SizedBox(height: r.spaceMD),

                    // ==========================================
                    // SECTION 3 : OPTIONS DU JEU
                    // ==========================================
                    _buildSectionCard(
                      r:     r,
                      title: 'Options du jeu',
                      icon:  Icons.tune_rounded,
                      child: _buildGameOptionsSection(r),
                    ),
                    SizedBox(height: r.spaceMD),

                    // ==========================================
                    // SECTION 4 : VISIBILITÉ
                    // ==========================================
                    _buildSectionCard(
                      r:     r,
                      title: 'Visibilité',
                      icon:  Icons.visibility_rounded,
                      child: _buildVisibilitySection(r),
                    ),
                    SizedBox(height: r.spaceLG),

                    // ==========================================
                    // BOUTONS D'ACTION
                    // ==========================================
                    _buildActionButtons(r),
                    SizedBox(height: r.paddingXXL),
                  ],
                ),
              ),
            ),
          ),
        );
      }),
    );
  }

  // ==========================================
  // EN-TÊTE DU FORMULAIRE
  // ==========================================
  Widget _buildFormHeader(Responsive r) {
    return Obx(() => Container(
      width:   double.infinity,
      padding: EdgeInsets.all(r.paddingLG),
      decoration: BoxDecoration(
        gradient: controller.isEditing.value
            ? AppColors.warningGradient
            : AppColors.primaryGradient,
        borderRadius: BorderRadius.circular(r.radiusXL),
      ),
      child: Row(
        children: [
          Icon(
            controller.isEditing.value
                ? Icons.edit_rounded
                : Icons.add_circle_outline_rounded,
            color: Colors.white,
            size:  r.iconSize(28),
          ),
          SizedBox(width: r.spaceMD),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  controller.pageTitle,
                  style: TextStyle(
                    fontSize:   r.fontXL,
                    fontWeight: FontWeight.w800,
                    color:      Colors.white,
                  ),
                ),
                SizedBox(height: r.spaceXS),
                Text(
                  controller.isEditing.value
                      ? 'Modifiez les informations du quiz'
                      : 'Remplissez les informations pour créer votre quiz',
                  style: TextStyle(
                    fontSize: r.fontSM,
                    color:    Colors.white.withOpacity(0.85),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    ));
  }

  // ==========================================
  // SECTION CARD WRAPPER
  // ==========================================
  Widget _buildSectionCard({
    required Responsive r,
    required String title,
    required IconData icon,
    required Widget child,
  }) {
    return Container(
      width: double.infinity,
      padding: EdgeInsets.all(r.cardPadding),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.cardRadius),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Section title
          Row(
            children: [
              Icon(icon, size: r.iconSize(20), color: AppColors.primary),
              SizedBox(width: r.spaceSM),
              Text(
                title,
                style: TextStyle(
                  fontSize:   r.fontLG,
                  fontWeight: FontWeight.w700,
                  color:      AppColors.textPrimary,
                ),
              ),
            ],
          ),
          SizedBox(height: r.spaceMD),
          child,
        ],
      ),
    );
  }

  // ==========================================
  // SECTION 1 : INFORMATIONS DE BASE
  // ==========================================
  Widget _buildBasicInfoSection(Responsive r) {
    return Column(
      children: [
        // Titre
        NaTextField(
          controller: controller.titleController,
          label:      'Titre du quiz *',
          hint:       'Ex: Quiz Football Champions League',
          validator:  Validators.quizTitle,
          prefixIcon: const Icon(Icons.title_rounded),
        ),
        SizedBox(height: r.spaceMD),

        // Description
        NaTextField(
          controller:      controller.descriptionController,
          label:           'Description (optionnel)',
          hint:            'Décrivez brièvement votre quiz...',
          maxLines:        3,
          textInputAction: TextInputAction.newline,
          keyboardType:    TextInputType.multiline,
          prefixIcon:      const Icon(Icons.description_outlined),
        ),
      ],
    );
  }

  // ==========================================
  // SECTION 2 : CATÉGORIE
  // ==========================================
  Widget _buildCategorySection(Responsive r) {
    return Obx(() {
      if (controller.isLoadingCategories.value) {
        return Center(
          child: Padding(
            padding: EdgeInsets.all(r.paddingLG),
            child: NaLoading.inline(Get.context!),
          ),
        );
      }

      return Column(
        children: [
          // Catégorie principale
          NaDropdown<CategoryModel>(
            label: 'Catégorie',
            value: controller.selectedCategory.value,
            hint:  'Sélectionnez une catégorie',
            prefixIcon: const Icon(Icons.category_rounded),
            items: controller.categories.map((cat) {
              return DropdownMenuItem<CategoryModel>(
                value: cat,
                child: Row(
                  children: [
                    if (cat.icon != null) ...[
                      Text(
                        cat.icon!,
                        style: TextStyle(fontSize: r.fontSize(18)),
                      ),
                      SizedBox(width: r.spaceSM),
                    ],
                    Flexible(
                      child: Text(
                        cat.name,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    if (cat.quizCount > 0) ...[
                      SizedBox(width: r.spaceXS),
                      Container(
                        padding: EdgeInsets.symmetric(
                          horizontal: r.paddingXS + 2,
                          vertical:   r.paddingXS,
                        ),
                        decoration: BoxDecoration(
                          color:        AppColors.primary.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(r.radiusSM),
                        ),
                        child: Text(
                          '${cat.quizCount}',
                          style: TextStyle(
                            fontSize:   r.fontXS,
                            color:      AppColors.primary,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                    ],
                  ],
                ),
              );
            }).toList(),
            onChanged: controller.onCategoryChanged,
          ),
          SizedBox(height: r.spaceMD),

          // Sous-catégorie
          if (controller.subcategories.isNotEmpty)
            NaDropdown<CategoryModel>(
              label: 'Sous-catégorie',
              value: controller.selectedSubcategory.value,
              hint:  'Sélectionnez une sous-catégorie (optionnel)',
              prefixIcon: const Icon(Icons.subdirectory_arrow_right_rounded),
              items: controller.subcategories.map((sub) {
                return DropdownMenuItem<CategoryModel>(
                  value: sub,
                  child: Row(
                    children: [
                      if (sub.icon != null) ...[
                        Text(
                          sub.icon!,
                          style: TextStyle(fontSize: r.fontSize(16)),
                        ),
                        SizedBox(width: r.spaceSM),
                      ],
                      Flexible(
                        child: Text(
                          sub.name,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ],
                  ),
                );
              }).toList(),
              onChanged: controller.onSubcategoryChanged,
            ),

          // Message si pas de catégorie
          if (controller.selectedCategory.value == null)
            Padding(
              padding: EdgeInsets.only(top: r.spaceSM),
              child: Row(
                children: [
                  Icon(
                    Icons.info_outline,
                    size:  r.iconSize(14),
                    color: AppColors.textSecondary,
                  ),
                  SizedBox(width: r.spaceXS),
                  Flexible(
                    child: Text(
                      'Sans catégorie = Culture Générale',
                      style: TextStyle(
                        fontSize:  r.fontXS,
                        color:     AppColors.textSecondary,
                        fontStyle: FontStyle.italic,
                      ),
                    ),
                  ),
                ],
              ),
            ),
        ],
      );
    });
  }

  // ==========================================
  // SECTION 3 : OPTIONS DU JEU
  // ==========================================
  Widget _buildGameOptionsSection(Responsive r) {
    return Obx(() => Column(
      children: [
        // Langue
        NaOptionSelector(
          label:         'Langue',
          icon:          Icons.language_rounded,
          options:       controller.languages,
          selectedValue: controller.selectedLanguage.value,
          onChanged:     (v) => controller.selectedLanguage.value = v,
        ),
        SizedBox(height: r.spaceLG),

        // Difficulté
        NaOptionSelector(
          label:         'Difficulté',
          icon:          Icons.speed_rounded,
          options:       controller.difficulties,
          selectedValue: controller.selectedDifficulty.value,
          onChanged:     (v) => controller.selectedDifficulty.value = v,
        ),
        SizedBox(height: r.spaceLG),

        // Mode de jeu
        NaOptionSelector(
          label:         'Mode de jeu',
          icon:          Icons.people_rounded,
          options:       controller.gameModes,
          selectedValue: controller.selectedGameMode.value,
          onChanged:     (v) => controller.selectedGameMode.value = v,
        ),
      ],
    ));
  }

  // ==========================================
  // SECTION 4 : VISIBILITÉ
  // ==========================================
  Widget _buildVisibilitySection(Responsive r) {
    return Obx(() => Column(
      children: [
        NaSwitch(
          label:    'Quiz public',
          subtitle: 'Visible dans la bibliothèque par tous les utilisateurs',
          icon:     Icons.public_rounded,
          value:    controller.isPublic.value,
          onChanged: (v) => controller.isPublic.value = v,
        ),
      ],
    ));
  }

  // ==========================================
  // BOUTONS D'ACTION
  // ==========================================
  Widget _buildActionButtons(Responsive r) {
    return Obx(() {
      if (r.isMobilePhone) {
        return Column(
          children: [
            NaButton(
              text:      controller.isEditing.value
                  ? 'Enregistrer les modifications'
                  : 'Créer le quiz',
              onPressed: controller.saveQuiz,
              isLoading: controller.isSaving.value,
              icon:      controller.isEditing.value
                  ? Icons.save_rounded
                  : Icons.add_circle_rounded,
            ),
            SizedBox(height: r.spaceSM),
            NaButton(
              text:      'Annuler',
              onPressed: () => Get.back(),
              type:      NaButtonType.outline,
            ),
          ],
        );
      }

      // Desktop/Tablette : boutons côte à côte
      return Row(
        children: [
          SizedBox(
            width: r.scale(160),
            child: NaButton(
              text:       'Annuler',
              onPressed:  () => Get.back(),
              type:       NaButtonType.outline,
              isFullWidth: false,
            ),
          ),
          SizedBox(width: r.spaceMD),
          Expanded(
            child: NaButton(
              text:      controller.isEditing.value
                  ? 'Enregistrer les modifications'
                  : 'Créer le quiz',
              onPressed: controller.saveQuiz,
              isLoading: controller.isSaving.value,
              icon:      controller.isEditing.value
                  ? Icons.save_rounded
                  : Icons.add_circle_rounded,
            ),
          ),
        ],
      );
    });
  }
}