// lib/shared/widgets/common/na_dropdown.dart

import 'package:flutter/material.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';

class NaDropdown<T> extends StatelessWidget {
  final String label;
  final T? value;
  final List<DropdownMenuItem<T>> items;
  final ValueChanged<T?>? onChanged;
  final String? hint;
  final Widget? prefixIcon;
  final String? Function(T?)? validator;

  const NaDropdown({
    super.key,
    required this.label,
    required this.value,
    required this.items,
    this.onChanged,
    this.hint,
    this.prefixIcon,
    this.validator,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: TextStyle(
            fontSize:   r.fontSM + 1,
            fontWeight: FontWeight.w600,
            color:      AppColors.textPrimary,
          ),
        ),
        SizedBox(height: r.spaceSM),
        DropdownButtonFormField<T>(
          value:     value,
          items:     items,
          onChanged: onChanged,
          validator: validator,
          style: TextStyle(
            fontSize: r.fontMD,
            color:    AppColors.textPrimary,
          ),
          icon: Icon(
            Icons.keyboard_arrow_down_rounded,
            size: r.iconSize(22),
          ),
          isExpanded: true,
          decoration: InputDecoration(
            hintText:  hint,
            hintStyle: TextStyle(
              fontSize: r.fontSM,
              color:    AppColors.textHint,
            ),
            prefixIcon: prefixIcon != null
                ? Padding(
              padding: EdgeInsets.symmetric(horizontal: r.paddingSM),
              child: IconTheme(
                data: IconThemeData(
                  size:  r.iconSM,
                  color: AppColors.textSecondary,
                ),
                child: prefixIcon!,
              ),
            )
                : null,
            prefixIconConstraints: BoxConstraints(
              minWidth: r.iconSize(40),
            ),
            filled:    true,
            fillColor: AppColors.background,
            contentPadding: EdgeInsets.symmetric(
              horizontal: r.paddingMD,
              vertical:   r.paddingSM + 4,
            ),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(r.inputRadius),
              borderSide: BorderSide(
                color: AppColors.border,
                width: r.isMobilePhone ? 1.0 : 1.5,
              ),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(r.inputRadius),
              borderSide: BorderSide(
                color: AppColors.border,
                width: r.isMobilePhone ? 1.0 : 1.5,
              ),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(r.inputRadius),
              borderSide: BorderSide(
                color: AppColors.primary,
                width: r.isMobilePhone ? 1.0 : 1.5,
              ),
            ),
            errorBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(r.inputRadius),
              borderSide: BorderSide(
                color: AppColors.error,
                width: r.isMobilePhone ? 1.0 : 1.5,
              ),
            ),
            errorStyle: TextStyle(fontSize: r.fontXS),
          ),
          dropdownColor: AppColors.surface,
          borderRadius:  BorderRadius.circular(r.radiusMD),
          menuMaxHeight: r.height * 0.4,
        ),
      ],
    );
  }
}