// lib/features/question/views/widgets/round_tab.dart

import 'package:flutter/material.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/constants/app_constants.dart';
import '../../../../core/utils/responsive.dart';

class RoundTab extends StatelessWidget {
  final int round;
  final bool isActive;
  final int questionCount;
  final int maxQuestions;
  final VoidCallback onTap;

  const RoundTab({
    super.key,
    required this.round,
    required this.isActive,
    required this.questionCount,
    required this.maxQuestions,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final r     = Responsive(context);
    final color = AppColors.getRoundColor(round);
    final isFull = questionCount >= maxQuestions;

    return InkWell(
      onTap:        onTap,
      borderRadius: BorderRadius.circular(r.radiusMD),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 250),
        padding: EdgeInsets.symmetric(
          horizontal: r.paddingSM + 4,
          vertical:   r.paddingSM,
        ),
        decoration: BoxDecoration(
          color: isActive
              ? color.withOpacity(0.12)
              : Colors.transparent,
          borderRadius: BorderRadius.circular(r.radiusMD),
          border: Border.all(
            color: isActive ? color : AppColors.border,
            width: isActive ? 1.5 : 1,
          ),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Numéro du round
            Container(
              width:  r.iconSize(28),
              height: r.iconSize(28),
              decoration: BoxDecoration(
                color: isActive
                    ? color
                    : color.withOpacity(0.15),
                borderRadius: BorderRadius.circular(r.radiusSM),
              ),
              child: Center(
                child: Text(
                  '$round',
                  style: TextStyle(
                    fontSize:   r.fontSM,
                    fontWeight: FontWeight.w800,
                    color:      isActive ? Colors.white : color,
                  ),
                ),
              ),
            ),
            SizedBox(height: r.spaceXS),

            // Nom du round
            Text(
              _shortName(round),
              style: TextStyle(
                fontSize:   r.fontXS,
                fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
                color:      isActive ? color : AppColors.textSecondary,
              ),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              textAlign: TextAlign.center,
            ),
            SizedBox(height: r.spaceXS),

            // Compteur
            Container(
              padding: EdgeInsets.symmetric(
                horizontal: r.paddingXS + 2,
                vertical:   r.paddingXS,
              ),
              decoration: BoxDecoration(
                color: isFull
                    ? AppColors.success.withOpacity(0.1)
                    : AppColors.background,
                borderRadius: BorderRadius.circular(r.radiusSM),
              ),
              child: Text(
                '$questionCount/$maxQuestions',
                style: TextStyle(
                  fontSize:   r.fontXS - 1,
                  fontWeight: FontWeight.w700,
                  color:      isFull ? AppColors.success : AppColors.textSecondary,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  String _shortName(int round) {
    return switch (round) {
      1 => 'Sélection',
      2 => 'Face à Face',
      3 => 'Défi',
      4 => 'Finale',
      _ => 'Round $round',
    };
  }
}