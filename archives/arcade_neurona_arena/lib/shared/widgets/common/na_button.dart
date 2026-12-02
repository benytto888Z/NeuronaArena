// lib/shared/widgets/common/na_button.dart

import 'package:flutter/material.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';

enum NaButtonType { primary, secondary, outline, danger, text }
enum NaButtonSize { small, medium, large }

class NaButton extends StatelessWidget {
  final String text;
  final VoidCallback? onPressed;
  final NaButtonType type;
  final NaButtonSize size;
  final bool isLoading;
  final bool isFullWidth;
  final IconData? icon;
  final double? width;

  const NaButton({
    super.key,
    required this.text,
    this.onPressed,
    this.type = NaButtonType.primary,
    this.size = NaButtonSize.medium,
    this.isLoading = false,
    this.isFullWidth = true,
    this.icon,
    this.width,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    final btnHeight = switch (size) {
      NaButtonSize.small  => r.buttonHeightSM,
      NaButtonSize.medium => r.buttonHeight,
      NaButtonSize.large  => r.buttonHeight + 8,
    };

    final btnFontSize = switch (size) {
      NaButtonSize.small  => r.fontXS + 1,
      NaButtonSize.medium => r.fontSM + 1,
      NaButtonSize.large  => r.fontMD,
    };

    final btnIconSize = switch (size) {
      NaButtonSize.small  => r.iconSize(16),
      NaButtonSize.medium => r.iconSize(20),
      NaButtonSize.large  => r.iconSize(22),
    };

    final btnRadius = r.buttonRadius;

    final btnPadding = EdgeInsets.symmetric(
      horizontal: switch (size) {
        NaButtonSize.small  => r.paddingSM + 4,
        NaButtonSize.medium => r.paddingMD,
        NaButtonSize.large  => r.paddingLG,
      },
    );

    return SizedBox(
      width:  isFullWidth ? double.infinity : width,
      height: btnHeight,
      child: _buildButton(
        r:         r,
        btnRadius: btnRadius,
        btnPadding: btnPadding,
        btnFontSize: btnFontSize,
        btnIconSize: btnIconSize,
      ),
    );
  }

  Widget _buildButton({
    required Responsive r,
    required double btnRadius,
    required EdgeInsets btnPadding,
    required double btnFontSize,
    required double btnIconSize,
  }) {
    return switch (type) {
      NaButtonType.primary   => _primaryButton(r, btnRadius, btnPadding, btnFontSize, btnIconSize),
      NaButtonType.secondary => _secondaryButton(r, btnRadius, btnPadding, btnFontSize, btnIconSize),
      NaButtonType.outline   => _outlineButton(r, btnRadius, btnPadding, btnFontSize, btnIconSize),
      NaButtonType.danger    => _dangerButton(r, btnRadius, btnPadding, btnFontSize, btnIconSize),
      NaButtonType.text      => _textButton(r, btnRadius, btnPadding, btnFontSize, btnIconSize),
    };
  }

  // ==========================================
  // PRIMARY
  // ==========================================
  Widget _primaryButton(
      Responsive r,
      double btnRadius,
      EdgeInsets btnPadding,
      double btnFontSize,
      double btnIconSize,
      ) {
    return ElevatedButton(
      onPressed: isLoading ? null : onPressed,
      style: ElevatedButton.styleFrom(
        backgroundColor:         AppColors.primary,
        foregroundColor:         Colors.white,
        disabledBackgroundColor: AppColors.primary.withOpacity(0.5),
        elevation:               0,
        padding:                 btnPadding,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(btnRadius),
        ),
      ),
      child: _buildChild(Colors.white, btnFontSize, btnIconSize),
    );
  }

  // ==========================================
  // SECONDARY
  // ==========================================
  Widget _secondaryButton(
      Responsive r,
      double btnRadius,
      EdgeInsets btnPadding,
      double btnFontSize,
      double btnIconSize,
      ) {
    return ElevatedButton(
      onPressed: isLoading ? null : onPressed,
      style: ElevatedButton.styleFrom(
        backgroundColor: AppColors.secondary,
        foregroundColor: Colors.white,
        elevation:       0,
        padding:         btnPadding,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(btnRadius),
        ),
      ),
      child: _buildChild(Colors.white, btnFontSize, btnIconSize),
    );
  }

  // ==========================================
  // OUTLINE
  // ==========================================
  Widget _outlineButton(
      Responsive r,
      double btnRadius,
      EdgeInsets btnPadding,
      double btnFontSize,
      double btnIconSize,
      ) {
    return OutlinedButton(
      onPressed: isLoading ? null : onPressed,
      style: OutlinedButton.styleFrom(
        foregroundColor: AppColors.primary,
        padding:         btnPadding,
        side: BorderSide(
          color: AppColors.primary,
          width: r.isMobilePhone ? 1.0 : 1.5,
        ),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(btnRadius),
        ),
      ),
      child: _buildChild(AppColors.primary, btnFontSize, btnIconSize),
    );
  }

  // ==========================================
  // DANGER
  // ==========================================
  Widget _dangerButton(
      Responsive r,
      double btnRadius,
      EdgeInsets btnPadding,
      double btnFontSize,
      double btnIconSize,
      ) {
    return ElevatedButton(
      onPressed: isLoading ? null : onPressed,
      style: ElevatedButton.styleFrom(
        backgroundColor: AppColors.error,
        foregroundColor: Colors.white,
        elevation:       0,
        padding:         btnPadding,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(btnRadius),
        ),
      ),
      child: _buildChild(Colors.white, btnFontSize, btnIconSize),
    );
  }

  // ==========================================
  // TEXT
  // ==========================================
  Widget _textButton(
      Responsive r,
      double btnRadius,
      EdgeInsets btnPadding,
      double btnFontSize,
      double btnIconSize,
      ) {
    return TextButton(
      onPressed: isLoading ? null : onPressed,
      style: TextButton.styleFrom(
        foregroundColor: AppColors.primary,
        padding:         btnPadding,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(btnRadius),
        ),
      ),
      child: _buildChild(AppColors.primary, btnFontSize, btnIconSize),
    );
  }

  // ==========================================
  // CHILD (contenu du bouton)
  // ==========================================
  Widget _buildChild(
      Color color,
      double btnFontSize,
      double btnIconSize,
      ) {
    if (isLoading) {
      return SizedBox(
        width:  btnIconSize,
        height: btnIconSize,
        child: CircularProgressIndicator(
          strokeWidth: 2,
          valueColor:  AlwaysStoppedAnimation<Color>(color),
        ),
      );
    }

    if (icon != null) {
      return Row(
        mainAxisAlignment: MainAxisAlignment.center,
        mainAxisSize:      MainAxisSize.min,
        children: [
          Icon(icon, size: btnIconSize),
          SizedBox(width: btnIconSize * 0.4),
          Flexible(
            child: Text(
              text,
              style: TextStyle(
                fontSize:   btnFontSize,
                fontWeight: FontWeight.w600,
                color:      color,
              ),
              maxLines:  1,
              overflow:  TextOverflow.ellipsis,
            ),
          ),
        ],
      );
    }

    return Text(
      text,
      style: TextStyle(
        fontSize:   btnFontSize,
        fontWeight: FontWeight.w600,
      ),
      maxLines: 1,
      overflow: TextOverflow.ellipsis,
    );
  }
}