// lib/shared/widgets/layout/top_bar_widget.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/services/auth_service.dart';
import '../../../core/utils/responsive.dart';

class TopBarWidget extends StatelessWidget implements PreferredSizeWidget {
  final String title;
  final List<Widget>? actions;
  final GlobalKey<ScaffoldState>? scaffoldKey;

  const TopBarWidget({
    super.key,
    required this.title,
    this.actions,
    this.scaffoldKey,
  });

  @override
  Size get preferredSize => const Size.fromHeight(64);

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);
    final authService = Get.find<AuthService>();

    return Container(
      height: r.topBarHeight,
      padding: EdgeInsets.symmetric(horizontal: r.paddingMD),
      decoration: const BoxDecoration(
        color: AppColors.surface,
        border: Border(
          bottom: BorderSide(color: AppColors.border, width: 1),
        ),
      ),
      child: Row(
        children: [
          if (r.showDrawer)
            IconButton(
              icon: Icon(Icons.menu_rounded, size: r.iconMD),
              onPressed: () => scaffoldKey?.currentState?.openDrawer(),
            ),
          Expanded(
            child: Text(
              title,
              style: TextStyle(
                fontSize:   r.fontSize(20),
                fontWeight: FontWeight.w700,
                color:      AppColors.textPrimary,
              ),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),
          if (actions != null) ...actions!,
          if (!r.isMobilePhone) ...[
            SizedBox(width: r.spaceMD),
            Obx(() => Container(
              padding: EdgeInsets.symmetric(
                horizontal: r.paddingSM + 4,
                vertical:   r.paddingXS + 2,
              ),
              decoration: BoxDecoration(
                color:        AppColors.background,
                borderRadius: BorderRadius.circular(20),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  CircleAvatar(
                    radius: r.avatarSM / 2,
                    backgroundColor: AppColors.primary,
                    child: Text(
                      authService.userName.isNotEmpty
                          ? authService.userName[0].toUpperCase()
                          : '?',
                      style: TextStyle(
                        color:      Colors.white,
                        fontSize:   r.fontXS + 1,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ),
                  SizedBox(width: r.spaceSM),
                  Text(
                    authService.userName,
                    style: TextStyle(
                      fontSize:   r.fontSM + 1,
                      fontWeight: FontWeight.w600,
                      color:      AppColors.textPrimary,
                    ),
                  ),
                ],
              ),
            )),
          ],
        ],
      ),
    );
  }
}