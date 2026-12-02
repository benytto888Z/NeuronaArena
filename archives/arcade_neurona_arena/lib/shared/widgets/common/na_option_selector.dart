// lib/shared/widgets/common/na_option_selector.dart

import 'package:flutter/material.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';

class NaOptionSelector extends StatelessWidget {
  final String label;
  final List<Map<String, String>> options;
  final String selectedValue;
  final ValueChanged<String> onChanged;
  final IconData? icon;

  const NaOptionSelector({
    super.key,
    required this.label,
    required this.options,
    required this.selectedValue,
    required this.onChanged,
    this.icon,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Label
        Row(
          children: [
            if (icon != null) ...[
              Icon(icon, size: r.iconSize(18), color: AppColors.textSecondary),
              SizedBox(width: r.spaceSM),
            ],
            Text(
              label,
              style: TextStyle(
                fontSize:   r.fontSM + 1,
                fontWeight: FontWeight.w600,
                color:      AppColors.textPrimary,
              ),
            ),
          ],
        ),
        SizedBox(height: r.spaceSM + 2),

        // Options
        Wrap(
          spacing:    r.spaceSM,
          runSpacing: r.spaceSM,
          children: options.map((option) {
            final isSelected = selectedValue == option['value'];
            final optionLabel = option['label'] ?? '';
            final optionIcon  = option['icon'];

            return InkWell(
              onTap: () => onChanged(option['value']!),
              borderRadius: BorderRadius.circular(r.radiusSM + 2),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                padding: EdgeInsets.symmetric(
                  horizontal: r.paddingSM + 6,
                  vertical:   r.paddingSM + 2,
                ),
                decoration: BoxDecoration(
                  color: isSelected
                      ? AppColors.primary.withOpacity(0.1)
                      : AppColors.background,
                  borderRadius: BorderRadius.circular(r.radiusSM + 2),
                  border: Border.all(
                    color: isSelected
                        ? AppColors.primary
                        : AppColors.border,
                    width: isSelected ? 1.5 : 1,
                  ),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    if (optionIcon != null) ...[
                      Text(
                        optionIcon,
                        style: TextStyle(fontSize: r.fontSize(16)),
                      ),
                      SizedBox(width: r.spaceXS + 2),
                    ],
                    Text(
                      optionLabel,
                      style: TextStyle(
                        fontSize:   r.fontSM,
                        fontWeight: isSelected
                            ? FontWeight.w700
                            : FontWeight.w500,
                        color: isSelected
                            ? AppColors.primary
                            : AppColors.textPrimary,
                      ),
                    ),
                    if (isSelected) ...[
                      SizedBox(width: r.spaceXS + 2),
                      Icon(
                        Icons.check_circle,
                        size:  r.iconSize(16),
                        color: AppColors.primary,
                      ),
                    ],
                  ],
                ),
              ),
            );
          }).toList(),
        ),
      ],
    );
  }
}