// lib/app/app.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:responsive_framework/responsive_framework.dart';
import 'bindings/initial_binding.dart';
import 'routes/app_pages.dart';
import 'routes/app_routes.dart';
import 'theme/app_theme.dart';
import '../core/services/storage_service.dart';

class NeuronaArenaBackoffice extends StatelessWidget {
  const NeuronaArenaBackoffice({super.key});

  @override
  Widget build(BuildContext context) {
    final storage = Get.find<StorageService>();

    return GetMaterialApp(
      title:            'Neurona Arena Backoffice',
      debugShowCheckedModeBanner: false,
      theme:            AppTheme.lightTheme,
      defaultTransition: Transition.fadeIn,

      // ==========================================
      // RESPONSIVE FRAMEWORK
      // ==========================================
      builder: (context, child) {
        return ResponsiveBreakpoints.builder(
          child: child!,
          breakpoints: const [
            Breakpoint(start: 0,    end: 599,  name: MOBILE),
            Breakpoint(start: 600,  end: 899,  name: TABLET),
            Breakpoint(start: 900,  end: 1199, name: DESKTOP),
            Breakpoint(start: 1200, end: 1919, name: '4K'),
            Breakpoint(start: 1920, end: double.infinity, name: '8K'),
          ],
        );
      },

      // ==========================================
      // NAVIGATION
      // ==========================================
      initialRoute: AppRoutes.splash,
      getPages:     AppPages.pages,

      // ==========================================
      // INITIAL BINDING
      // ==========================================
      initialBinding: InitialBinding(),

      // ==========================================
      // LOCALE
      // ==========================================
      locale:            const Locale('fr', 'FR'),
      fallbackLocale:    const Locale('fr', 'FR'),

      // ==========================================
      // UNKNOWN ROUTE
      // ==========================================
      unknownRoute: GetPage(
        name: '/not-found',
        page: () => const Scaffold(
          body: Center(
            child: Text('Page introuvable'),
          ),
        ),
      ),
    );
  }
}