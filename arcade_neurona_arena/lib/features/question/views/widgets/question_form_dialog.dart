// lib/features/question/views/widgets/question_form_dialog.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/constants/app_constants.dart';
import '../../../../core/models/question_model.dart';
import '../../../../core/utils/responsive.dart';
import '../../../../core/utils/validators.dart';
import '../../../../shared/widgets/common/na_button.dart';
import '../../../../shared/widgets/common/na_text_field.dart';
import '../../controllers/question_form_controller.dart';
import '../../controllers/question_list_controller.dart';
import 'media_upload_section.dart';

class QuestionFormDialog extends StatefulWidget {
  final String quizId;
  final int round;
  final QuestionModel? question;

  const QuestionFormDialog({
    super.key,
    required this.quizId,
    required this.round,
    this.question,
  });

  @override
  State<QuestionFormDialog> createState() => _QuestionFormDialogState();
}

class _QuestionFormDialogState extends State<QuestionFormDialog> {
  late final QuestionFormController controller;
  late final QuestionListController listController;
  final String _tag = 'qf_${DateTime.now().millisecondsSinceEpoch}';

  // Compteur local de questions ajoutées pendant cette session
  int _addedCount = 0;
  bool _hasChanges = false;

  @override
  void initState() {
    super.initState();

    controller = Get.put(QuestionFormController(), tag: _tag);
    listController = Get.find<QuestionListController>();

    if (widget.question != null) {
      controller.initForEdit(
        quizId:   widget.quizId,
        question: widget.question!,
      );
    } else {
      controller.initForCreate(
        quizId: widget.quizId,
        round:  widget.round,
      );
    }
  }

  @override
  void dispose() {
    // Nettoyer le controller
    Get.delete<QuestionFormController>(tag: _tag);
    super.dispose();
  }

  // Nombre actuel de questions dans ce round
  int get _currentCount =>
      listController.questionsCountForRound(widget.round) + _addedCount;

  int get _maxCount =>
      listController.maxQuestionsForRound(widget.round);

  bool get _isRoundFull => _currentCount >= _maxCount;

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return PopScope(
      // Quand on ferme la modale (back, X, ou swipe)
      onPopInvokedWithResult: (didPop, result) {
        if (didPop && _hasChanges) {
          // Recharger la liste automatiquement
          listController.refresh();
        }
      },
      child: Dialog(
        backgroundColor: AppColors.surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(r.radiusXL),
        ),
        insetPadding: EdgeInsets.all(r.paddingMD),
        child: ConstrainedBox(
          constraints: BoxConstraints(
            maxWidth:  r.isMobilePhone ? r.width * 0.95 : 700,
            maxHeight: r.height * 0.92,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Header avec compteur
              _buildDialogHeader(r),

              // Content scrollable
              Flexible(
                child: SingleChildScrollView(
                  padding: EdgeInsets.all(r.paddingLG),
                  child: Form(
                    key: controller.formKey,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _buildQuestionField(r),
                        SizedBox(height: r.spaceMD),
                        _buildOptionsRow(r),
                        SizedBox(height: r.spaceLG),
                        _buildAnswersSection(r),
                        SizedBox(height: r.spaceLG),
                        // ✅ SECTION MÉDIA
                        MediaUploadSection(controller: controller),
                        SizedBox(height: r.spaceMD),
                        _buildExplanationField(r),
                      ],
                    ),
                  ),
                ),
              ),

              // Actions
              _buildDialogActions(r),
            ],
          ),
        ),
      ),
    );
  }

  // ==========================================
  // HEADER AVEC COMPTEUR
  // ==========================================
  Widget _buildDialogHeader(Responsive r) {
    final color     = AppColors.getRoundColor(widget.round);
    final roundName = AppConstants.roundNames[widget.round] ?? 'Round ${widget.round}';
    final isEdit    = widget.question != null;

    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingMD,
        vertical:   r.paddingSM + 4,
      ),
      decoration: BoxDecoration(
        color: color.withOpacity(0.08),
        borderRadius: BorderRadius.vertical(
          top: Radius.circular(r.radiusXL),
        ),
      ),
      child: Column(
        children: [
          // Ligne 1 : Titre + Fermer
          Row(
            children: [
              Container(
                width:  r.iconSize(36),
                height: r.iconSize(36),
                decoration: BoxDecoration(
                  color:        color,
                  borderRadius: BorderRadius.circular(r.radiusSM),
                ),
                child: Center(
                  child: Text(
                    '${widget.round}',
                    style: TextStyle(
                      fontSize:   r.fontMD,
                      fontWeight: FontWeight.w800,
                      color:      Colors.white,
                    ),
                  ),
                ),
              ),
              SizedBox(width: r.spaceSM + 2),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      isEdit ? 'Modifier la question' : 'Nouvelle question',
                      style: TextStyle(
                        fontSize:   r.fontLG,
                        fontWeight: FontWeight.w700,
                        color:      AppColors.textPrimary,
                      ),
                    ),
                    Text(
                      roundName,
                      style: TextStyle(
                        fontSize:   r.fontXS,
                        color:      color,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: Icon(Icons.close, size: r.iconSize(22)),
                onPressed: _closeDialog,
              ),
            ],
          ),
          SizedBox(height: r.spaceSM),

          // Ligne 2 : Compteur + Barre de progression
          if (!isEdit) _buildProgressBar(r, color),
        ],
      ),
    );
  }

  // ==========================================
  // BARRE DE PROGRESSION
  // ==========================================
  Widget _buildProgressBar(Responsive r, Color color) {
    final progress = _maxCount > 0 ? _currentCount / _maxCount : 0.0;
    final isFull   = _isRoundFull;

    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              children: [
                Icon(
                  isFull ? Icons.check_circle : Icons.format_list_numbered,
                  size:  r.iconSize(16),
                  color: isFull ? AppColors.success : color,
                ),
                SizedBox(width: r.spaceXS),
                Text(
                  '$_currentCount / $_maxCount questions',
                  style: TextStyle(
                    fontSize:   r.fontSM,
                    fontWeight: FontWeight.w700,
                    color:      isFull ? AppColors.success : color,
                  ),
                ),
              ],
            ),
            if (_addedCount > 0)
              Container(
                padding: EdgeInsets.symmetric(
                  horizontal: r.paddingSM,
                  vertical:   r.paddingXS,
                ),
                decoration: BoxDecoration(
                  color:        AppColors.success.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(r.radiusSM),
                ),
                child: Text(
                  '+$_addedCount ajoutée${_addedCount > 1 ? 's' : ''}',
                  style: TextStyle(
                    fontSize:   r.fontXS,
                    fontWeight: FontWeight.w600,
                    color:      AppColors.success,
                  ),
                ),
              ),
          ],
        ),
        SizedBox(height: r.spaceXS + 2),

        // Barre de progression
        ClipRRect(
          borderRadius: BorderRadius.circular(r.radiusSM),
          child: LinearProgressIndicator(
            value:           progress.clamp(0.0, 1.0),
            minHeight:       r.isMobilePhone ? 4 : 6,
            backgroundColor: color.withOpacity(0.15),
            valueColor:      AlwaysStoppedAnimation<Color>(
              isFull ? AppColors.success : color,
            ),
          ),
        ),

        if (isFull) ...[
          SizedBox(height: r.spaceXS),
          Row(
            children: [
              Icon(
                Icons.info_outline,
                size:  r.iconSize(12),
                color: AppColors.success,
              ),
              SizedBox(width: r.spaceXS),
              Text(
                'Round complet ! Vous pouvez fermer.',
                style: TextStyle(
                  fontSize:   r.fontXS,
                  color:      AppColors.success,
                  fontStyle:  FontStyle.italic,
                ),
              ),
            ],
          ),
        ],
      ],
    );
  }

  // ==========================================
  // CHAMP QUESTION
  // ==========================================
  Widget _buildQuestionField(Responsive r) {
    return NaTextField(
      controller:      controller.questionTextController,
      label:           'Question *',
      hint:            'Tapez votre question ici...',
      validator:       Validators.questionText,
      maxLines:        3,
      keyboardType:    TextInputType.multiline,
      textInputAction: TextInputAction.newline,
      prefixIcon:      const Icon(Icons.help_outline),
    );
  }

  // ==========================================
  // OPTIONS (Difficulté + Timer)
  // ==========================================
  Widget _buildOptionsRow(Responsive r) {
    if (r.isMobilePhone) {
      return Column(
        children: [
          _buildDifficultySelector(r),
          SizedBox(height: r.spaceMD),
          _buildTimerSelector(r),
        ],
      );
    }

    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Expanded(child: _buildDifficultySelector(r)),
        SizedBox(width: r.spaceMD),
        Expanded(child: _buildTimerSelector(r)),
      ],
    );
  }

  Widget _buildDifficultySelector(Responsive r) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Difficulté',
          style: TextStyle(
            fontSize:   r.fontSM + 1,
            fontWeight: FontWeight.w600,
          ),
        ),
        SizedBox(height: r.spaceSM),
        Obx(() => Row(
          children: ['easy', 'medium', 'hard'].map((d) {
            final isSelected = controller.difficulty.value == d;
            final color = AppColors.getDifficultyColor(d);
            final label = switch (d) {
              'easy'   => 'Facile',
              'medium' => 'Moyen',
              'hard'   => 'Difficile',
              _        => d,
            };

            return Expanded(
              child: Padding(
                padding: EdgeInsets.only(right: d != 'hard' ? r.spaceXS : 0),
                child: InkWell(
                  onTap: () => controller.difficulty.value = d,
                  borderRadius: BorderRadius.circular(r.radiusSM),
                  child: Container(
                    padding: EdgeInsets.symmetric(vertical: r.paddingSM),
                    decoration: BoxDecoration(
                      color: isSelected
                          ? color.withOpacity(0.15)
                          : AppColors.background,
                      borderRadius: BorderRadius.circular(r.radiusSM),
                      border: Border.all(
                        color: isSelected ? color : AppColors.border,
                      ),
                    ),
                    child: Center(
                      child: Text(
                        label,
                        style: TextStyle(
                          fontSize:   r.fontXS,
                          fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                          color:      isSelected ? color : AppColors.textSecondary,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            );
          }).toList(),
        )),
      ],
    );
  }

  Widget _buildTimerSelector(Responsive r) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Timer (secondes)',
          style: TextStyle(
            fontSize:   r.fontSM + 1,
            fontWeight: FontWeight.w600,
          ),
        ),
        SizedBox(height: r.spaceSM),
        Obx(() => Row(
          children: [8, 10, 12, 15, 20].map((t) {
            final isSelected = controller.timerSeconds.value == t;

            return Expanded(
              child: Padding(
                padding: EdgeInsets.only(right: t != 20 ? r.spaceXS : 0),
                child: InkWell(
                  onTap: () => controller.timerSeconds.value = t,
                  borderRadius: BorderRadius.circular(r.radiusSM),
                  child: Container(
                    padding: EdgeInsets.symmetric(vertical: r.paddingSM),
                    decoration: BoxDecoration(
                      color: isSelected
                          ? AppColors.primary.withOpacity(0.15)
                          : AppColors.background,
                      borderRadius: BorderRadius.circular(r.radiusSM),
                      border: Border.all(
                        color: isSelected ? AppColors.primary : AppColors.border,
                      ),
                    ),
                    child: Center(
                      child: Text(
                        '${t}s',
                        style: TextStyle(
                          fontSize:   r.fontXS,
                          fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                          color:      isSelected ? AppColors.primary : AppColors.textSecondary,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            );
          }).toList(),
        )),
      ],
    );
  }

  // ==========================================
  // 4 RÉPONSES
  // ==========================================
  Widget _buildAnswersSection(Responsive r) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Réponses *',
          style: TextStyle(
            fontSize:   r.fontSM + 1,
            fontWeight: FontWeight.w600,
          ),
        ),
        SizedBox(height: r.spaceXS),
        Text(
          'Cliquez sur le cercle pour définir la bonne réponse',
          style: TextStyle(
            fontSize: r.fontXS,
            color:    AppColors.textSecondary,
          ),
        ),
        SizedBox(height: r.spaceSM + 2),
        _buildAnswerField(r, 'A', controller.answerAController),
        SizedBox(height: r.spaceSM),
        _buildAnswerField(r, 'B', controller.answerBController),
        SizedBox(height: r.spaceSM),
        _buildAnswerField(r, 'C', controller.answerCController),
        SizedBox(height: r.spaceSM),
        _buildAnswerField(r, 'D', controller.answerDController),
      ],
    );
  }

  Widget _buildAnswerField(
      Responsive r,
      String letter,
      TextEditingController textCtrl,
      ) {
    return Obx(() {
      final isCorrect = controller.correctAnswer.value == letter;

      return Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: EdgeInsets.only(top: r.paddingSM + 6),
            child: InkWell(
              onTap: () => controller.setCorrectAnswer(letter),
              borderRadius: BorderRadius.circular(20),
              child: Container(
                width:  r.iconSize(32),
                height: r.iconSize(32),
                decoration: BoxDecoration(
                  color: isCorrect ? AppColors.success : AppColors.background,
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: isCorrect ? AppColors.success : AppColors.border,
                    width: 2,
                  ),
                ),
                child: Center(
                  child: isCorrect
                      ? Icon(Icons.check, size: r.iconSize(16), color: Colors.white)
                      : Text(
                    letter,
                    style: TextStyle(
                      fontSize:   r.fontSM,
                      fontWeight: FontWeight.w700,
                      color:      AppColors.textSecondary,
                    ),
                  ),
                ),
              ),
            ),
          ),
          SizedBox(width: r.spaceSM),
          Expanded(
            child: TextFormField(
              controller: textCtrl,
              validator:  Validators.answerText,
              style: TextStyle(
                fontSize:   r.fontMD,
                color:      isCorrect ? AppColors.success : AppColors.textPrimary,
                fontWeight: isCorrect ? FontWeight.w600 : FontWeight.w400,
              ),
              decoration: InputDecoration(
                hintText:  'Réponse $letter',
                hintStyle: TextStyle(fontSize: r.fontSM, color: AppColors.textHint),
                filled:    true,
                fillColor: isCorrect
                    ? AppColors.success.withOpacity(0.06)
                    : AppColors.background,
                contentPadding: EdgeInsets.symmetric(
                  horizontal: r.paddingSM + 4,
                  vertical:   r.paddingSM + 4,
                ),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(r.radiusSM + 2),
                  borderSide: BorderSide(
                    color: isCorrect ? AppColors.success : AppColors.border,
                  ),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(r.radiusSM + 2),
                  borderSide: BorderSide(
                    color: isCorrect
                        ? AppColors.success.withOpacity(0.4)
                        : AppColors.border,
                  ),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(r.radiusSM + 2),
                  borderSide: BorderSide(
                    color: isCorrect ? AppColors.success : AppColors.primary,
                  ),
                ),
                errorStyle: TextStyle(fontSize: r.fontXS),
              ),
            ),
          ),
        ],
      );
    });
  }

  // ==========================================
  // EXPLICATION
  // ==========================================
  Widget _buildExplanationField(Responsive r) {
    return NaTextField(
      controller:      controller.explanationController,
      label:           'Explication (optionnel)',
      hint:            'Pourquoi cette réponse est correcte...',
      maxLines:        2,
      keyboardType:    TextInputType.multiline,
      textInputAction: TextInputAction.newline,
      prefixIcon:      const Icon(Icons.lightbulb_outline),
    );
  }

  // ==========================================
  // ACTIONS
  // ==========================================
  Widget _buildDialogActions(Responsive r) {
    final isEdit = widget.question != null;

    return Container(
      padding: EdgeInsets.all(r.paddingMD),
      decoration: const BoxDecoration(
        border: Border(top: BorderSide(color: AppColors.border)),
      ),
      child: Row(
        children: [
          // Bouton Fermer
          Expanded(
            child: NaButton(
              text:      _hasChanges ? 'Fermer' : 'Annuler',
              onPressed: _closeDialog,
              type:      NaButtonType.outline,
              size:      NaButtonSize.small,
              icon:      _hasChanges ? Icons.check : Icons.close,
            ),
          ),
          SizedBox(width: r.spaceMD),

          // Bouton Sauvegarder
          Expanded(
            flex: 2,
            child: Obx(() => NaButton(
              text: isEdit
                  ? 'Enregistrer'
                  : _isRoundFull
                  ? 'Round complet'
                  : 'Ajouter la question',
              onPressed: _isRoundFull && !isEdit
                  ? null
                  : _handleSave,
              isLoading: controller.isSaving.value,
              icon: isEdit ? Icons.save : Icons.add,
              size: NaButtonSize.small,
              type: _isRoundFull && !isEdit
                  ? NaButtonType.outline
                  : NaButtonType.primary,
            )),
          ),
        ],
      ),
    );
  }

  // ==========================================
  // SAUVEGARDER + INFOBULLE + RESET
  // ==========================================
  Future<void> _handleSave() async {
    final isEdit = widget.question != null;
    final success = await controller.saveQuestion();

    if (success) {
      _hasChanges = true;

      if (isEdit) {
        // Mode édition : fermer après sauvegarde
        if (mounted) {
          _showSuccessSnackbar('Question modifiée avec succès ✅');
          Navigator.of(context).pop(true);
        }
      } else {
        // Mode création : incrémenter compteur + vider + rester ouvert
        setState(() {
          _addedCount++;
        });

        // Afficher info bulle de succès
        _showSuccessSnackbar(
          'Question $_currentCount/$_maxCount ajoutée avec succès ✅',
        );

        // Vider les champs pour une nouvelle entrée
        controller.clearFormForNext();

        // Si le round est plein, afficher un message
        if (_isRoundFull) {
          _showSuccessSnackbar(
            '🎉 Round complet ! $_maxCount/$_maxCount questions.',
          );
        }
      }
    }
  }

  // ==========================================
  // FERMER LA MODALE
  // ==========================================
  void _closeDialog() {
    Navigator.of(context).pop(_hasChanges);
  }

  // ==========================================
  // SNACKBAR SUCCÈS
  // ==========================================
  void _showSuccessSnackbar(String message) {
    if (!mounted) return;

    ScaffoldMessenger.of(context).removeCurrentSnackBar();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Row(
          children: [
            const Icon(Icons.check_circle, color: Colors.white, size: 20),
            const SizedBox(width: 10),
            Expanded(
              child: Text(
                message,
                style: const TextStyle(
                  color:      Colors.white,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ],
        ),
        backgroundColor: AppColors.success,
        behavior:         SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        margin:   const EdgeInsets.all(16),
        duration: const Duration(seconds: 2),
      ),
    );
  }
}