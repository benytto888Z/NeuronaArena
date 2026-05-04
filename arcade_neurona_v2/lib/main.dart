import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'core/srevices/localization_service.dart';
import 'core/srevices/storage_service.dart';
import 'core/theme/app_theme.dart';
import 'core/bindings/backoffice_binding.dart';
import 'routes/app_pages.dart';


void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await ScreenUtil.ensureScreenSize();

  // Désactiver complètement pour Web
  if (!kIsWeb) {
    await SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);
    await SystemChrome.setPreferredOrientations([
      DeviceOrientation.portraitUp,
      DeviceOrientation.portraitDown,
      DeviceOrientation.landscapeLeft,
      DeviceOrientation.landscapeRight,
    ]);
  }

  // Pas de window_manager pour le moment
  // On ajoutera plus tard conditionnellement

  final prefs = await SharedPreferences.getInstance();
  final storageService = StorageService();
  storageService.setPrefs(prefs);
  Get.put<StorageService>(storageService, permanent: true);

  runApp(const NeuronaArenaApp());
}

const bool kIsWeb = bool.fromEnvironment('dart.library.html');

class NeuronaArenaApp extends StatelessWidget {
  const NeuronaArenaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ScreenUtilInit(
      designSize: const Size(428, 926),
      minTextAdapt: true,
      splitScreenMode: true,
      useInheritedMediaQuery: true,
      builder: (context, child) {
        return GetMaterialApp(
          translations: LocalizationService(),
          locale: Get.deviceLocale, // ou Locale('fr')
          fallbackLocale: const Locale('fr', 'FR'),
          title: 'Neurona Arena',
          debugShowCheckedModeBanner: false,
          theme: AppTheme.light,
          darkTheme: AppTheme.dark,
          themeMode: ThemeMode.system,
          initialRoute: AppRoutes.SPLASH,
          getPages: AppPages.pages,
          defaultTransition: Transition.fadeIn,
          initialBinding: BackofficeBinding(),
          builder: (context, child) {
            return MediaQuery(
              data: MediaQuery.of(context).copyWith(
                textScaler: const TextScaler.linear(1.0),
              ),
              child: child!,
            );
          },
        );
      },
    );
  }
}