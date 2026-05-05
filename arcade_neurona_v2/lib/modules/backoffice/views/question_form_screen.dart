import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import '../controllers/question_form_controller.dart';
import '../../../core/styles/app_styles.dart';
import '../../../core/utils/dimens.dart';
import 'answers_editor.dart';  // ← import du widget AnswersEditor

class QuestionFormScreen extends StatelessWidget {
  const QuestionFormScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Get.put(QuestionFormController());

    return Scaffold(
      appBar: AppBar(
        title: Text(controller.isEditing.value ? 'Modifier la question' : 'Nouvelle question'),
        centerTitle: true,
      ),
      body: Obx(() {
        if (controller.isLoading.value) {
          return const Center(child: CircularProgressIndicator());
        }
        return Form(
          key: controller.formKey,
          child: SingleChildScrollView(
            padding: EdgeInsets.all(Dimens.sixTeen),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Round
                DropdownButtonFormField<int>(
                  value: controller.roundNumber.value,
                  items: const [
                    DropdownMenuItem(value: 1, child: Text('Round 1 - La Sélection')),
                    DropdownMenuItem(value: 2, child: Text('Round 2 - Hot Challenge')),
                    DropdownMenuItem(value: 3, child: Text('Round 3 - Le Défi')),
                    DropdownMenuItem(value: 4, child: Text('Round 4 - Finale Ultime')),
                  ],
                  onChanged: (v) => controller.roundNumber.value = v!,
                  decoration: const InputDecoration(labelText: 'Round'),
                ),
                SizedBox(height: Dimens.sixTeen),

                // Question text
                TextFormField(
                  controller: controller.textController,
                  decoration: const InputDecoration(labelText: 'Question'),
                  maxLines: 3,
                  validator: (v) => v == null || v.isEmpty ? 'Requis' : null,
                ),
                SizedBox(height: Dimens.sixTeen),

                // Media type + upload
                Row(
                  children: [
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        value: controller.mediaType.value,
                        items: const [
                          DropdownMenuItem(value: 'none', child: Text('Aucun média')),
                          DropdownMenuItem(value: 'image', child: Text('Image')),
                          DropdownMenuItem(value: 'audio', child: Text('Audio')),
                        ],
                        onChanged: (v) => controller.mediaType.value = v!,
                        decoration: const InputDecoration(labelText: 'Type de média'),
                      ),
                    ),
                    SizedBox(width: Dimens.sixTeen),
                    if (controller.mediaType.value != 'none')
                      Expanded(
                        child: ElevatedButton.icon(
                          onPressed: controller.pickMediaFile,
                          icon: const Icon(Icons.upload_file),
                          label: Text(controller.mediaFile.value == null ? 'Choisir' : 'Remplacer'),
                        ),
                      ),
                  ],
                ),
                if (controller.mediaUrl.value.isNotEmpty)
                  Padding(
                    padding: EdgeInsets.only(top: Dimens.eight),
                    child: Text('Média actuel: ${controller.mediaUrl.value}', style: AppStyles.style12NormalGrey),
                  ),
                SizedBox(height: Dimens.sixTeen),

                // Difficulté
                DropdownButtonFormField<String>(
                  value: controller.difficulty.value,
                  items: const [
                    DropdownMenuItem(value: 'facile', child: Text('Facile')),
                    DropdownMenuItem(value: 'moyen', child: Text('Moyen')),
                    DropdownMenuItem(value: 'difficile', child: Text('Difficile')),
                  ],
                  onChanged: (v) => controller.difficulty.value = v!,
                  decoration: const InputDecoration(labelText: 'Difficulté'),
                ),
                SizedBox(height: Dimens.sixTeen),

                // Timer
                TextFormField(
                  controller: controller.timerController,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(labelText: 'Timer (secondes)'),
                  validator: (v) {
                    if (v == null || v.isEmpty) return null;
                    if (int.tryParse(v) == null) return 'Nombre requis';
                    return null;
                  },
                ),
                SizedBox(height: Dimens.sixTeen),

                // Explication
                TextFormField(
                  controller: controller.explanationController,
                  decoration: const InputDecoration(labelText: 'Explication (optionnelle)'),
                  maxLines: 2,
                ),
                SizedBox(height: Dimens.twentyFour),

                // Réponses
                const Text('Réponses (A, B, C, D)', style: TextStyle(fontWeight: FontWeight.bold)),
                SizedBox(height: Dimens.eight),
                AnswersEditor(controller: controller),
                SizedBox(height: Dimens.twentyFour),

                // Bouton sauvegarder
                SizedBox(
                  width: double.infinity,
                  height: Dimens.fifty,
                  child: ElevatedButton(
                    onPressed: controller.saveQuestion,
                    child: Text(controller.isEditing.value ? 'Mettre à jour' : 'Créer'),
                  ),
                ),
              ],
            ),
          ),
        );
      }),
    );
  }
}