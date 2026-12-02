// lib/features/quiz/views/widgets/quiz_filter_bar.dart

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/utils/responsive.dart';
import '../../controllers/quiz_list_controller.dart';

class QuizFilterBar extends GetView<QuizListController> {
  const QuizFilterBar({super.key});

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // ==========================================
        // RECHERCHE
        // ==========================================
        _buildSearchField(r),
        SizedBox(height: r.spaceSM + 2),

        // ==========================================
        // FILTRES
        // ==========================================
        _buildFilterChips(r),
        SizedBox(height: r.spaceSM),

        // ==========================================
        // TRI + COMPTEUR
        // ==========================================
        _buildSortBar(r),
      ],
    );
  }

  // ==========================================
  // CHAMP DE RECHERCHE
  // ==========================================
  Widget _buildSearchField(Responsive r) {
    return SizedBox(
      height: r.inputHeight,
      child: TextField(
        controller: controller.searchController,
        onChanged:  controller.onSearchChanged,
        style: TextStyle(fontSize: r.fontMD),
        decoration: InputDecoration(
          hintText: 'Rechercher un quiz (titre ou code)...',
          hintStyle: TextStyle(
            fontSize: r.fontSM,
            color:    AppColors.textHint,
          ),
          prefixIcon: Icon(
            Icons.search,
            size: r.iconSize(20),
          ),
          suffixIcon: Obx(() {
            if (controller.searchQuery.value.isEmpty) {
              return const SizedBox.shrink();
            }
            return IconButton(
              icon: Icon(Icons.clear, size: r.iconSize(18)),
              onPressed: controller.clearSearch,
            );
          }),
          contentPadding: EdgeInsets.symmetric(
            horizontal: r.paddingMD,
            vertical:   r.paddingSM + 4,
          ),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(r.inputRadius),
            borderSide: const BorderSide(color: AppColors.border),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(r.inputRadius),
            borderSide: const BorderSide(color: AppColors.border),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(r.inputRadius),
            borderSide: const BorderSide(color: AppColors.primary),
          ),
        ),
      ),
    );
  }

  // ==========================================
  // FILTER CHIPS
  // ==========================================
  Widget _buildFilterChips(Responsive r) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Obx(() => Row(
        children: [
          // Status filters
          _buildFilterChip(
            r:        r,
            label:    'Tous',
            isActive: controller.statusFilter.value.isEmpty,
            onTap:    () => controller.setStatusFilter(''),
          ),
          SizedBox(width: r.spaceXS),
          _buildFilterChip(
            r:        r,
            label:    'Brouillons',
            isActive: controller.statusFilter.value == 'draft',
            onTap:    () => controller.setStatusFilter('draft'),
            color:    AppColors.warning,
          ),
          SizedBox(width: r.spaceXS),
          _buildFilterChip(
            r:        r,
            label:    'Publiés',
            isActive: controller.statusFilter.value == 'published',
            onTap:    () => controller.setStatusFilter('published'),
            color:    AppColors.success,
          ),

          SizedBox(width: r.spaceSM),
          Container(
            width:  1,
            height: r.fontSize(24),
            color:  AppColors.border,
          ),
          SizedBox(width: r.spaceSM),

          // Source filters
          _buildFilterChip(
            r:        r,
            label:    'Manuel',
            isActive: controller.sourceFilter.value == 'manual',
            onTap:    () => controller.setSourceFilter('manual'),
            icon:     Icons.edit_note,
          ),
          SizedBox(width: r.spaceXS),
          _buildFilterChip(
            r:        r,
            label:    'DeepSeek',
            isActive: controller.sourceFilter.value == 'deepseek',
            onTap:    () => controller.setSourceFilter('deepseek'),
            icon:     Icons.auto_awesome,
            color:    AppColors.secondary,
          ),

          // Clear all
          if (controller.hasActiveFilters) ...[
            SizedBox(width: r.spaceSM),
            ActionChip(
              label: Text(
                'Effacer',
                style: TextStyle(fontSize: r.fontXS),
              ),
              avatar: Icon(Icons.clear, size: r.iconSize(14)),
              onPressed: controller.clearFilters,
              backgroundColor: AppColors.errorLight,
              side: BorderSide.none,
              padding: EdgeInsets.symmetric(horizontal: r.paddingXS),
              visualDensity: VisualDensity.compact,
            ),
          ],
        ],
      )),
    );
  }

  Widget _buildFilterChip({
    required Responsive r,
    required String label,
    required bool isActive,
    required VoidCallback onTap,
    Color? color,
    IconData? icon,
  }) {
    final chipColor = color ?? AppColors.primary;

    return FilterChip(
      label: Text(
        label,
        style: TextStyle(
          fontSize:   r.fontXS + 1,
          fontWeight: FontWeight.w500,
          color:      isActive ? Colors.white : AppColors.textPrimary,
        ),
      ),
      avatar: icon != null
          ? Icon(
        icon,
        size:  r.iconSize(14),
        color: isActive ? Colors.white : chipColor,
      )
          : null,
      selected:        isActive,
      onSelected:      (_) => onTap(),
      selectedColor:   chipColor,
      checkmarkColor:  Colors.white,
      backgroundColor: AppColors.background,
      side:            BorderSide.none,
      padding:         EdgeInsets.symmetric(horizontal: r.paddingXS),
      visualDensity:   VisualDensity.compact,
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
    );
  }

  // ==========================================
  // SORT BAR
  // ==========================================
  Widget _buildSortBar(Responsive r) {
    return Obx(() => Row(
      children: [
        // Compteur
        Text(
          '${controller.totalItems.value} quiz',
          style: TextStyle(
            fontSize:   r.fontSM,
            fontWeight: FontWeight.w600,
            color:      AppColors.textSecondary,
          ),
        ),
        const Spacer(),

        // Tri
        Text(
          'Trier : ',
          style: TextStyle(
            fontSize: r.fontXS,
            color:    AppColors.textSecondary,
          ),
        ),
        _buildSortChip(r, 'Date', 'created_at'),
        SizedBox(width: r.spaceXS),
        _buildSortChip(r, 'Titre', 'title'),
        SizedBox(width: r.spaceXS),
        _buildSortChip(r, 'Parties', 'play_count'),
      ],
    ));
  }

  Widget _buildSortChip(Responsive r, String label, String field) {
    return Obx(() {
      final isActive = controller.sortBy.value == field;
      final isDesc   = controller.sortDir.value == 'desc';

      return InkWell(
        onTap: () => controller.setSortBy(field),
        borderRadius: BorderRadius.circular(r.radiusSM),
        child: Container(
          padding: EdgeInsets.symmetric(
            horizontal: r.paddingSM,
            vertical:   r.paddingXS,
          ),
          decoration: BoxDecoration(
            color: isActive
                ? AppColors.primary.withOpacity(0.1)
                : Colors.transparent,
            borderRadius: BorderRadius.circular(r.radiusSM),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                label,
                style: TextStyle(
                  fontSize:   r.fontXS,
                  fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
                  color:      isActive
                      ? AppColors.primary
                      : AppColors.textSecondary,
                ),
              ),
              if (isActive) ...[
                SizedBox(width: r.spaceXS / 2),
                Icon(
                  isDesc ? Icons.arrow_downward : Icons.arrow_upward,
                  size:  r.iconSize(10),
                  color: AppColors.primary,
                ),
              ],
            ],
          ),
        ),
      );
    });
  }
}