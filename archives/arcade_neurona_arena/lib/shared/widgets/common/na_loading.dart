// lib/shared/widgets/common/na_loading.dart

import 'package:flutter/material.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';

class NaLoading extends StatelessWidget {
  final String? message;
  final Color? color;
  final bool fullScreen;

  const NaLoading({
    super.key,
    this.message,
    this.color,
    this.fullScreen = false,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    final spinnerSize = r.iconSize(40);
    final msgFontSize = r.fontMD;

    if (fullScreen) {
      return Container(
        color: Colors.black.withOpacity(0.3),
        child: _buildContent(r, spinnerSize, msgFontSize),
      );
    }

    return _buildContent(r, spinnerSize, msgFontSize);
  }

  Widget _buildContent(Responsive r, double spinnerSize, double msgFontSize) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        mainAxisSize:      MainAxisSize.min,
        children: [
          SizedBox(
            width:  spinnerSize,
            height: spinnerSize,
            child: CircularProgressIndicator(
              strokeWidth: r.isMobilePhone ? 2.5 : 3.0,
              valueColor: AlwaysStoppedAnimation<Color>(
                color ?? AppColors.primary,
              ),
            ),
          ),
          if (message != null) ...[
            SizedBox(height: r.spaceMD),
            Text(
              message!,
              style: TextStyle(
                fontSize: msgFontSize,
                color:    AppColors.textSecondary,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ],
      ),
    );
  }

  // ==========================================
  // FACTORY : Loading inline petit
  // ==========================================
  static Widget inline(BuildContext context) {
    final r = Responsive(context);
    return SizedBox(
      width:  r.iconSize(20),
      height: r.iconSize(20),
      child: CircularProgressIndicator(
        strokeWidth: r.isMobilePhone ? 1.5 : 2.0,
        valueColor:  const AlwaysStoppedAnimation<Color>(AppColors.primary),
      ),
    );
  }

  // ==========================================
  // FACTORY : Loading overlay transparent
  // ==========================================
  static Widget overlay(BuildContext context, {String? message}) {
    return NaLoading(
      message:    message,
      fullScreen: true,
    );
  }

  // ==========================================
  // FACTORY : Loading dans un bouton
  // ==========================================
  static Widget button(BuildContext context, {Color color = Colors.white}) {
    final r = Responsive(context);
    return SizedBox(
      width:  r.iconSize(20),
      height: r.iconSize(20),
      child: CircularProgressIndicator(
        strokeWidth: 2,
        valueColor:  AlwaysStoppedAnimation<Color>(color),
      ),
    );
  }

  // ==========================================
  // FACTORY : Skeleton shimmer card
  // ==========================================
  static Widget skeleton(BuildContext context, {int count = 3}) {
    final r = Responsive(context);

    return Column(
      children: List.generate(count, (index) {
        return Padding(
          padding: EdgeInsets.only(bottom: r.spaceMD),
          child: Container(
            height: r.scale(80),
            decoration: BoxDecoration(
              color:        AppColors.border.withOpacity(0.3),
              borderRadius: BorderRadius.circular(r.cardRadius),
            ),
            child: Row(
              children: [
                // Icône placeholder
                Container(
                  width:  r.scale(60),
                  margin: EdgeInsets.all(r.paddingSM + 4),
                  decoration: BoxDecoration(
                    color:        AppColors.border.withOpacity(0.5),
                    borderRadius: BorderRadius.circular(r.radiusMD),
                  ),
                ),
                // Lignes placeholder
                Expanded(
                  child: Padding(
                    padding: EdgeInsets.symmetric(vertical: r.paddingSM + 4),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment:  MainAxisAlignment.center,
                      children: [
                        Container(
                          height: r.scale(12),
                          width:  double.infinity,
                          margin: EdgeInsets.only(right: r.paddingXL),
                          decoration: BoxDecoration(
                            color:        AppColors.border.withOpacity(0.5),
                            borderRadius: BorderRadius.circular(r.radiusSM),
                          ),
                        ),
                        SizedBox(height: r.spaceSM),
                        Container(
                          height: r.scale(10),
                          width:  r.scale(120),
                          decoration: BoxDecoration(
                            color:        AppColors.border.withOpacity(0.4),
                            borderRadius: BorderRadius.circular(r.radiusSM),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      }),
    );
  }
}