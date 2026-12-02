// lib/features/library/views/library_view.dart

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import '../../../app/routes/app_routes.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/utils/responsive.dart';
import '../../../shared/widgets/common/na_loading.dart';
import '../../../shared/widgets/layout/main_layout.dart';
import '../controllers/library_controller.dart';

class LibraryView extends StatefulWidget {
  const LibraryView({super.key});

  @override
  State<LibraryView> createState() => _LibraryViewState();
}

class _LibraryViewState extends State<LibraryView> {
  late final LibraryController controller;

  @override
  void initState() {
    super.initState();
    controller = Get.put(LibraryController());
  }

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return MainLayout(
      title:        'Bibliothèque',
      currentRoute: AppRoutes.library,
      actions: [
        IconButton(
          icon:      Icon(Icons.refresh, size: r.iconMD),
          onPressed: controller.refreshQuizzes,
        ),
      ],
      body: Obx(() {
        if (controller.isLoading.value && controller.quizzes.isEmpty) {
          return const NaLoading(message: 'Chargement de la bibliothèque...');
        }

        return CustomScrollView(
          controller: controller.scrollController,
          slivers: [
            // Recherche
            SliverToBoxAdapter(child: _buildSearchBar(r)),

            // Filtres
            SliverToBoxAdapter(child: _buildFilters(r)),

            // Compteur
            SliverToBoxAdapter(child: _buildCounter(r)),

            // Grille
            controller.quizzes.isEmpty
                ? SliverToBoxAdapter(child: _buildEmpty(r))
                : _buildGrid(r),

            // Loading more
            if (controller.isLoadingMore.value)
              SliverToBoxAdapter(
                child: Padding(
                  padding: EdgeInsets.all(r.paddingLG),
                  child: NaLoading.inline(context),
                ),
              ),

            SliverToBoxAdapter(child: SizedBox(height: r.paddingXXL)),
          ],
        );
      }),
    );
  }

  // ==========================================
  // RECHERCHE
  // ==========================================
  Widget _buildSearchBar(Responsive r) {
    return Padding(
      padding: EdgeInsets.fromLTRB(r.pagePadding, r.pagePadding, r.pagePadding, 0),
      child: SizedBox(
        height: r.inputHeight,
        child: TextField(
          controller: controller.searchController,
          onChanged:  controller.onSearchChanged,
          style: TextStyle(fontSize: r.fontMD),
          decoration: InputDecoration(
            hintText:  'Rechercher un quiz...',
            hintStyle: TextStyle(fontSize: r.fontSM, color: AppColors.textHint),
            prefixIcon: Icon(Icons.search, size: r.iconSize(20)),
            suffixIcon: Obx(() {
              if (controller.searchQuery.value.isEmpty) return const SizedBox.shrink();
              return IconButton(
                icon: Icon(Icons.clear, size: r.iconSize(18)),
                onPressed: controller.clearSearch,
              );
            }),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(r.inputRadius),
              borderSide: const BorderSide(color: AppColors.border),
            ),
          ),
        ),
      ),
    );
  }

  // ==========================================
  // FILTRES
  // ==========================================
  Widget _buildFilters(Responsive r) {
    return Padding(
      padding: EdgeInsets.fromLTRB(r.pagePadding, r.spaceSM + 2, r.pagePadding, 0),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Obx(() => Row(
          children: [
            // Tri
            _filterChip(r, '🔥 Populaires', controller.sortBy.value == 'popular',
                    () => controller.setSortBy('popular')),
            _filterChip(r, '🆕 Récents', controller.sortBy.value == 'newest',
                    () => controller.setSortBy('newest')),
            SizedBox(width: r.spaceSM),
            Container(width: 1, height: r.fontSize(20), color: AppColors.border),
            SizedBox(width: r.spaceSM),

            // Difficulté
            _filterChip(r, 'Facile', controller.difficultyFilter.value == 'easy',
                    () => controller.setDifficultyFilter('easy'),
                color: AppColors.easy),
            _filterChip(r, 'Moyen', controller.difficultyFilter.value == 'medium',
                    () => controller.setDifficultyFilter('medium'),
                color: AppColors.medium),
            _filterChip(r, 'Difficile', controller.difficultyFilter.value == 'hard',
                    () => controller.setDifficultyFilter('hard'),
                color: AppColors.hard),

            if (controller.hasActiveFilters) ...[
              SizedBox(width: r.spaceSM),
              ActionChip(
                label: Text('Effacer', style: TextStyle(fontSize: r.fontXS)),
                avatar: Icon(Icons.clear, size: r.iconSize(14)),
                onPressed: controller.clearFilters,
                backgroundColor: AppColors.errorLight,
                side: BorderSide.none,
              ),
            ],
          ],
        )),
      ),
    );
  }

  Widget _filterChip(Responsive r, String label, bool active, VoidCallback onTap,
      {Color? color}) {
    return Padding(
      padding: EdgeInsets.only(right: r.spaceXS),
      child: FilterChip(
        label: Text(label, style: TextStyle(
          fontSize: r.fontXS + 1,
          color: active ? Colors.white : AppColors.textPrimary,
        )),
        selected:        active,
        onSelected:      (_) => onTap(),
        selectedColor:   color ?? AppColors.primary,
        checkmarkColor:  Colors.white,
        backgroundColor: AppColors.background,
        side:            BorderSide.none,
        visualDensity:   VisualDensity.compact,
      ),
    );
  }

  // ==========================================
  // COMPTEUR
  // ==========================================
  Widget _buildCounter(Responsive r) {
    return Padding(
      padding: EdgeInsets.fromLTRB(r.pagePadding, r.spaceSM, r.pagePadding, r.spaceSM),
      child: Obx(() => Text(
        '${controller.totalItems.value} quiz disponibles',
        style: TextStyle(
          fontSize:   r.fontSM,
          fontWeight: FontWeight.w600,
          color:      AppColors.textSecondary,
        ),
      )),
    );
  }

  // ==========================================
  // GRILLE
  // ==========================================
  Widget _buildGrid(Responsive r) {
    return SliverPadding(
      padding: r.pagePaddingHorizontal,
      sliver: SliverGrid(
        gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount:  r.gridColumns,
          mainAxisSpacing:  r.gridSpacing,
          crossAxisSpacing: r.gridSpacing,
          mainAxisExtent:   200,
        ),
        delegate: SliverChildBuilderDelegate(
              (context, index) => _buildLibraryCard(r, controller.quizzes[index]),
          childCount: controller.quizzes.length,
        ),
      ),
    );
  }

  // ==========================================
  // CARD QUIZ BIBLIOTHÈQUE
  // ==========================================
  Widget _buildLibraryCard(Responsive r, Map<String, dynamic> quiz) {
    final quizId   = quiz['quiz_id']?.toString() ?? '';
    final title    = quiz['title']?.toString() ?? '';
    final author   = quiz['author']?.toString() ?? 'Anonyme';
    final category = quiz['category'] as Map<String, dynamic>?;
    final count    = quiz['question_count'] ?? 0;
    final plays    = quiz['play_count'] ?? 0;

    return InkWell(
      onTap: () {
        Clipboard.setData(ClipboardData(text: quizId));
        controller.copyQuizId(quizId);
      },
      borderRadius: BorderRadius.circular(r.cardRadius),
      child: Container(
        padding: EdgeInsets.all(r.paddingSM + 4),
        decoration: BoxDecoration(
          color:        AppColors.surface,
          borderRadius: BorderRadius.circular(r.cardRadius),
          border:       Border.all(color: AppColors.border),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Catégorie
            Row(
              children: [
                if (category?['icon'] != null)
                  Text(category!['icon'].toString(),
                      style: TextStyle(fontSize: r.fontSize(18))),
                SizedBox(width: r.spaceXS),
                Expanded(
                  child: Text(
                    category?['name']?.toString() ?? 'Général',
                    style: TextStyle(
                      fontSize:   r.fontXS,
                      fontWeight: FontWeight.w600,
                      color:      AppColors.primary,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              ],
            ),
            SizedBox(height: r.spaceSM),

            // Titre
            Expanded(
              child: Text(
                title,
                style: TextStyle(
                  fontSize:   r.fontMD,
                  fontWeight: FontWeight.w700,
                ),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
            ),

            // Quiz ID
            Container(
              padding: EdgeInsets.symmetric(
                horizontal: r.paddingSM,
                vertical:   r.paddingXS,
              ),
              decoration: BoxDecoration(
                color:        AppColors.primary.withOpacity(0.06),
                borderRadius: BorderRadius.circular(r.radiusSM),
              ),
              child: Text(
                quizId,
                style: TextStyle(
                  fontSize:      r.fontXS,
                  fontWeight:    FontWeight.w700,
                  color:         AppColors.primary,
                  letterSpacing: 1.5,
                  fontFamily:    'monospace',
                ),
              ),
            ),
            SizedBox(height: r.spaceSM),

            // Footer
            Row(
              children: [
                Icon(Icons.person_outline, size: r.iconSize(12),
                    color: AppColors.textSecondary),
                SizedBox(width: r.spaceXS),
                Expanded(
                  child: Text(
                    author,
                    style: TextStyle(fontSize: r.fontXS,
                        color: AppColors.textSecondary),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                Icon(Icons.help_outline, size: r.iconSize(12),
                    color: AppColors.textSecondary),
                SizedBox(width: r.spaceXS / 2),
                Text('$count', style: TextStyle(fontSize: r.fontXS,
                    color: AppColors.textSecondary)),
                SizedBox(width: r.spaceSM),
                Icon(Icons.play_arrow, size: r.iconSize(12),
                    color: AppColors.textSecondary),
                SizedBox(width: r.spaceXS / 2),
                Text('$plays', style: TextStyle(fontSize: r.fontXS,
                    color: AppColors.textSecondary)),
              ],
            ),
          ],
        ),
      ),
    );
  }

  // ==========================================
  // EMPTY
  // ==========================================
  Widget _buildEmpty(Responsive r) {
    return Center(
      child: Padding(
        padding: EdgeInsets.all(r.paddingXL),
        child: Column(
          children: [
            SizedBox(height: r.spaceXL),
            Icon(Icons.public_off, size: r.iconSize(64),
                color: AppColors.textSecondary.withOpacity(0.3)),
            SizedBox(height: r.spaceMD),
            Text('Aucun quiz trouvé',
                style: TextStyle(fontSize: r.fontLG, fontWeight: FontWeight.w600,
                    color: AppColors.textSecondary)),
          ],
        ),
      ),
    );
  }
}