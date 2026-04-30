// lib/shared/widgets/common/na_text_field.dart

import 'package:flutter/material.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';

class NaTextField extends StatelessWidget {
  final TextEditingController controller;
  final String label;
  final String? hint;
  final String? Function(String?)? validator;
  final bool obscureText;
  final Widget? prefixIcon;
  final Widget? suffixIcon;
  final TextInputType keyboardType;
  final TextInputAction textInputAction;
  final int maxLines;
  final int? maxLength;
  final bool enabled;
  final bool readOnly;
  final VoidCallback? onTap;
  final ValueChanged<String>? onChanged;
  final ValueChanged<String>? onSubmitted;
  final FocusNode? focusNode;
  final bool autofocus;

  const NaTextField({
    super.key,
    required this.controller,
    required this.label,
    this.hint,
    this.validator,
    this.obscureText = false,
    this.prefixIcon,
    this.suffixIcon,
    this.keyboardType = TextInputType.text,
    this.textInputAction = TextInputAction.next,
    this.maxLines = 1,
    this.maxLength,
    this.enabled = true,
    this.readOnly = false,
    this.onTap,
    this.onChanged,
    this.onSubmitted,
    this.focusNode,
    this.autofocus = false,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Label
        Text(
          label,
          style: TextStyle(
            fontSize:   r.fontSM + 1,
            fontWeight: FontWeight.w600,
            color:      AppColors.textPrimary,
          ),
        ),
        SizedBox(height: r.spaceSM),

        // Input
        TextFormField(
          controller:      controller,
          validator:       validator,
          obscureText:     obscureText,
          keyboardType:    keyboardType,
          textInputAction: textInputAction,
          maxLines:        maxLines,
          maxLength:       maxLength,
          enabled:         enabled,
          readOnly:        readOnly,
          onTap:           onTap,
          onChanged:       onChanged,
          focusNode:       focusNode,
          autofocus:       autofocus,
          onFieldSubmitted: onSubmitted,
          style: TextStyle(
            fontSize:   r.fontMD,
            fontWeight: FontWeight.w400,
            color:      AppColors.textPrimary,
          ),
          decoration: InputDecoration(
            hintText:  hint,
            hintStyle: TextStyle(
              fontSize: r.fontMD,
              color:    AppColors.textHint,
            ),
            prefixIcon: prefixIcon != null
                ? Padding(
              padding: EdgeInsets.only(
                left:  r.paddingSM + 4,
                right: r.paddingSM,
              ),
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
              minWidth:  r.iconSize(40),
              minHeight: r.iconSize(20),
            ),
            suffixIcon: suffixIcon != null
                ? IconTheme(
              data: IconThemeData(
                size:  r.iconSM,
                color: AppColors.textSecondary,
              ),
              child: suffixIcon!,
            )
                : null,
            filled:    true,
            fillColor: enabled
                ? AppColors.background
                : AppColors.border.withOpacity(0.3),
            contentPadding: EdgeInsets.symmetric(
              horizontal: r.paddingMD,
              vertical:   r.paddingSM + 6,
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
            focusedErrorBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(r.inputRadius),
              borderSide: BorderSide(
                color: AppColors.error,
                width: r.isMobilePhone ? 1.0 : 1.5,
              ),
            ),
            errorStyle: TextStyle(
              fontSize: r.fontXS,
              color:    AppColors.error,
            ),
            errorMaxLines: 2,
          ),
        ),
      ],
    );
  }
}