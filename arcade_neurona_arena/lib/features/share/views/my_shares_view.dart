// lib/features/share/views/my_shares_view.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/helpers.dart';
import '../../../core/utils/responsive.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/share_controller.dart';

class MySharesView extends StatefulWidget {
  const MySharesView({super.key});

  @override
  State<MySharesView> createState() => _MySharesViewState();
}

class _MySharesViewState extends State<MySharesView> {
  late final ShareController controller;

  @override
  void initState() {
    super.initState();
    controller = Get.put(ShareController());
  }

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        'Mes Partages',
      currentRoute: AppRoutes.myShares,
      actions: [
        IconButton(
          icon:      Icon(Icons.refresh, size: r.iconMD),
          onPressed: controller.refresh,
        ),
      ],
      body: Obx(() {
        if (controller.isLoading.value) {
          return const NaLoading(message: 'Chargement...');
        }

        return Column(
          children: [
            // Tabs
            Container(
              color: AppColors.surface,
              child: TabBar(
                controller: controller.tabController,
                labelColor:          AppColors.primary,
                unselectedLabelColor: AppColors.textSecondary,
                indicatorColor:      AppColors.primary,
                labelStyle: TextStyle(
                  fontSize:   r.fontSM,
                  fontWeight: FontWeight.w700,
                ),
                tabs: [
                  Tab(
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.share_rounded, size: r.iconSize(18)),
                        SizedBox(width: r.spaceXS),
                        const Text('Mes partages'),
                        SizedBox(width: r.spaceXS),
                        _buildBadge(r, controller.myShares.length),
                      ],
                    ),
                  ),
                  Tab(
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.inbox_rounded, size: r.iconSize(18)),
                        SizedBox(width: r.spaceXS),
                        const Text('Reçus'),
                        SizedBox(width: r.spaceXS),
                        _buildBadge(r, controller.sharedWithMe.length),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            // Content
            Expanded(
              child: TabBarView(
                controller: controller.tabController,
                children: [
                  _buildMySharesList(r),
                  _buildSharedWithMeList(r),
                ],
              ),
            ),
          ],
        );
      }),
    );
  }

  Widget _buildBadge(Responsive r, int count) {
    if (count == 0) return const SizedBox.shrink();
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingXS + 2,
        vertical:   r.paddingXS,
      ),
      decoration: BoxDecoration(
        color:        AppColors.primary.withOpacity(0.1),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Text(
        '$count',
        style: TextStyle(
          fontSize:   r.fontXS - 1,
          fontWeight: FontWeight.w700,
          color:      AppColors.primary,
        ),
      ),
    );
  }

  // ==========================================
  // MES PARTAGES
  // ==========================================
  Widget _buildMySharesList(Responsive r) {
    return Obx(() {
      if (controller.myShares.isEmpty) {
        return _buildEmpty(r, 'Aucun partage créé',
            'Partagez vos quiz publiés avec d\'autres joueurs');
      }

      return RefreshIndicator(
        onRefresh: controller.refresh,
        child: ListView.builder(
          padding:   r.pagePaddingAll,
          itemCount: controller.myShares.length,
          itemBuilder: (context, index) {
            final share = controller.myShares[index];
            return _buildShareCard(r, share);
          },
        ),
      );
    });
  }

  Widget _buildShareCard(Responsive r, Map<String, dynamic> share) {
    final quizData  = share['quiz'] as Map<String, dynamic>?;
    final shareCode = share['share_code']?.toString() ?? '';
    final permission = share['permission']?.toString() ?? 'play';
    final useCount   = share['use_count'] ?? 0;
    final maxUses    = share['max_uses'];
    final isActive   = share['is_active'] == true || share['is_active'] == 1;
    final isValid    = share['is_valid'] == true || share['is_valid'] == 1;

    final permColor = switch (permission) {
      'play'      => AppColors.success,
      'duplicate' => AppColors.info,
      'edit'      => AppColors.warning,
      _           => AppColors.textSecondary,
    };

    final permLabel = switch (permission) {
      'play'      => 'Jouer',
      'duplicate' => 'Dupliquer',
      'edit'      => 'Modifier',
      _           => permission,
    };

    return Container(
      margin:  EdgeInsets.only(bottom: r.spaceSM + 4),
      padding: EdgeInsets.all(r.paddingSM + 4),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.radiusMD),
        border: Border.all(
          color: isValid
              ? AppColors.border
              : AppColors.error.withOpacity(0.3),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header : quiz + status
          Row(
            children: [
              Expanded(
                child: Text(
                  quizData?['title']?.toString() ?? 'Quiz',
                  style: TextStyle(
                    fontSize:   r.fontMD,
                    fontWeight: FontWeight.w700,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              if (!isValid)
                Container(
                  padding: EdgeInsets.symmetric(
                    horizontal: r.paddingSM,
                    vertical:   r.paddingXS,
                  ),
                  decoration: BoxDecoration(
                    color:        AppColors.error.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(r.radiusSM),
                  ),
                  child: Text(
                    'Expiré',
                    style: TextStyle(
                      fontSize:   r.fontXS,
                      fontWeight: FontWeight.w600,
                      color:      AppColors.error,
                    ),
                  ),
                ),
            ],
          ),
          SizedBox(height: r.spaceSM),

          // Code de partage
          InkWell(
            onTap: () => controller.copyShareCode(shareCode),
            borderRadius: BorderRadius.circular(r.radiusSM),
            child: Container(
              padding: EdgeInsets.symmetric(
                horizontal: r.paddingSM + 2,
                vertical:   r.paddingXS + 2,
              ),
              decoration: BoxDecoration(
                color:        AppColors.primary.withOpacity(0.06),
                borderRadius: BorderRadius.circular(r.radiusSM),
                border: Border.all(
                  color: AppColors.primary.withOpacity(0.15),
                ),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(Icons.tag, size: r.iconSize(14), color: AppColors.primary),
                  SizedBox(width: r.spaceXS),
                  Text(
                    shareCode,
                    style: TextStyle(
                      fontSize:      r.fontSM,
                      fontWeight:    FontWeight.w700,
                      color:         AppColors.primary,
                      letterSpacing: 2,
                      fontFamily:    'monospace',
                    ),
                  ),
                  SizedBox(width: r.spaceXS),
                  Icon(Icons.copy, size: r.iconSize(12),
                      color: AppColors.primary.withOpacity(0.6)),
                ],
              ),
            ),
          ),
          SizedBox(height: r.spaceSM),

          // Tags
          Wrap(
            spacing:    r.spaceXS + 2,
            runSpacing: r.spaceXS,
            children: [
              _buildTag(r, permLabel, permColor),
              _buildTag(r, maxUses != null
                  ? '$useCount/$maxUses utilisations'
                  : '$useCount utilisations',
                  AppColors.info),
              if (share['expires_at'] != null)
                _buildTag(r, 'Expire ${Helpers.formatDate(
                    share['expires_at']?.toString())}',
                    AppColors.warning),
            ],
          ),
          SizedBox(height: r.spaceSM),

          // Actions
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              if (isActive)
                TextButton.icon(
                  onPressed: () => controller.deleteShare(shareCode),
                  icon: Icon(Icons.block, size: r.iconSize(16),
                      color: AppColors.error),
                  label: Text(
                    'Désactiver',
                    style: TextStyle(
                      fontSize: r.fontXS,
                      color:    AppColors.error,
                    ),
                  ),
                ),
            ],
          ),
        ],
      ),
    );
  }

  // ==========================================
  // PARTAGÉS AVEC MOI
  // ==========================================
  Widget _buildSharedWithMeList(Responsive r) {
    return Obx(() {
      if (controller.sharedWithMe.isEmpty) {
        return _buildEmpty(r, 'Aucun quiz reçu',
            'Les quiz partagés avec vous apparaîtront ici');
      }

      return RefreshIndicator(
        onRefresh: controller.refresh,
        child: ListView.builder(
          padding:   r.pagePaddingAll,
          itemCount: controller.sharedWithMe.length,
          itemBuilder: (context, index) {
            final share = controller.sharedWithMe[index];
            return _buildReceivedCard(r, share);
          },
        ),
      );
    });
  }

  Widget _buildReceivedCard(Responsive r, Map<String, dynamic> share) {
    final quizData = share['quiz'] as Map<String, dynamic>?;
    final sharedBy = share['shared_by']?.toString() ?? 'Anonyme';

    return Container(
      margin:  EdgeInsets.only(bottom: r.spaceSM + 4),
      padding: EdgeInsets.all(r.paddingSM + 4),
      decoration: BoxDecoration(
        color:        AppColors.surface,
        borderRadius: BorderRadius.circular(r.radiusMD),
        border:       Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            quizData?['title']?.toString() ?? 'Quiz',
            style: TextStyle(
              fontSize:   r.fontMD,
              fontWeight: FontWeight.w700,
            ),
          ),
          SizedBox(height: r.spaceXS),
          Text(
            'Partagé par $sharedBy',
            style: TextStyle(fontSize: r.fontXS, color: AppColors.textSecondary),
          ),
          SizedBox(height: r.spaceSM),
          Wrap(
            spacing:    r.spaceXS + 2,
            runSpacing: r.spaceXS,
            children: [
              if (quizData?['category'] != null)
                _buildTag(r, quizData!['category'].toString(), AppColors.primary),
              if (quizData?['difficulty'] != null)
                _buildTag(r, quizData!['difficulty'].toString(), AppColors.warning),
              _buildTag(r, share['permission']?.toString() ?? 'play',
                  AppColors.success),
            ],
          ),
        ],
      ),
    );
  }

  // ==========================================
  // HELPERS
  // ==========================================
  Widget _buildTag(Responsive r, String label, Color color) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: r.paddingSM,
        vertical:   r.paddingXS,
      ),
      decoration: BoxDecoration(
        color:        color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(r.radiusSM),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontSize:   r.fontXS,
          fontWeight: FontWeight.w600,
          color:      color,
        ),
      ),
    );
  }

  Widget _buildEmpty(Responsive r, String title, String subtitle) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.share_outlined,
              size: r.iconSize(64), color: AppColors.textSecondary.withOpacity(0.3)),
          SizedBox(height: r.spaceMD),
          Text(title, style: TextStyle(
              fontSize: r.fontLG, fontWeight: FontWeight.w600,
              color: AppColors.textSecondary)),
          SizedBox(height: r.spaceXS),
          Text(subtitle, style: TextStyle(
              fontSize: r.fontSM, color: AppColors.textSecondary),
              textAlign: TextAlign.center),
        ],
      ),
    );
  }
}