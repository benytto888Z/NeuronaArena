// lib/features/quiz/views/widgets/quiz_card.dart

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/models/quiz_model.dart';
import '../../../../core/utils/helpers.dart';
import '../../../../core/utils/responsive.dart';

class QuizCard extends StatelessWidget {
  final QuizModel quiz;
  final VoidCallback onTap;
  final VoidCallback? onPublish;
  final VoidCallback? onDuplicate;
  final VoidCallback? onDelete;
  final VoidCallback? onQuestions;

  const QuizCard({
    super.key,
    required this.quiz,
    required this.onTap,
    this.onPublish,
    this.onDuplicate,
    this.onDelete,
    this.onQuestions,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return InkWell(
      onTap:        onTap,
      borderRadius: BorderRadius.circular(r.cardRadius),
      child: Container(
        padding: EdgeInsets.all(r.cardPadding),
        decoration: BoxDecoration(
          color:        AppColors.surface,
          borderRadius: BorderRadius.circular(r.cardRadius),
          border:       Border.all(color: AppColors.border, width: 1),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize:       MainAxisSize.min,
          children: [
            // ==========================================
            // HEADER : Icône + Titre + Menu
            // ==========================================
            _buildHeader(r),
            SizedBox(height: r.spaceSM + 2),

            // ==========================================
            // QUIZ ID (copiable)
            // ==========================================
            _buildQuizIdChip(r),
            SizedBox(height: r.spaceSM + 2),

            // ==========================================
            // TAGS
            // ==========================================
            _buildTags(r),
            SizedBox(height: r.spaceSM + 2),

            // ==========================================
            // DIVIDER
            // ==========================================
            const Divider(height: 1),
            SizedBox(height: r.spaceSM),

            // ==========================================
            // FOOTER : Stats + Date
            // ==========================================
            _buildFooter(r),
          ],
        ),
      ),
    );
  }

  // ==========================================
  // HEADER
  // ==========================================
  Widget _buildHeader(Responsive r) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Icône catégorie
        Container(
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
        ),
        SizedBox(width: r.spaceSM + 2),

        // Titre + catégorie
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                quiz.title,
                style: TextStyle(
                  fontSize:   r.quizCardTitleSize,
                  fontWeight: FontWeight.w600,
                  color:      AppColors.textPrimary,
                ),
                maxLines: 2,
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

        // Menu popup
        _buildPopupMenu(r),
      ],
    );
  }

  // ==========================================
  // QUIZ ID CHIP
  // ==========================================
  Widget _buildQuizIdChip(Responsive r) {
    return InkWell(
      onTap: () {
        Clipboard.setData(ClipboardData(text: quiz.quizId));
        Helpers.showSuccess('Code copié : ${quiz.quizId}');
      },
      borderRadius: BorderRadius.circular(r.radiusSM),
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: r.paddingSM + 2,
          vertical:   r.paddingXS + 2,
        ),
        decoration: BoxDecoration(
          color:        AppColors.primary.withOpacity(0.06),
          borderRadius: BorderRadius.circular(r.radiusSM),
          border: Border.all(
            color: AppColors.primary.withOpacity(0.15),
          ),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.tag,
              size:  r.iconSize(14),
              color: AppColors.primary,
            ),
            SizedBox(width: r.spaceXS),
            Text(
              quiz.quizId,
              style: TextStyle(
                fontSize:      r.quizIdFontSize,
                fontWeight:    FontWeight.w700,
                color:         AppColors.primary,
                letterSpacing: 1.5,
                fontFamily:    'monospace',
              ),
            ),
            SizedBox(width: r.spaceXS),
            Icon(
              Icons.copy,
              size:  r.iconSize(12),
              color: AppColors.primary.withOpacity(0.6),
            ),
          ],
        ),
      ),
    );
  }

  // ==========================================
  // TAGS
  // ==========================================
  Widget _buildTags(Responsive r) {
    return Wrap(
      spacing:    r.spaceXS + 2,
      runSpacing: r.spaceXS,
      children: [
        _buildTag(r, quiz.statusLabel, _statusColor(quiz.status)),
        _buildTag(r, quiz.difficultyLabel,
            AppColors.getDifficultyColor(quiz.difficulty)),
        _buildTag(r, quiz.sourceLabel,
            quiz.source == 'deepseek'
                ? AppColors.secondary
                : AppColors.textSecondary),
        _buildTag(r, quiz.gameModeLabel, AppColors.info),
      ],
    );
  }

  // ==========================================
  // FOOTER
  // ==========================================
  Widget _buildFooter(Responsive r) {
    return Row(
      children: [
        _buildStat(r, Icons.help_outline, '${quiz.questionsCount}'),
        SizedBox(width: r.spaceMD),
        _buildStat(r, Icons.play_arrow_rounded, '${quiz.playCount}'),
        const Spacer(),
        Flexible(
          child: Text(
            Helpers.timeAgo(quiz.createdAt),
            style: TextStyle(
              fontSize: r.fontXS,
              color:    AppColors.textSecondary,
            ),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        ),
      ],
    );
  }

  // ==========================================
  // POPUP MENU
  // ==========================================
  Widget _buildPopupMenu(Responsive r) {
    return PopupMenuButton<String>(
      icon: Icon(
        Icons.more_vert,
        color: AppColors.textSecondary,
        size:  r.iconSize(20),
      ),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(r.radiusMD),
      ),
      position: PopupMenuPosition.under,
      onSelected: (value) {
        switch (value) {
          case 'questions':
            onQuestions?.call();
            break;
          case 'publish':
            onPublish?.call();
            break;
          case 'duplicate':
            onDuplicate?.call();
            break;
          case 'delete':
            onDelete?.call();
            break;
        }
      },
      itemBuilder: (context) => [
        _buildPopupItem(r, 'questions', Icons.list_alt_rounded,
            'Questions', AppColors.primary),
        if (quiz.isDraft)
          _buildPopupItem(r, 'publish', Icons.publish_rounded,
              'Publier', AppColors.success),
        _buildPopupItem(r, 'duplicate', Icons.copy_rounded,
            'Dupliquer', AppColors.info),
        const PopupMenuDivider(),
        _buildPopupItem(r, 'delete', Icons.delete_outline_rounded,
            'Supprimer', AppColors.error),
      ],
    );
  }

  PopupMenuItem<String> _buildPopupItem(
      Responsive r,
      String value,
      IconData icon,
      String label,
      Color color,
      ) {
    return PopupMenuItem<String>(
      value: value,
      child: Row(
        children: [
          Icon(icon, size: r.iconSize(18), color: color),
          SizedBox(width: r.spaceSM + 2),
          Text(
            label,
            style: TextStyle(
              fontSize:   r.fontSM,
              fontWeight: FontWeight.w500,
              color:      color,
            ),
          ),
        ],
      ),
    );
  }

  // ==========================================
  // HELPERS
  // ==========================================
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

  Widget _buildStat(Responsive r, IconData icon, String value) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: r.iconSize(15), color: AppColors.textSecondary),
        SizedBox(width: r.spaceXS),
        Text(
          value,
          style: TextStyle(
            fontSize: r.fontXS,
            color:    AppColors.textSecondary,
          ),
        ),
      ],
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