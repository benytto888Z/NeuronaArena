// lib/shared/widgets/common/na_switch.dart

import 'package:flutter/material.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';

class NaSwitch extends StatelessWidget {
  final String label;
  final String? subtitle;
  final bool value;
  final ValueChanged<bool> onChanged;
  final IconData? icon;

  const NaSwitch({
    super.key,
    required this.label,
    this.subtitle,
    required this.value,
    required this.onChanged,
    this.icon,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return InkWell(
      onTap: () => onChanged(!value),
      borderRadius: BorderRadius.circular(r.radiusMD),
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: r.paddingMD,
          vertical:   r.paddingSM + 4,
        ),
        decoration: BoxDecoration(
          color:        value
              ? AppColors.primary.withOpacity(0.06)
              : AppColors.background,
          borderRadius: BorderRadius.circular(r.radiusMD),
          border: Border.all(
            color: value
                ? AppColors.primary.withOpacity(0.2)
                : AppColors.border,
          ),
        ),
        child: Row(
          children: [
            if (icon != null) ...[
              Icon(
                icon,
                size:  r.iconSize(20),
                color: value ? AppColors.primary : AppColors.textSecondary,
              ),
              SizedBox(width: r.spaceSM + 4),
            ],
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    label,
                    style: TextStyle(
                      fontSize:   r.fontMD,
                      fontWeight: FontWeight.w600,
                      color:      AppColors.textPrimary,
                    ),
                  ),
                  if (subtitle != null) ...[
                    SizedBox(height: r.spaceXS),
                    Text(
                      subtitle!,
                      style: TextStyle(
                        fontSize: r.fontXS,
                        color:    AppColors.textSecondary,
                      ),
                    ),
                  ],
                ],
              ),
            ),
            Switch(
              value:       value,
              onChanged:   onChanged,
              activeColor: AppColors.primary,
            ),
          ],
        ),
      ),
    );
  }
}