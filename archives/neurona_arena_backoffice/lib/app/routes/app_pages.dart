/*
// lib/app/routes/app_pages.dart

import 'package:get/get.dart';
import '../../features/auth/bindings/auth_binding.dart';
import '../../features/auth/views/login_view.dart';
import '../../features/auth/views/register_view.dart';
import '../../features/auth/views/splash_view.dart';
import '../../features/dashboard/bindings/dashboard_binding.dart';
import '../../features/dashboard/views/dashboard_view.dart';
import '../../features/quiz/bindings/quiz_binding.dart';
import '../../features/quiz/views/quiz_list_view.dart';
import '../../features/quiz/views/quiz_create_view.dart';
import '../../features/quiz/views/quiz_detail_view.dart';
import '../../features/question/bindings/question_binding.dart';
import '../../features/question/views/question_list_view.dart';
import '../../features/deepseek/bindings/deepseek_binding.dart';
import '../../features/deepseek/views/generate_quiz_view.dart';
import '../../features/share/views/my_shares_view.dart';
import '../../features/library/views/library_view.dart';
import '../../features/admin/bindings/admin_binding.dart';
import '../../features/admin/views/admin_dashboard_view.dart';
import '../../features/admin/views/admin_users_view.dart';
import 'app_routes.dart';

class AppPages {
  AppPages._();

  static final List<GetPage> pages = [
    // ==========================================
    // SPLASH
    // ==========================================
    GetPage(
      name:        AppRoutes.splash,
      page:        () => const SplashView(),
      binding:     AuthBinding(),
      transition:  Transition.fadeIn,
    ),

    // ==========================================
    // AUTH
    // ==========================================
    GetPage(
      name:       AppRoutes.login,
      page:       () => const LoginView(),
      binding:    AuthBinding(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.register,
      page:       () => const RegisterView(),
      binding:    AuthBinding(),
      transition: Transition.fadeIn,
    ),

    // ==========================================
    // DASHBOARD
    // ==========================================
    GetPage(
      name:       AppRoutes.dashboard,
      page:       () => const DashboardView(),
      binding:    DashboardBinding(),
      transition: Transition.fadeIn,
    ),

    // ==========================================
    // QUIZ
    // ==========================================
    GetPage(
      name:       AppRoutes.quizList,
      page:       () => const QuizListView(),
      binding:    QuizBinding(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.quizCreate,
      page:       () => const QuizCreateView(),
      binding:    QuizBinding(),
      transition: Transition.rightToLeft,
    ),
    GetPage(
      name:       AppRoutes.quizDetail,
      page:       () => const QuizDetailView(),
      binding:    QuizBinding(),
      transition: Transition.rightToLeft,
    ),

    // ==========================================
    // QUESTIONS
    // ==========================================
    GetPage(
      name:       AppRoutes.questionList,
      page:       () => const QuestionListView(),
      binding:    QuestionBinding(),
      transition: Transition.rightToLeft,
    ),

    // ==========================================
    // DEEPSEEK
    // ==========================================
    GetPage(
      name:       AppRoutes.generateQuiz,
      page:       () => const GenerateQuizView(),
      binding:    DeepSeekBinding(),
      transition: Transition.rightToLeft,
    ),

    // ==========================================
    // SHARE & LIBRARY
    // ==========================================
    GetPage(
      name:       AppRoutes.myShares,
      page:       () => const MySharesView(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.library,
      page:       () => const LibraryView(),
      transition: Transition.fadeIn,
    ),

    // ==========================================
    // ADMIN
    // ==========================================
    GetPage(
      name:       AppRoutes.adminDashboard,
      page:       () => const AdminDashboardView(),
      binding:    AdminBinding(),
      transition: Transition.fadeIn,
    ),
    GetPage(
      name:       AppRoutes.adminUsers,
      page:       () => const AdminUsersView(),
      binding:    AdminBinding(),
      transition: Transition.fadeIn,
    ),
  ];
}*/
import 'package:flutter/cupertino.dart';
import 'package:get/get_navigation/src/routes/get_route.dart';
import 'package:get/get_navigation/src/routes/transitions_type.dart';

import 'app_routes.dart';

class AppPages {
  AppPages._();
  static final List<GetPage> pages = [
  // ==========================================
  // SPLASH
  // ==========================================
  GetPage(
  name:        AppRoutes.splash,
  page:        ()=> SizedBox(),
 /* binding:      function test(){},*/
  transition:  Transition.fadeIn,
  ),
  ];

}
