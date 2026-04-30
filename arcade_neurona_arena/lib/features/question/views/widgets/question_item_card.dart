// lib/features/question/views/widgets/question_item_card.dart

import 'package:flutter/material.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/models/question_model.dart';
import '../../../../core/utils/responsive.dart';

class QuestionItemCard extends StatelessWidget {
  final QuestionModel question;
  final int index;
  final VoidCallback onEdit;
  final VoidCallback onDelete;
  final Function(int) onMove;

  const QuestionItemCard({
    super.key,
    required this.question,
    required this.index,
    required this.onEdit,
    required this.onDelete,
    required this.onMove,
  });

  @override
  Widget build(BuildContext context) {
    final r     = Responsive(context);
    final color = AppColors.getRoundColor(question.roundNumber);

    return Container(
      padding: EdgeInsets.all(r.paddingSM + 4),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.radiusMD),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize:       MainAxisSize.min,
        children: [
          // ==========================================
          // HEADER : Numéro + Tags + Menu
          // ==========================================
          _buildHeader(r, color),
          SizedBox(height: r.spaceSM + 2),

          // ==========================================
          // VIGNETTE MÉDIA + TEXTE QUESTION
          // ==========================================
          _buildQuestionWithMedia(r),
          SizedBox(height: r.spaceSM + 2),

          // ==========================================
          // LES 4 RÉPONSES
          // ==========================================
          ...question.answers.map((answer) => Padding(
            padding: EdgeInsets.only(bottom: r.spaceXS),
            child: _buildAnswerRow(r, answer),
          )),

          // ==========================================
          // EXPLICATION
          // ==========================================
          if (question.explanation != null &&
              question.explanation!.isNotEmpty) ...[
            SizedBox(height: r.spaceSM),
            _buildExplanation(r),
          ],
        ],
      ),
    );
  }

  // ==========================================
  // HEADER
  // ==========================================
  Widget _buildHeader(Responsive r, Color color) {
    return Row(
      children: [
        // Numéro
        Container(
          width:  r.iconSize(28),
          height: r.iconSize(28),
          decoration: BoxDecoration(
            color:        color.withOpacity(0.15),
            borderRadius: BorderRadius.circular(r.radiusSM),
          ),
          child: Center(
            child: Text(
              '${index + 1}',
              style: TextStyle(
                fontSize:   r.fontSM,
                fontWeight: FontWeight.w800,
                color:      color,
              ),
            ),
          ),
        ),
        SizedBox(width: r.spaceSM),

        // Tags
        Expanded(
          child: Wrap(
            spacing:    r.spaceXS,
            runSpacing: r.spaceXS,
            children: [
              _buildTag(r, question.difficultyLabel,
                  AppColors.getDifficultyColor(question.difficulty)),
              _buildTag(r, '${question.timerSeconds}s', AppColors.info),
              if (question.hasMedia)
                _buildTag(
                  r,
                  question.mediaType == 'image' ? '🖼️ Image' : '🔊 Audio',
                  question.mediaType == 'image'
                      ? AppColors.info
                      : AppColors.secondary,
                ),
            ],
          ),
        ),

        // Menu
        _buildPopupMenu(r),
      ],
    );
  }

  // ==========================================
  // QUESTION AVEC VIGNETTE MÉDIA
  // ==========================================
  Widget _buildQuestionWithMedia(Responsive r) {
    // Sans média → texte simple
    if (!question.hasMedia || question.mediaUrl == null) {
      return Text(
        question.text,
        style: TextStyle(
          fontSize:   r.fontMD,
          fontWeight: FontWeight.w600,
          color:      AppColors.textPrimary,
          height:     1.4,
        ),
        maxLines: 4,
        overflow: TextOverflow.ellipsis,
      );
    }

    // Avec média → vignette + texte
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // ==========================================
        // VIGNETTE
        // ==========================================
        _buildMediaThumbnail(r),
        SizedBox(width: r.spaceSM + 2),

        // ==========================================
        // TEXTE DE LA QUESTION
        // ==========================================
        Expanded(
          child: Text(
            question.text,
            style: TextStyle(
              fontSize:   r.fontMD,
              fontWeight: FontWeight.w600,
              color:      AppColors.textPrimary,
              height:     1.4,
            ),
            maxLines: 4,
            overflow: TextOverflow.ellipsis,
          ),
        ),
      ],
    );
  }

  // ==========================================
  // VIGNETTE IMAGE
  // ==========================================
  Widget _buildMediaThumbnail(Responsive r) {
    final thumbnailSize = r.isMobilePhone ? 70.0 : 90.0;

    if (question.mediaType == 'image') {
      // ✅ DEBUG : afficher l'URL
      debugPrint('🖼️ Image URL: ${question.mediaUrl}');
      return ClipRRect(
        borderRadius: BorderRadius.circular(r.radiusSM + 2),
        child: Container(
          width:  thumbnailSize,
          height: thumbnailSize,
          decoration: BoxDecoration(
            color:        AppColors.background,
            borderRadius: BorderRadius.circular(r.radiusSM + 2),
            border: Border.all(
              color: AppColors.info.withOpacity(0.2),
              width: 1.5,
            ),
          ),
          child: Stack(
            fit: StackFit.expand,
            children: [
              // Image
              ClipRRect(
                borderRadius: BorderRadius.circular(r.radiusSM),
                child: Image.network(
                  question.mediaUrl!,
                  fit: BoxFit.cover,
                  loadingBuilder: (context, child, loadingProgress) {
                    if (loadingProgress == null) return child;
                    return Container(
                      color: AppColors.background,
                      child: Center(
                        child: SizedBox(
                          width: r.iconSize(16),
                          height: r.iconSize(16),
                          child: const CircularProgressIndicator(
                            strokeWidth: 2,
                          ),
                        ),
                      ),
                    );
                  },
                  errorBuilder: (context, error, stackTrace) {
                    // ✅ DEBUG : afficher l'erreur
                    debugPrint('❌ Image Error: $error');
                    debugPrint('❌ Image URL was: ${question.mediaUrl}');
                    return Container(
                      color: AppColors.errorLight,
                      child: Center(
                        child: Icon(
                          Icons.broken_image_rounded,
                          size:  r.iconSize(24),
                          color: AppColors.error.withOpacity(0.5),
                        ),
                      ),
                    );
                  },
                ),
              ),

              // Badge icône en bas à droite
              Positioned(
                right:  4,
                bottom: 4,
                child: Container(
                  padding: const EdgeInsets.all(3),
                  decoration: BoxDecoration(
                    color: AppColors.info,
                    borderRadius: BorderRadius.circular(6),
                    boxShadow: [
                      BoxShadow(
                        color:      Colors.black.withOpacity(0.2),
                        blurRadius: 4,
                      ),
                    ],
                  ),
                  child: Icon(
                    Icons.image_rounded,
                    size:  r.iconSize(10),
                    color: Colors.white,
                  ),
                ),
              ),
            ],
          ),
        ),
      );
    }

    // ==========================================
    // VIGNETTE AUDIO
    // ==========================================
    if (question.mediaType == 'audio') {
      return Container(
        width:  thumbnailSize,
        height: thumbnailSize,
        decoration: BoxDecoration(
          color:        AppColors.secondary.withOpacity(0.08),
          borderRadius: BorderRadius.circular(r.radiusSM + 2),
          border: Border.all(
            color: AppColors.secondary.withOpacity(0.25),
            width: 1.5,
          ),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.audiotrack_rounded,
              size:  r.iconSize(28),
              color: AppColors.secondary,
            ),
            SizedBox(height: r.spaceXS),
            Container(
              padding: EdgeInsets.symmetric(
                horizontal: r.paddingXS + 2,
                vertical:   r.paddingXS,
              ),
              decoration: BoxDecoration(
                color:        AppColors.secondary,
                borderRadius: BorderRadius.circular(r.radiusSM),
              ),
              child: Text(
                'AUDIO',
                style: TextStyle(
                  fontSize:   r.fontXS - 2,
                  fontWeight: FontWeight.w800,
                  color:      Colors.white,
                  letterSpacing: 1,
                ),
              ),
            ),
          ],
        ),
      );
    }

    return const SizedBox.shrink();
  }

  // ==========================================
  // LIGNE RÉPONSE
  // ==========================================
  Widget _buildAnswerRow(Responsive r, dynamic answer) {
    final isCorrect = answer.isCorrect;

    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingSM + 2,
        vertical:   r.paddingXS + 2,
      ),
      decoration: BoxDecoration(
        color: isCorrect
            ? AppColors.success.withOpacity(0.08)
            : AppColors.background,
        borderRadius: BorderRadius.circular(r.radiusSM),
        border: Border.all(
          color: isCorrect
              ? AppColors.success.withOpacity(0.3)
              : AppColors.border,
        ),
      ),
      child: Row(
        children: [
          // Lettre
          Container(
            width:  r.iconSize(22),
            height: r.iconSize(22),
            decoration: BoxDecoration(
              color: isCorrect
                  ? AppColors.success
                  : AppColors.textSecondary.withOpacity(0.15),
              borderRadius: BorderRadius.circular(r.radiusSM - 2),
            ),
            child: Center(
              child: Text(
                answer.letter,
                style: TextStyle(
                  fontSize:   r.fontXS,
                  fontWeight: FontWeight.w700,
                  color:      isCorrect
                      ? Colors.white
                      : AppColors.textSecondary,
                ),
              ),
            ),
          ),
          SizedBox(width: r.spaceSM),

          // Texte
          Expanded(
            child: Text(
              answer.text,
              style: TextStyle(
                fontSize:   r.fontSM,
                fontWeight: isCorrect ? FontWeight.w600 : FontWeight.w400,
                color:      isCorrect
                    ? AppColors.success
                    : AppColors.textPrimary,
              ),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),

          // Check
          if (isCorrect)
            Icon(
              Icons.check_circle,
              size:  r.iconSize(16),
              color: AppColors.success,
            ),
        ],
      ),
    );
  }

  // ==========================================
  // EXPLICATION
  // ==========================================
  Widget _buildExplanation(Responsive r) {
    return Container(
      width:   double.infinity,
      padding: EdgeInsets.all(r.paddingSM),
      decoration: BoxDecoration(
        color:        AppColors.infoLight,
        borderRadius: BorderRadius.circular(r.radiusSM),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(
            Icons.lightbulb_outline,
            size:  r.iconSize(14),
            color: AppColors.info,
          ),
          SizedBox(width: r.spaceXS),
          Expanded(
            child: Text(
              question.explanation!,
              style: TextStyle(
                fontSize:  r.fontXS,
                color:     AppColors.info,
                fontStyle: FontStyle.italic,
              ),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ],
      ),
    );
  }

  // ==========================================
  // TAG
  // ==========================================
  Widget _buildTag(Responsive r, String label, Color color) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingSM - 2,
        vertical:   r.paddingXS,
      ),
      decoration: BoxDecoration(
        color:        color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(r.radiusSM),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontSize:   r.fontXS - 1,
          fontWeight: FontWeight.w600,
          color:      color,
        ),
      ),
    );
  }

  // ==========================================
  // POPUP MENU
  // ==========================================
  Widget _buildPopupMenu(Responsive r) {
    return PopupMenuButton<String>(
      icon: Icon(
        Icons.more_vert,
        size:  r.iconSize(20),
        color: AppColors.textSecondary,
      ),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(r.radiusMD),
      ),
      onSelected: (value) {
        switch (value) {
          case 'edit':   onEdit(); break;
          case 'delete': onDelete(); break;
          case 'move1':  onMove(1); break;
          case 'move2':  onMove(2); break;
          case 'move3':  onMove(3); break;
          case 'move4':  onMove(4); break;
        }
      },
      itemBuilder: (context) => [
        _menuItem(r, 'edit', Icons.edit_rounded,
            'Modifier', AppColors.primary),
        const PopupMenuDivider(),
        if (question.roundNumber != 1)
          _menuItem(r, 'move1', Icons.looks_one,
              'Vers Sélection', AppColors.round1),
        if (question.roundNumber != 2)
          _menuItem(r, 'move2', Icons.looks_two,
              'Vers Face à Face', AppColors.round2),
        if (question.roundNumber != 3)
          _menuItem(r, 'move3', Icons.looks_3,
              'Vers Défi', AppColors.round3),
        if (question.roundNumber != 4)
          _menuItem(r, 'move4', Icons.looks_4,
              'Vers Finale', AppColors.round4),
        const PopupMenuDivider(),
        _menuItem(r, 'delete', Icons.delete_outline,
            'Supprimer', AppColors.error),
      ],
    );
  }

  PopupMenuItem<String> _menuItem(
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
          SizedBox(width: r.spaceSM),
          Text(
            label,
            style: TextStyle(fontSize: r.fontSM, color: color),
          ),
        ],
      ),
    );
  }
}