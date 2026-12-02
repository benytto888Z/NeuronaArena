// lib/features/dashboard/views/widgets/stat_card.dart

import 'package:flutter/material.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/utils/responsive.dart';

class StatCard extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;
  final Color color;
  final String? subtitle;
  final VoidCallback? onTap;

  const StatCard({
    super.key,
    required this.title,
    required this.value,
    required this.icon,
    this.color = AppColors.primary,
    this.subtitle,
    this.onTap,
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
        child: LayoutBuilder(
          builder: (context, constraints) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize:       MainAxisSize.min,
              children: [
                // Icon + flèche
                Row(
                  children: [
                    Container(
                      width:  r.statIconBoxSize,
                      height: r.statIconBoxSize,
                      decoration: BoxDecoration(
                        color:        color.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(r.radiusMD),
                      ),
                      child: Icon(
                        icon,
                        color: color,
                        size:  r.iconSize(22),
                      ),
                    ),
                    const Spacer(),
                    if (onTap != null)
                      Icon(
                        Icons.arrow_forward_ios_rounded,
                        size:  r.iconSize(14),
                        color: AppColors.textSecondary,
                      ),
                  ],
                ),
                SizedBox(height: r.spaceSM),

                // Valeur - s'adapte à l'espace disponible
                FittedBox(
                  fit:       BoxFit.scaleDown,
                  alignment: Alignment.centerLeft,
                  child: Text(
                    value,
                    style: TextStyle(
                      fontSize:   r.statValueSize,
                      fontWeight: FontWeight.w800,
                      color:      AppColors.textPrimary,
                    ),
                  ),
                ),
                SizedBox(height: r.spaceXS),

                // Titre
                Flexible(
                  child: Text(
                    title,
                    style: TextStyle(
                      fontSize:   r.fontSM,
                      fontWeight: FontWeight.w500,
                      color:      AppColors.textSecondary,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),

                // Sous-titre optionnel
                if (subtitle != null) ...[
                  SizedBox(height: r.spaceXS),
                  Flexible(
                    child: Text(
                      subtitle!,
                      style: TextStyle(
                        fontSize:   r.fontXS,
                        color:      color,
                        fontWeight: FontWeight.w600,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                ],
              ],
            );
          },
        ),
      ),
    );
  }
}