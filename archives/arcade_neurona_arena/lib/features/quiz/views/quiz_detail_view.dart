// lib/features/quiz/views/quiz_detail_view.dart

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/models/quiz_model.dart';
import '../../../core/services/quiz_service.dart';
import '../../../core/utils/helpers.dart';
import '../../../core/utils/responsive.dart';
import '../../../shared/widgets/common/na_button.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../../share/controllers/share_controller.dart';

class QuizDetailView extends StatefulWidget {
  const QuizDetailView({super.key});

  @override
  State<QuizDetailView> createState() => _QuizDetailViewState();
}

class _QuizDetailViewState extends State<QuizDetailView> {
  final QuizService _quizService = Get.find<QuizService>();

  bool isLoading = true;
  String error   = '';
  QuizModel? quiz;
  Map<String, dynamic>? questionsByRound;
  Map<String, dynamic>? completionStatus;

  @override
  void initState() {
    super.initState();
    _loadQuiz();
  }

  Future<void> _loadQuiz() async {
    setState(() { isLoading = true; error = ''; });

    try {
      final quizId = Get.parameters['id'] ?? '';
      final data   = await _quizService.getQuizDetail(quizId);

      setState(() {
        quiz              = QuizModel.fromJson(data['quiz'] ?? data);
        questionsByRound  = data['questions_by_round'];
        completionStatus  = data['completion_status'];
        isLoading         = false;
      });
    } catch (e) {
      setState(() {
        error     = e.toString().replaceAll('Exception: ', '');
        isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        quiz?.title ?? 'Détail Quiz',
      currentRoute: AppRoutes.quizDetail,
      body: isLoading
          ? const NaLoading(message: 'Chargement...')
          : error.isNotEmpty
          ? _buildError(r)
          : _buildContent(r),
    );
  }

  Widget _buildContent(Responsive r) {
    if (quiz == null) return _buildError(r);

    return SingleChildScrollView(
      padding: r.pagePaddingAll,
      child: Center(
        child: ConstrainedBox(
          constraints: BoxConstraints(maxWidth: r.maxContentWidth),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header avec quiz ID
              _buildHeader(r),
              SizedBox(height: r.spaceLG),

              // Layout responsive
              r.isMobilePhone
                  ? _buildMobileLayout(r)
                  : _buildDesktopLayout(r),

              SizedBox(height: r.paddingXXL),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildHeader(Responsive r) {
    return Container(
      width:   double.infinity,
      padding: EdgeInsets.all(r.paddingLG),
      decoration: BoxDecoration(
        gradient: quiz!.isPublished
            ? AppColors.successGradient
            : AppColors.primaryGradient,
        borderRadius: BorderRadius.circular(r.radiusXL),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Titre
          Text(
            quiz!.title,
            style: TextStyle(
              fontSize:   r.fontH3,
              fontWeight: FontWeight.w800,
              color:      Colors.white,
            ),
          ),
          SizedBox(height: r.spaceSM),

          // Quiz ID copiable
          InkWell(
            onTap: () {
              Clipboard.setData(ClipboardData(text: quiz!.quizId));
              Helpers.showSuccess('Code copié : ${quiz!.quizId}');
            },
            child: Container(
              padding: EdgeInsets.symmetric(
                horizontal: r.paddingSM + 4,
                vertical:   r.paddingXS + 2,
              ),
              decoration: BoxDecoration(
                color:        Colors.white.withOpacity(0.2),
                borderRadius: BorderRadius.circular(r.radiusSM),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(Icons.tag, size: r.iconSize(16), color: Colors.white),
                  SizedBox(width: r.spaceXS),
                  Text(
                    quiz!.quizId,
                    style: TextStyle(
                      fontSize:      r.fontSize(16),
                      fontWeight:    FontWeight.w800,
                      color:         Colors.white,
                      letterSpacing: 2,
                      fontFamily:    'monospace',
                    ),
                  ),
                  SizedBox(width: r.spaceXS),
                  Icon(Icons.copy, size: r.iconSize(14), color: Colors.white70),
                ],
              ),
            ),
          ),
          SizedBox(height: r.spaceMD),

          // Infos rapides
          Wrap(
            spacing:    r.spaceSM,
            runSpacing: r.spaceXS,
            children: [
              _buildHeaderTag(r, quiz!.statusLabel, Icons.circle, 10),
              _buildHeaderTag(r, quiz!.fullCategoryName, Icons.category_rounded),
              _buildHeaderTag(r, quiz!.difficultyLabel, Icons.speed_rounded),
              _buildHeaderTag(r, quiz!.gameModeLabel, Icons.people_rounded),
              _buildHeaderTag(r, '${quiz!.questionsCount} questions', Icons.help_outline),
              _buildHeaderTag(r, '${quiz!.playCount} parties', Icons.play_arrow_rounded),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildHeaderTag(Responsive r, String label, IconData icon, [double? iconSz]) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingSM,
        vertical:   r.paddingXS,
      ),
      decoration: BoxDecoration(
        color:        Colors.white.withOpacity(0.15),
        borderRadius: BorderRadius.circular(r.radiusSM),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: r.iconSize(iconSz ?? 14), color: Colors.white),
          SizedBox(width: r.spaceXS),
          Text(
            label,
            style: TextStyle(
              fontSize:   r.fontXS,
              color:      Colors.white,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMobileLayout(Responsive r) {
    return Column(
      children: [
        _buildActionsCard(r),
        SizedBox(height: r.spaceMD),
        _buildRoundsCard(r),
      ],
    );
  }

  Widget _buildDesktopLayout(Responsive r) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Actions à gauche
        SizedBox(
          width: r.scale(280),
          child: _buildActionsCard(r),
        ),
        SizedBox(width: r.spaceMD),
        // Rounds à droite
        Expanded(child: _buildRoundsCard(r)),
      ],
    );
  }

  Widget _buildActionsCard(Responsive r) {
    return Container(
      padding: EdgeInsets.all(r.cardPadding),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.cardRadius),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            'Actions',
            style: TextStyle(
              fontSize:   r.fontLG,
              fontWeight: FontWeight.w700,
            ),
          ),
          SizedBox(height: r.spaceMD),

          NaButton(
            text:      'Gérer les questions',
            onPressed: () => Get.toNamed(
              AppRoutes.questionList.replaceAll(':quizId', quiz!.quizId),
            ),
            icon: Icons.list_alt_rounded,
          ),
          SizedBox(height: r.spaceSM),

          NaButton(
            text:      'Modifier le quiz',
            onPressed: () => Get.toNamed(
              AppRoutes.quizEdit.replaceAll(':id', quiz!.quizId),
            ),
            type: NaButtonType.outline,
            icon: Icons.edit_rounded,
          ),
          SizedBox(height: r.spaceSM),

          // ✅ BOUTON PARTAGER
          if (quiz!.isPublished) ...[
            NaButton(
              text:      'Partager',
              onPressed: () {
                final shareCtrl = Get.put(ShareController());
                shareCtrl.createShare(
                  quizId:    quiz!.quizId,
                  quizTitle: quiz!.title,
                );
              },
              type: NaButtonType.secondary,
              icon: Icons.share_rounded,
            ),
            SizedBox(height: r.spaceSM),
          ],

          if (quiz!.isDraft)
            NaButton(
              text:      'Publier',
              onPressed: () {},
              type:      NaButtonType.secondary,
              icon:      Icons.publish_rounded,
            ),
        ],
      ),
    );
  }
  Widget _buildRoundsCard(Responsive r) {
    return Container(
      padding: EdgeInsets.all(r.cardPadding),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.cardRadius),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Rounds',
            style: TextStyle(
              fontSize:   r.fontLG,
              fontWeight: FontWeight.w700,
            ),
          ),
          SizedBox(height: r.spaceMD),

          ...List.generate(4, (index) {
            final round = index + 1;
            final roundNames = {
              1: 'La Sélection',
              2: 'Le Face à Face Rapide',
              3: 'Le Défi',
              4: 'La Finale Ultime',
            };

            return Padding(
              padding: EdgeInsets.only(bottom: r.spaceSM),
              child: Container(
                padding: EdgeInsets.all(r.paddingSM + 4),
                decoration: BoxDecoration(
                  color:        AppColors.getRoundColor(round).withOpacity(0.06),
                  borderRadius: BorderRadius.circular(r.radiusMD),
                  border: Border.all(
                    color: AppColors.getRoundColor(round).withOpacity(0.2),
                  ),
                ),
                child: Row(
                  children: [
                    Container(
                      width:  r.iconSize(36),
                      height: r.iconSize(36),
                      decoration: BoxDecoration(
                        color: AppColors.getRoundColor(round).withOpacity(0.15),
                        borderRadius: BorderRadius.circular(r.radiusSM),
                      ),
                      child: Center(
                        child: Text(
                          '$round',
                          style: TextStyle(
                            fontSize:   r.fontMD,
                            fontWeight: FontWeight.w800,
                            color:      AppColors.getRoundColor(round),
                          ),
                        ),
                      ),
                    ),
                    SizedBox(width: r.spaceSM + 4),
                    Expanded(
                      child: Text(
                        roundNames[round]!,
                        style: TextStyle(
                          fontSize:   r.fontSM + 1,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            );
          }),
        ],
      ),
    );
  }

  Widget _buildError(Responsive r) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.error_outline, size: r.iconSize(64), color: AppColors.error),
          SizedBox(height: r.spaceMD),
          Text(error, style: TextStyle(fontSize: r.fontMD)),
          SizedBox(height: r.spaceLG),
          SizedBox(
            width: r.scale(200),
            child: NaButton(
              text:       'Réessayer',
              onPressed:  _loadQuiz,
              icon:       Icons.refresh,
              isFullWidth: false,
            ),
          ),
        ],
      ),
    );
  }
}