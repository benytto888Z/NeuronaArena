// lib/features/dashboard/views/widgets/recent_quiz_card.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../../app/routes/app_routes.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/models/quiz_model.dart';
import '../../../../core/utils/helpers.dart';
import '../../../../core/utils/responsive.dart';

class RecentQuizCard extends StatelessWidget {
  final QuizModel quiz;

  const RecentQuizCard({
    super.key,
    required this.quiz,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return InkWell(
      onTap: () => Get.toNamed(
        AppRoutes.quizDetail.replaceAll(':id', quiz.quizId),
      ),
      borderRadius: BorderRadius.circular(r.radiusMD),
      child: Container(
        padding: EdgeInsets.all(r.paddingSM + 4),
        decoration: BoxDecoration(
          color:        AppColors.surface,
          borderRadius: BorderRadius.circular(r.radiusMD),
          border:       Border.all(color: AppColors.border, width: 1),
        ),
        child: r.isMobilePhone
            ? _buildMobileLayout(r)
            : _buildDesktopLayout(r),
      ),
    );
  }

  // ==========================================
  // MOBILE : Layout vertical compact
  // ==========================================
  Widget _buildMobileLayout(Responsive r) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize:       MainAxisSize.min,
      children: [
        // Ligne 1 : Icône + Titre
        Row(
          children: [
            _buildCategoryIcon(r),
            SizedBox(width: r.spaceSM + 2),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    quiz.title,
                    style: TextStyle(
                      fontSize:   r.fontMD,
                      fontWeight: FontWeight.w600,
                      color:      AppColors.textPrimary,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  SizedBox(height: r.spaceXS),
                  Text(
                    quiz.fullCategoryName,
                    style: TextStyle(
                      fontSize: r.fontXS,
                      color:    AppColors.textSecondary,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
          ],
        ),
        SizedBox(height: r.spaceSM + 2),

        // Ligne 2 : Tags
        Wrap(
          spacing:    r.spaceXS + 2,
          runSpacing: r.spaceXS,
          children: [
            _buildTag(r, quiz.statusLabel, _statusColor(quiz.status)),
            _buildTag(r, '${quiz.questionsCount} Q', AppColors.info),
            _buildTag(r, '▶ ${quiz.playCount}', AppColors.secondary),
          ],
        ),
        SizedBox(height: r.spaceSM),

        // Ligne 3 : Quiz ID + Date
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            _buildQuizIdChip(r),
            Text(
              Helpers.timeAgo(quiz.createdAt),
              style: TextStyle(
                fontSize: r.fontXS,
                color:    AppColors.textSecondary,
              ),
            ),
          ],
        ),
      ],
    );
  }

  // ==========================================
  // DESKTOP/TABLETTE : Layout horizontal
  // ==========================================
  Widget _buildDesktopLayout(Responsive r) {
    return Row(
      children: [
        // Icône catégorie
        _buildCategoryIcon(r),
        SizedBox(width: r.spaceMD),

        // Infos (titre + tags)
        Expanded(
          flex: 3,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize:       MainAxisSize.min,
            children: [
              Text(
                quiz.title,
                style: TextStyle(
                  fontSize:   r.fontMD,
                  fontWeight: FontWeight.w600,
                  color:      AppColors.textPrimary,
                ),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
              SizedBox(height: r.spaceXS),
              Wrap(
                spacing:    r.spaceXS + 2,
                runSpacing: r.spaceXS,
                children: [
                  _buildTag(r, quiz.statusLabel, _statusColor(quiz.status)),
                  _buildTag(r, '${quiz.questionsCount} questions', AppColors.info),
                  _buildTag(r, Helpers.timeAgo(quiz.createdAt), AppColors.textSecondary),
                ],
              ),
            ],
          ),
        ),

        SizedBox(width: r.spaceMD),

        // Quiz ID + Parties
        Column(
          crossAxisAlignment: CrossAxisAlignment.end,
          mainAxisSize:       MainAxisSize.min,
          children: [
            _buildQuizIdChip(r),
            SizedBox(height: r.spaceXS),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.play_arrow_rounded,
                  size:  r.iconSize(14),
                  color: AppColors.textSecondary,
                ),
                SizedBox(width: r.spaceXS),
                Text(
                  '${quiz.playCount}',
                  style: TextStyle(
                    fontSize: r.fontXS,
                    color:    AppColors.textSecondary,
                  ),
                ),
              ],
            ),
          ],
        ),
      ],
    );
  }

  // ==========================================
  // WIDGETS COMMUNS
  // ==========================================

  Widget _buildCategoryIcon(Responsive r) {
    return Container(
      width:  r.quizCardIconSize,
      height: r.quizCardIconSize,
      decoration: BoxDecoration(
        color: Helpers.hexToColor(quiz.categoryColor).withOpacity(0.1),
        borderRadius: BorderRadius.circular(r.radiusMD),
      ),
      child: Center(
        child: Text(
          quiz.categoryIcon,
          style: TextStyle(fontSize: r.fontSize(20)),
        ),
      ),
    );
  }

  Widget _buildQuizIdChip(Responsive r) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingSM,
        vertical:   r.paddingXS,
      ),
      decoration: BoxDecoration(
        color:        AppColors.primary.withOpacity(0.06),
        borderRadius: BorderRadius.circular(r.radiusSM),
        border: Border.all(
          color: AppColors.primary.withOpacity(0.15),
        ),
      ),
      child: Text(
        quiz.quizId,
        style: TextStyle(
          fontSize:      r.quizIdFontSize,
          fontWeight:    FontWeight.w700,
          color:         AppColors.primary,
          letterSpacing: 1.5,
          fontFamily:    'monospace',
        ),
      ),
    );
  }

  Widget _buildTag(Responsive r, String label, Color color) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingSM,
        vertical:   r.paddingXS,
      ),
      decoration: BoxDecoration(
        color:        color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(r.radiusSM),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontSize:   r.tagFontSize,
          fontWeight: FontWeight.w600,
          color:      color,
        ),
      ),
    );
  }

  Color _statusColor(String status) {
    return switch (status) {
      'published' => AppColors.success,
      'draft'     => AppColors.warning,
      'archived'  => AppColors.textSecondary,
      _           => AppColors.textSecondary,
    };
  }
}