// lib/features/share/controllers/share_controller.dart

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import '../../../app/theme/app_colors.dart';
import '../../../core/services/share_service.dart';
import '../../../core/utils/helpers.dart';

class ShareController extends GetxController
    with GetSingleTickerProviderStateMixin {

  final ShareService _shareService = Get.find<ShareService>();

  // ==========================================
  // ÉTATS
  // ==========================================
  final RxBool isLoading      = true.obs;
  final RxBool isCreating     = false.obs;
  final RxString error        = ''.obs;
  final RxInt activeTab       = 0.obs;
  late TabController tabController;

  // Mes partages
  final RxList<Map<String, dynamic>> myShares = <Map<String, dynamic>>[].obs;

  // Partagés avec moi
  final RxList<Map<String, dynamic>> sharedWithMe = <Map<String, dynamic>>[].obs;

  @override
  void onInit() {
    super.onInit();
    tabController = TabController(length: 2, vsync: this);
    tabController.addListener(() {
      activeTab.value = tabController.index;
    });
    fetchData();
  }

  // ==========================================
  // CHARGER LES DONNÉES
  // ==========================================
  Future<void> fetchData() async {
    isLoading.value = true;
    error.value     = '';

    try {
      final sharesResult = await _shareService.getMyShares();
      myShares.value = List<Map<String, dynamic>>.from(
        sharesResult['data'] ?? [],
      );

      final sharedResult = await _shareService.getSharedWithMe();
      sharedWithMe.value = List<Map<String, dynamic>>.from(
        sharedResult['data'] ?? [],
      );
    } catch (e) {
      error.value = e.toString().replaceAll('Exception: ', '');
    } finally {
      isLoading.value = false;
    }
  }

  Future<void> refresh() async => await fetchData();

  // ==========================================
  // CRÉER UN PARTAGE
  // ==========================================
  Future<void> createShare({
    required String quizId,
    required String quizTitle,
  }) async {
    final result = await Get.dialog<Map<String, dynamic>>(
      _CreateShareDialog(
        quizId:    quizId,
        quizTitle: quizTitle,
      ),
    );

    if (result == null) return;

    isCreating.value = true;

    try {
      final data = await _shareService.createShare(
        quizId:        quizId,
        permission:    result['permission'] ?? 'play',
        maxUses:       result['max_uses'],
        expiresInDays: result['expires_in'],
      );

      final shareCode = data['share_code'] ?? '';
      Helpers.showSuccess('Partage créé ! Code : $shareCode');

      // Copier le code
      Clipboard.setData(ClipboardData(text: shareCode));

      await refresh();
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    } finally {
      isCreating.value = false;
    }
  }

  // ==========================================
  // DÉSACTIVER UN PARTAGE
  // ==========================================
  Future<void> deleteShare(String shareCode) async {
    final confirm = await Helpers.showConfirmDialog(
      title:        'Désactiver le partage',
      message:      'Le code $shareCode ne sera plus utilisable.',
      confirmText:  'Désactiver',
      confirmColor: AppColors.error,
    );

    if (!confirm) return;

    try {
      await _shareService.deleteShare(shareCode);
      Helpers.showSuccess('Partage désactivé');
      myShares.removeWhere((s) => s['share_code'] == shareCode);
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    }
  }

  // ==========================================
  // COPIER LE CODE
  // ==========================================
  void copyShareCode(String code) {
    Clipboard.setData(ClipboardData(text: code));
    Helpers.showSuccess('Code copié : $code');
  }

  @override
  void onClose() {
    tabController.dispose();
    super.onClose();
  }
}

// ==========================================
// DIALOG CRÉATION DE PARTAGE
// ==========================================
class _CreateShareDialog extends StatefulWidget {
  final String quizId;
  final String quizTitle;

  const _CreateShareDialog({
    required this.quizId,
    required this.quizTitle,
  });

  @override
  State<_CreateShareDialog> createState() => _CreateShareDialogState();
}

class _CreateShareDialogState extends State<_CreateShareDialog> {
  String _permission = 'play';
  int? _maxUses;
  int? _expiresIn;

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: const Text('Partager le quiz'),
      content: SingleChildScrollView(
        child: Column(
          mainAxisSize:      MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              widget.quizTitle,
              style: const TextStyle(fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 20),

            const Text('Permission', style: TextStyle(fontWeight: FontWeight.w600)),
            const SizedBox(height: 8),
            _buildPermissionSelector(),
            const SizedBox(height: 16),

            const Text('Limite d\'utilisations', style: TextStyle(fontWeight: FontWeight.w600)),
            const SizedBox(height: 8),
            _buildMaxUsesSelector(),
            const SizedBox(height: 16),

            const Text('Expiration', style: TextStyle(fontWeight: FontWeight.w600)),
            const SizedBox(height: 8),
            _buildExpirationSelector(),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Get.back(),
          child: const Text('Annuler'),
        ),
        ElevatedButton(
          onPressed: () => Get.back(result: {
            'permission': _permission,
            'max_uses':   _maxUses,
            'expires_in': _expiresIn,
          }),
          child: const Text('Créer le partage'),
        ),
      ],
    );
  }

  Widget _buildPermissionSelector() {
    return Wrap(
      spacing: 8,
      children: [
        ChoiceChip(
          label: const Text('Jouer'),
          selected: _permission == 'play',
          onSelected: (_) => setState(() => _permission = 'play'),
        ),
        ChoiceChip(
          label: const Text('Dupliquer'),
          selected: _permission == 'duplicate',
          onSelected: (_) => setState(() => _permission = 'duplicate'),
        ),
        ChoiceChip(
          label: const Text('Modifier'),
          selected: _permission == 'edit',
          onSelected: (_) => setState(() => _permission = 'edit'),
        ),
      ],
    );
  }

  Widget _buildMaxUsesSelector() {
    return Wrap(
      spacing: 8,
      children: [null, 10, 50, 100].map((v) {
        return ChoiceChip(
          label: Text(v == null ? 'Illimité' : '$v fois'),
          selected: _maxUses == v,
          onSelected: (_) => setState(() => _maxUses = v),
        );
      }).toList(),
    );
  }

  Widget _buildExpirationSelector() {
    return Wrap(
      spacing: 8,
      children: [null, 7, 30, 90].map((v) {
        return ChoiceChip(
          label: Text(v == null ? 'Jamais' : '$v jours'),
          selected: _expiresIn == v,
          onSelected: (_) => setState(() => _expiresIn = v),
        );
      }).toList(),
    );
  }
}