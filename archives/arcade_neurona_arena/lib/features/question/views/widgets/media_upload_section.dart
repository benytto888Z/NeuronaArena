// lib/features/question/views/widgets/media_upload_section.dart

import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:file_picker/file_picker.dart';
import 'package:image_picker/image_picker.dart';
import '../../../../app/theme/app_colors.dart';
import '../../../../core/services/media_service.dart';
import '../../../../core/utils/helpers.dart';
import '../../../../core/utils/responsive.dart';
import '../../controllers/question_form_controller.dart';

class MediaUploadSection extends StatelessWidget {
  final QuestionFormController controller;

  const MediaUploadSection({
    super.key,
    required this.controller,
  });

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Icon(Icons.attach_file_rounded,
                size: r.iconSize(18), color: AppColors.textSecondary),
            SizedBox(width: r.spaceSM),
            Text(
              'Média (optionnel)',
              style: TextStyle(
                fontSize:   r.fontSM + 1,
                fontWeight: FontWeight.w600,
                color:      AppColors.textPrimary,
              ),
            ),
          ],
        ),
        SizedBox(height: r.spaceXS),
        Text(
          'Ajoutez une image à identifier ou un son à écouter',
          style: TextStyle(fontSize: r.fontXS, color: AppColors.textSecondary),
        ),
        SizedBox(height: r.spaceSM + 2),

        Obx(() {
          if (controller.isUploading.value) {
            return _buildUploadProgress(r);
          }
          if (controller.hasMedia) {
            return _buildMediaPreview(r);
          }
          return _buildUploadButtons(r, context);
        }),
      ],
    );
  }

  // ==========================================
  // BOUTONS UPLOAD
  // ==========================================
  Widget _buildUploadButtons(Responsive r, BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: _uploadBtn(
            r:     r,
            icon:  Icons.image_rounded,
            label: 'Image',
            color: AppColors.info,
            onTap: () => _pickImage(context),
          ),
        ),
        SizedBox(width: r.spaceSM),
        Expanded(
          child: _uploadBtn(
            r:     r,
            icon:  Icons.audiotrack_rounded,
            label: 'Audio',
            color: AppColors.secondary,
            onTap: () => _pickAudio(),
          ),
        ),
      ],
    );
  }

  Widget _uploadBtn({
    required Responsive r,
    required IconData icon,
    required String label,
    required Color color,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap:        onTap,
      borderRadius: BorderRadius.circular(r.radiusMD),
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: r.paddingSM + 2,
          vertical:   r.paddingSM + 6,
        ),
        decoration: BoxDecoration(
          color:        color.withOpacity(0.06),
          borderRadius: BorderRadius.circular(r.radiusMD),
          border: Border.all(color: color.withOpacity(0.2)),
        ),
        child: Column(
          children: [
            Icon(icon, size: r.iconSize(28), color: color),
            SizedBox(height: r.spaceXS),
            Text(
              label,
              style: TextStyle(
                fontSize:   r.fontXS,
                fontWeight: FontWeight.w600,
                color:      color,
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ==========================================
  // PROGRESSION UPLOAD
  // ==========================================
  Widget _buildUploadProgress(Responsive r) {
    return Container(
      padding: EdgeInsets.all(r.paddingMD),
      decoration: BoxDecoration(
        color:        AppColors.primary.withOpacity(0.06),
        borderRadius: BorderRadius.circular(r.radiusMD),
        border: Border.all(color: AppColors.primary.withOpacity(0.2)),
      ),
      child: Column(
        children: [
          Row(
            children: [
              SizedBox(
                width: r.iconSize(20), height: r.iconSize(20),
                child: const CircularProgressIndicator(strokeWidth: 2),
              ),
              SizedBox(width: r.spaceSM),
              Expanded(
                child: Text(
                  'Upload en cours...',
                  style: TextStyle(
                    fontSize:   r.fontSM,
                    fontWeight: FontWeight.w600,
                    color:      AppColors.primary,
                  ),
                ),
              ),
              Obx(() => Text(
                '${(controller.uploadProgress.value * 100).toInt()}%',
                style: TextStyle(
                  fontSize:   r.fontSM,
                  fontWeight: FontWeight.w700,
                  color:      AppColors.primary,
                ),
              )),
            ],
          ),
          SizedBox(height: r.spaceSM),
          Obx(() => ClipRRect(
            borderRadius: BorderRadius.circular(r.radiusSM),
            child: LinearProgressIndicator(
              value:           controller.uploadProgress.value,
              minHeight:       4,
              backgroundColor: AppColors.primary.withOpacity(0.15),
              valueColor:      const AlwaysStoppedAnimation(AppColors.primary),
            ),
          )),
        ],
      ),
    );
  }

  // ==========================================
  // PREVIEW MÉDIA
  // ==========================================
  Widget _buildMediaPreview(Responsive r) {
    final isImage = controller.hasImage;
    final color   = isImage ? AppColors.info : AppColors.secondary;

    return Container(
      padding: EdgeInsets.all(r.paddingSM + 4),
      decoration: BoxDecoration(
        color:        color.withOpacity(0.06),
        borderRadius: BorderRadius.circular(r.radiusMD),
        border: Border.all(color: color.withOpacity(0.2)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header
          Row(
            children: [
              Icon(
                isImage ? Icons.image_rounded : Icons.audiotrack_rounded,
                size: r.iconSize(20), color: color,
              ),
              SizedBox(width: r.spaceSM),
              Expanded(
                child: Text(
                  isImage ? 'Image attachée' : 'Audio attaché',
                  style: TextStyle(
                    fontSize:   r.fontSM,
                    fontWeight: FontWeight.w600,
                    color:      color,
                  ),
                ),
              ),
              IconButton(
                icon: Icon(Icons.delete_outline_rounded,
                    size: r.iconSize(18), color: AppColors.error),
                tooltip:       'Supprimer',
                onPressed:     controller.removeMedia,
                visualDensity: VisualDensity.compact,
              ),
            ],
          ),

          // ✅ PREVIEW IMAGE
          if (isImage) ...[
            SizedBox(height: r.spaceSM),

            // Afficher l'URL pour debug
            Obx(() => Padding(
              padding: EdgeInsets.only(bottom: r.spaceXS),
              child: Text(
                controller.mediaUrl.value,
                style: TextStyle(
                  fontSize: r.fontXS - 2,
                  color:    AppColors.textSecondary,
                ),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            )),

            ClipRRect(
              borderRadius: BorderRadius.circular(r.radiusSM),
              child: Obx(() {
                final imageUrl = controller.mediaUrl.value;

                if (imageUrl.isEmpty) {
                  return _buildImageError(r, 'URL vide');
                }

                return Image.network(
                  imageUrl,
                  height: r.scale(160),
                  width:  double.infinity,
                  fit:    BoxFit.cover,
                  loadingBuilder: (context, child, loadingProgress) {
                    if (loadingProgress == null) return child;

                    final progress = loadingProgress.expectedTotalBytes != null
                        ? loadingProgress.cumulativeBytesLoaded /
                        loadingProgress.expectedTotalBytes!
                        : null;

                    return Container(
                      height: r.scale(160),
                      color:  AppColors.background,
                      child: Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            CircularProgressIndicator(
                              value:       progress,
                              strokeWidth: 2,
                            ),
                            SizedBox(height: r.spaceXS),
                            Text(
                              'Chargement...',
                              style: TextStyle(
                                fontSize: r.fontXS,
                                color:    AppColors.textSecondary,
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                  errorBuilder: (context, error, stackTrace) {
                    return _buildImageError(r, error.toString());
                  },
                );
              }),
            ),
          ],

          // ✅ PREVIEW AUDIO
          if (controller.hasAudio) ...[
            SizedBox(height: r.spaceSM),
            Container(
              padding: EdgeInsets.all(r.paddingSM + 4),
              decoration: BoxDecoration(
                color:        AppColors.secondary.withOpacity(0.08),
                borderRadius: BorderRadius.circular(r.radiusSM),
              ),
              child: Row(
                children: [
                  Icon(Icons.play_circle_filled,
                      size: r.iconSize(32), color: AppColors.secondary),
                  SizedBox(width: r.spaceSM),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Fichier audio',
                          style: TextStyle(
                            fontSize:   r.fontSM,
                            fontWeight: FontWeight.w600,
                            color:      AppColors.secondary,
                          ),
                        ),
                        Obx(() => Text(
                          controller.mediaUrl.value.split('/').last,
                          style: TextStyle(
                            fontSize: r.fontXS,
                            color:    AppColors.textSecondary,
                          ),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        )),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ],
      ),
    );
  }

  // ==========================================
  // ERREUR IMAGE
  // ==========================================
  Widget _buildImageError(Responsive r, String error) {
    return Container(
      height:  r.scale(120),
      width:   double.infinity,
      padding: EdgeInsets.all(r.paddingSM),
      decoration: BoxDecoration(
        color:        AppColors.errorLight,
        borderRadius: BorderRadius.circular(r.radiusSM),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.broken_image_rounded,
              size: r.iconSize(28), color: AppColors.error),
          SizedBox(height: r.spaceXS),
          Text(
            'Impossible de charger l\'image',
            style: TextStyle(fontSize: r.fontXS, color: AppColors.error),
          ),
          SizedBox(height: r.spaceXS),
          Text(
            error,
            style: TextStyle(
              fontSize: r.fontXS - 2,
              color:    AppColors.error.withOpacity(0.7),
            ),
            maxLines:  2,
            overflow:  TextOverflow.ellipsis,
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }

  // ==========================================
  // PICK IMAGE
  // ==========================================
  Future<void> _pickImage(BuildContext context) async {
    if (kIsWeb) {
      await _pickImageWeb();
    } else {
      await _pickImageMobile(context);
    }
  }

  // ==========================================
  // PICK IMAGE WEB → bytes uniquement
  // ==========================================
  Future<void> _pickImageWeb() async {
    try {
      final result = await FilePicker.platform.pickFiles(
        type:          FileType.image,
        allowMultiple: false,
        withData:      true,
      );

      if (result == null || result.files.isEmpty) return;

      final file = result.files.first;

      if (file.bytes == null || file.bytes!.isEmpty) {
        Helpers.showError('Impossible de lire le fichier');
        return;
      }

      await _uploadFromBytes(file.bytes!, file.name, 'image');
    } catch (e) {
      Helpers.showError('Erreur : ${e.toString()}');
    }
  }

  // ==========================================
  // PICK IMAGE MOBILE → path
  // ==========================================
  Future<void> _pickImageMobile(BuildContext context) async {
    final r = Responsive(context);

    final source = await showDialog<String>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text('Ajouter une image',
            style: TextStyle(fontSize: r.fontLG, fontWeight: FontWeight.w700)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: Icon(Icons.photo_library, color: AppColors.info),
              title:   Text('Galerie', style: TextStyle(fontSize: r.fontMD)),
              onTap:   () => Navigator.pop(ctx, 'gallery'),
            ),
            ListTile(
              leading: Icon(Icons.camera_alt, color: AppColors.primary),
              title:   Text('Caméra', style: TextStyle(fontSize: r.fontMD)),
              onTap:   () => Navigator.pop(ctx, 'camera'),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Annuler'),
          ),
        ],
      ),
    );

    if (source == null) return;

    try {
      final picker = ImagePicker();
      final XFile? image = await picker.pickImage(
        source:       source == 'camera'
            ? ImageSource.camera
            : ImageSource.gallery,
        maxWidth:     1920,
        maxHeight:    1080,
        imageQuality: 85,
      );

      if (image == null) return;
      await controller.uploadImage(image.path);
    } catch (e) {
      Helpers.showError('Erreur : ${e.toString()}');
    }
  }

  // ==========================================
  // PICK AUDIO → Web = bytes, Mobile = path
  // ==========================================
  Future<void> _pickAudio() async {
    try {
      final result = await FilePicker.platform.pickFiles(
        type:          FileType.audio,
        allowMultiple: false,
        withData:      kIsWeb,
      );

      if (result == null || result.files.isEmpty) return;

      final file = result.files.first;

      if (kIsWeb) {
        if (file.bytes == null || file.bytes!.isEmpty) {
          Helpers.showError('Impossible de lire le fichier');
          return;
        }
        await _uploadFromBytes(file.bytes!, file.name, 'audio');
      } else {
        if (file.path == null) {
          Helpers.showError('Chemin introuvable');
          return;
        }
        await controller.uploadAudio(file.path!);
      }
    } catch (e) {
      Helpers.showError('Erreur : ${e.toString()}');
    }
  }

  // ==========================================
  // UPLOAD DEPUIS BYTES (WEB)
  // ==========================================
  Future<void> _uploadFromBytes(
      List<int> bytes,
      String fileName,
      String type,
      ) async {
    controller.isUploading.value    = true;
    controller.uploadProgress.value = 0.0;

    try {
      final mediaService = Get.find<MediaService>();
      Map<String, dynamic> result;

      if (type == 'image') {
        result = await mediaService.uploadImageBytes(
          bytes:    bytes,
          fileName: fileName,
        );
      } else {
        result = await mediaService.uploadAudioBytes(
          bytes:    bytes,
          fileName: fileName,
        );
      }

      controller.mediaType.value = type;
      controller.mediaUrl.value  = result['url'] ?? '';

      Helpers.showSuccess(
        '${type == 'image' ? 'Image' : 'Audio'} uploadé avec succès !',
      );
    } catch (e) {
      Helpers.showError(e.toString().replaceAll('Exception: ', ''));
    } finally {
      controller.isUploading.value    = false;
      controller.uploadProgress.value = 0.0;
    }
  }
}