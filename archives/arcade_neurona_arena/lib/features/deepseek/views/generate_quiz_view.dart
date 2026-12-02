// lib/features/deepseek/views/generate_quiz_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/models/category_model.dart';
import '../../../core/utils/responsive.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../../../shared/widgets/common/na_dropdown.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/common/na_option_selector.dart';
import '../../../shared/widgets/common/na_switch.dart';
import '../../../shared/widgets/common/na_text_field.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/deepseek_controller.dart';

class GenerateQuizView extends GetView<DeepSeekController> {
  const GenerateQuizView({super.key});

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        'Générer avec IA',
      currentRoute: AppRoutes.generateQuiz,
      body: Obx(() {
        // Afficher le résultat si quiz généré
        if (controller.generatedQuiz.value != null) {
          return _buildResultView(r);
        }

        // Afficher la progression si en cours
        if (controller.isGenerating.value) {
          return _buildGeneratingView(r);
        }

        // Formulaire de configuration
        return _buildConfigForm(r);
      }),
    );
  }

  // ==========================================
  // FORMULAIRE DE CONFIGURATION
  // ==========================================
  Widget _buildConfigForm(Responsive r) {
    return SingleChildScrollView(
      padding: r.pagePaddingAll,
      child: Center(
        child: ConstrainedBox(
          constraints: BoxConstraints(maxWidth: r.maxFormWidth),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              _buildHeader(r),
              SizedBox(height: r.spaceLG),

              // API Status
              _buildApiStatus(r),
              SizedBox(height: r.spaceMD),

              // Thème
              _buildThemeSection(r),
              SizedBox(height: r.spaceMD),

              // Options du jeu
              _buildGameOptions(r),
              SizedBox(height: r.spaceMD),

              // Titre personnalisé
              _buildTitleSection(r),
              SizedBox(height: r.spaceMD),

              // Prévisualisation
              _buildPreviewSection(r),
              SizedBox(height: r.spaceLG),

              // Bouton générer
              _buildGenerateButton(r),
              SizedBox(height: r.paddingXXL),
            ],
          ),
        ),
      ),
    );
  }

  // ==========================================
  // HEADER
  // ==========================================
  Widget _buildHeader(Responsive r) {
    return Container(
      width:   double.infinity,
      padding: EdgeInsets.all(r.paddingLG),
      decoration: BoxDecoration(
        gradient: AppColors.primaryGradient,
        borderRadius: BorderRadius.circular(r.radiusXL),
      ),
      child: Row(
        children: [
          Icon(Icons.auto_awesome, color: Colors.white, size: r.iconSize(32)),
          SizedBox(width: r.spaceMD),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Génération par IA',
                  style: TextStyle(
                    fontSize:   r.fontH3,
                    fontWeight: FontWeight.w800,
                    color:      Colors.white,
                  ),
                ),
                SizedBox(height: r.spaceXS),
                Text(
                  'DeepSeek génère automatiquement 4 rounds de questions',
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
    );
  }

  // ==========================================
  // API STATUS
  // ==========================================
  Widget _buildApiStatus(Responsive r) {
    return Obx(() {
      final connected = controller.apiConnected.value;
      final testing   = controller.isTesting.value;

      return Container(
        padding: EdgeInsets.all(r.paddingSM + 4),
        decoration: BoxDecoration(
          color: connected
              ? AppColors.successLight
              : AppColors.errorLight,
          borderRadius: BorderRadius.circular(r.radiusMD),
          border: Border.all(
            color: (connected ? AppColors.success : AppColors.error)
                .withOpacity(0.3),
          ),
        ),
        child: Row(
          children: [
            if (testing)
              SizedBox(
                width: r.iconSize(18), height: r.iconSize(18),
                child: const CircularProgressIndicator(strokeWidth: 2),
              )
            else
              Icon(
                connected ? Icons.check_circle : Icons.error_outline,
                size:  r.iconSize(20),
                color: connected ? AppColors.success : AppColors.error,
              ),
            SizedBox(width: r.spaceSM),
            Expanded(
              child: Text(
                connected
                    ? 'API DeepSeek connectée'
                    : 'API DeepSeek non disponible',
                style: TextStyle(
                  fontSize:   r.fontSM,
                  fontWeight: FontWeight.w600,
                  color:      connected ? AppColors.success : AppColors.error,
                ),
              ),
            ),
            InkWell(
              onTap: controller.retestConnection,
              child: Icon(
                Icons.refresh,
                size:  r.iconSize(18),
                color: connected ? AppColors.success : AppColors.error,
              ),
            ),
          ],
        ),
      );
    });
  }

  // ==========================================
  // THÈME
  // ==========================================
  Widget _buildThemeSection(Responsive r) {
    return _sectionCard(
      r:     r,
      title: 'Thème',
      icon:  Icons.topic_rounded,
      child: Obx(() => Column(
        children: [
          NaSwitch(
            label:    'Thème personnalisé',
            subtitle: 'Entrez votre propre thème au lieu d\'une catégorie',
            icon:     Icons.edit_rounded,
            value:    controller.useCustomTopic.value,
            onChanged: controller.toggleCustomTopic,
          ),
          SizedBox(height: r.spaceMD),

          if (controller.useCustomTopic.value)
            NaTextField(
              controller: controller.customTopicController,
              label:      'Thème personnalisé *',
              hint:       'Ex: Les présidents français, La cuisine japonaise...',
              prefixIcon: const Icon(Icons.topic_rounded),
            )
          else ...[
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
                        Text(cat.icon!, style: TextStyle(fontSize: r.fontSize(18))),
                        SizedBox(width: r.spaceSM),
                      ],
                      Flexible(child: Text(cat.name, overflow: TextOverflow.ellipsis)),
                    ],
                  ),
                );
              }).toList(),
              onChanged: controller.onCategoryChanged,
            ),
            if (controller.subcategories.isNotEmpty) ...[
              SizedBox(height: r.spaceMD),
              NaDropdown<CategoryModel>(
                label: 'Sous-catégorie (optionnel)',
                value: controller.selectedSubcategory.value,
                hint:  'Préciser le thème',
                prefixIcon: const Icon(Icons.subdirectory_arrow_right),
                items: controller.subcategories.map((sub) {
                  return DropdownMenuItem<CategoryModel>(
                    value: sub,
                    child: Text(sub.name),
                  );
                }).toList(),
                onChanged: controller.onSubcategoryChanged,
              ),
            ],
          ],
        ],
      )),
    );
  }

  // ==========================================
  // OPTIONS DU JEU
  // ==========================================
  Widget _buildGameOptions(Responsive r) {
    return _sectionCard(
      r:     r,
      title: 'Options du jeu',
      icon:  Icons.tune_rounded,
      child: Obx(() => Column(
        children: [
          NaOptionSelector(
            label:         'Mode de jeu',
            icon:          Icons.people_rounded,
            options:       controller.gameModes,
            selectedValue: controller.selectedGameMode.value,
            onChanged:     (v) => controller.selectedGameMode.value = v,
          ),
          SizedBox(height: r.spaceLG),
          NaOptionSelector(
            label:         'Langue',
            icon:          Icons.language_rounded,
            options:       controller.languages,
            selectedValue: controller.selectedLanguage.value,
            onChanged:     (v) => controller.selectedLanguage.value = v,
          ),
          SizedBox(height: r.spaceLG),
          NaOptionSelector(
            label:         'Difficulté',
            icon:          Icons.speed_rounded,
            options:       controller.difficulties,
            selectedValue: controller.selectedDifficulty.value,
            onChanged:     (v) => controller.selectedDifficulty.value = v,
          ),
        ],
      )),
    );
  }

  // ==========================================
  // TITRE
  // ==========================================
  Widget _buildTitleSection(Responsive r) {
    return _sectionCard(
      r:     r,
      title: 'Titre (optionnel)',
      icon:  Icons.title_rounded,
      child: NaTextField(
        controller: controller.titleController,
        label:      'Titre du quiz',
        hint:       'Laissez vide pour un titre auto-généré',
        prefixIcon: const Icon(Icons.title),
      ),
    );
  }

  // ==========================================
  // PRÉVISUALISATION
  // ==========================================
  Widget _buildPreviewSection(Responsive r) {
    return Column(
      children: [
        SizedBox(
          width: double.infinity,
          child: NaButton(
            text:      'Prévisualiser la configuration',
            onPressed: controller.previewGeneration,
            type:      NaButtonType.outline,
            icon:      Icons.preview_rounded,
            size:      NaButtonSize.small,
          ),
        ),
        Obx(() {
          final preview = controller.previewData.value;
          if (preview == null) return const SizedBox.shrink();

          return Container(
            width:   double.infinity,
            margin:  EdgeInsets.only(top: r.spaceMD),
            padding: EdgeInsets.all(r.paddingMD),
            decoration: BoxDecoration(
              color:        AppColors.infoLight,
              borderRadius: BorderRadius.circular(r.radiusMD),
              border: Border.all(color: AppColors.info.withOpacity(0.2)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _previewRow(r, 'Thème', preview['topic'] ?? ''),
                _previewRow(r, 'Mode', preview['game_mode'] ?? ''),
                _previewRow(r, 'Total', '${preview['total'] ?? 0} questions'),
                SizedBox(height: r.spaceSM),
                if (preview['rounds'] != null)
                  ...((preview['rounds'] as List).map((round) {
                    return _previewRow(
                      r,
                      'Round ${round['round']}',
                      '${round['name']} (${round['count']} questions)',
                    );
                  })),
              ],
            ),
          );
        }),
      ],
    );
  }

  Widget _previewRow(Responsive r, String label, String value) {
    return Padding(
      padding: EdgeInsets.only(bottom: r.spaceXS),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: r.scale(80),
            child: Text(
              label,
              style: TextStyle(
                fontSize:   r.fontXS,
                fontWeight: FontWeight.w700,
                color:      AppColors.info,
              ),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: TextStyle(fontSize: r.fontXS, color: AppColors.info),
            ),
          ),
        ],
      ),
    );
  }

  // ==========================================
  // BOUTON GÉNÉRER
  // ==========================================
  Widget _buildGenerateButton(Responsive r) {
    return Obx(() => NaButton(
      text: controller.apiConnected.value
          ? '🚀 Générer le quiz avec DeepSeek'
          : 'API non connectée',
      onPressed: controller.apiConnected.value
          ? controller.generateQuiz
          : null,
      icon: Icons.auto_awesome,
      size: NaButtonSize.large,
    ));
  }

  // ==========================================
  // VUE GÉNÉRATION EN COURS
  // ==========================================
  Widget _buildGeneratingView(Responsive r) {
    return Center(
      child: Padding(
        padding: EdgeInsets.all(r.paddingXL),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // Animation
            Container(
              width:  r.iconSize(120),
              height: r.iconSize(120),
              decoration: BoxDecoration(
                color:        AppColors.primary.withOpacity(0.1),
                borderRadius: BorderRadius.circular(r.radiusXXL),
              ),
              child: Icon(
                Icons.auto_awesome,
                size:  r.iconSize(60),
                color: AppColors.primary,
              ),
            ),
            SizedBox(height: r.spaceLG),

            Text(
              'Génération en cours...',
              style: TextStyle(
                fontSize:   r.fontH3,
                fontWeight: FontWeight.w800,
                color:      AppColors.textPrimary,
              ),
            ),
            SizedBox(height: r.spaceMD),

            // Status
            Obx(() => Text(
              controller.generationStatus.value,
              style: TextStyle(
                fontSize: r.fontMD,
                color:    AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            )),
            SizedBox(height: r.spaceLG),

            // Progress bar
            SizedBox(
              width: r.scale(400),
              child: Obx(() => Column(
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(r.radiusSM),
                    child: LinearProgressIndicator(
                      value:           controller.generationProgress.value,
                      minHeight:       r.isMobilePhone ? 6 : 8,
                      backgroundColor: AppColors.border,
                      valueColor:      const AlwaysStoppedAnimation<Color>(
                        AppColors.primary,
                      ),
                    ),
                  ),
                  SizedBox(height: r.spaceSM),
                  Text(
                    '${(controller.generationProgress.value * 100).toInt()}%',
                    style: TextStyle(
                      fontSize:   r.fontSM,
                      fontWeight: FontWeight.w700,
                      color:      AppColors.primary,
                    ),
                  ),
                ],
              )),
            ),
            SizedBox(height: r.spaceLG),

            Text(
              'DeepSeek génère les questions round par round.\nCela peut prendre 30 à 90 secondes.',
              style: TextStyle(
                fontSize: r.fontXS,
                color:    AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }

  // ==========================================
  // VUE RÉSULTAT
  // ==========================================
  Widget _buildResultView(Responsive r) {
    return Center(
      child: SingleChildScrollView(
        padding: EdgeInsets.all(r.paddingXL),
        child: ConstrainedBox(
          constraints: BoxConstraints(maxWidth: r.maxFormWidth),
          child: Obx(() {
            final data    = controller.generatedQuiz.value!;
            final quizData = data['quiz'] ?? {};
            final quizId   = quizData['quiz_id'] ?? data['quiz_id'] ?? '';
            final title    = quizData['title'] ?? data['title'] ?? '';
            final total    = quizData['questions_count'] ?? data['total_questions'] ?? 0;

            return Column(
              children: [
                // Icône succès
                Container(
                  width:  r.iconSize(100),
                  height: r.iconSize(100),
                  decoration: BoxDecoration(
                    color: AppColors.success.withOpacity(0.1),
                    shape: BoxShape.circle,
                  ),
                  child: Icon(
                    Icons.check_circle,
                    size:  r.iconSize(60),
                    color: AppColors.success,
                  ),
                ),
                SizedBox(height: r.spaceLG),

                Text(
                  'Quiz généré avec succès !',
                  style: TextStyle(
                    fontSize:   r.fontH3,
                    fontWeight: FontWeight.w800,
                    color:      AppColors.success,
                  ),
                  textAlign: TextAlign.center,
                ),
                SizedBox(height: r.spaceMD),

                // Infos du quiz
                Container(
                  width:   double.infinity,
                  padding: EdgeInsets.all(r.paddingLG),
                  decoration: BoxDecoration(
                    color:        AppColors.surface,
                    borderRadius: BorderRadius.circular(r.cardRadius),
                    border:       Border.all(color: AppColors.border),
                  ),
                  child: Column(
                    children: [
                      Text(
                        title.toString(),
                        style: TextStyle(
                          fontSize:   r.fontLG,
                          fontWeight: FontWeight.w700,
                        ),
                        textAlign: TextAlign.center,
                      ),
                      SizedBox(height: r.spaceMD),

                      // Quiz ID
                      Container(
                        padding: EdgeInsets.symmetric(
                          horizontal: r.paddingMD,
                          vertical:   r.paddingSM,
                        ),
                        decoration: BoxDecoration(
                          color:        AppColors.primary.withOpacity(0.08),
                          borderRadius: BorderRadius.circular(r.radiusMD),
                        ),
                        child: Text(
                          quizId.toString(),
                          style: TextStyle(
                            fontSize:      r.fontSize(22),
                            fontWeight:    FontWeight.w800,
                            color:         AppColors.primary,
                            letterSpacing: 3,
                            fontFamily:    'monospace',
                          ),
                        ),
                      ),
                      SizedBox(height: r.spaceMD),

                      Text(
                        '$total questions générées',
                        style: TextStyle(
                          fontSize: r.fontMD,
                          color:    AppColors.textSecondary,
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(height: r.spaceLG),

                // Actions
                NaButton(
                  text:      'Voir les questions',
                  onPressed: controller.goToGeneratedQuiz,
                  icon:      Icons.list_alt_rounded,
                ),
                SizedBox(height: r.spaceSM),
                NaButton(
                  text:      'Voir mes quiz',
                  onPressed: controller.goToQuizList,
                  type:      NaButtonType.outline,
                  icon:      Icons.quiz_rounded,
                ),
                SizedBox(height: r.spaceSM),
                NaButton(
                  text:      'Générer un autre quiz',
                  onPressed: controller.resetForm,
                  type:      NaButtonType.text,
                  icon:      Icons.refresh,
                ),
              ],
            );
          }),
        ),
      ),
    );
  }

  // ==========================================
  // SECTION CARD WRAPPER
  // ==========================================
  Widget _sectionCard({
    required Responsive r,
    required String title,
    required IconData icon,
    required Widget child,
  }) {
    return Container(
      width:   double.infinity,
      padding: EdgeInsets.all(r.cardPadding),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.cardRadius),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, size: r.iconSize(20), color: AppColors.primary),
              SizedBox(width: r.spaceSM),
              Text(
                title,
                style: TextStyle(
                  fontSize:   r.fontLG,
                  fontWeight: FontWeight.w700,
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
}