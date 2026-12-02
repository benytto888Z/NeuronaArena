// lib/core/utils/responsive_helper.dart

import 'package:flutter/material.dart';
import 'package:responsive_framework/responsive_framework.dart';
import '../../app/theme/app_dimensions.dart';

class ResponsiveHelper {
  ResponsiveHelper._();

  static bool isMobile(BuildContext context) =>
      ResponsiveBreakpoints.of(context).isMobile;

  static bool isTablet(BuildContext context) =>
      ResponsiveBreakpoints.of(context).isTablet;

  static bool isDesktop(BuildContext context) =>
      ResponsiveBreakpoints.of(context).isDesktop ||
          ResponsiveBreakpoints.of(context).largerThan(TABLET);

  static bool isWeb(BuildContext context) =>
      ResponsiveBreakpoints.of(context).largerThan(MOBILE);

  // Padding responsive
  static double getPagePadding(BuildContext context) {
    if (isMobile(context))  return AppDimensions.pagePaddingMobile;
    if (isTablet(context))  return AppDimensions.pagePaddingTablet;
    return AppDimensions.pagePaddingDesktop;
  }

  // Colonnes pour grilles
  static int getGridColumns(BuildContext context) {
    if (isMobile(context)) return 1;
    if (isTablet(context)) return 2;
    return 3;
  }

  // Largeur du contenu
  static double getContentMaxWidth(BuildContext context) {
    return AppDimensions.maxContentWidth;
  }

  // Afficher la sidebar
  static bool showSidebar(BuildContext context) => isDesktop(context);

  // Afficher le drawer (mobile)
  static bool showDrawer(BuildContext context) => isMobile(context);

  // Font size responsive
  static double getH1Size(BuildContext context) {
    if (isMobile(context)) return 24;
    if (isTablet(context)) return 28;
    return 32;
  }

  static double getH2Size(BuildContext context) {
    if (isMobile(context)) return 20;
    if (isTablet(context)) return 22;
    return 24;
  }
}