import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/quiz_form_controller.dart';
import '../../../core/utils/dimens.dart';


class QuizFormScreen extends StatefulWidget {
  const QuizFormScreen({super.key});

  @override
  State<QuizFormScreen> createState() => _QuizFormScreenState();
}

class _QuizFormScreenState extends State<QuizFormScreen> {
  late QuizFormController controller;

  @override
  void initState() {
    super.initState();
    if (Get.isRegistered<QuizFormController>()) {
      controller = Get.find<QuizFormController>();
      controller.resetControllers();
    } else {
      controller = Get.put(QuizFormController());
    }
  }

  @override
  void dispose() {
    // Le contrôleur gère lui-même ses dispos dans onClose
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(controller.quizId.value.isEmpty ? 'Nouveau Quiz' : 'Modifier Quiz'),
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
              children: [
                // Titre
                TextFormField(
                  controller: controller.titleController,
                  decoration: const InputDecoration(labelText: 'Titre du quiz'),
                  validator: (v) => v == null || v.isEmpty ? 'Requis' : null,
                ),
                SizedBox(height: Dimens.sixTeen),

                // Description
                TextFormField(
                  controller: controller.descriptionController,
                  decoration: const InputDecoration(labelText: 'Description'),
                  maxLines: 3,
                ),
                SizedBox(height: Dimens.sixTeen),

                // Catégorie
                Obx(() => DropdownButtonFormField<int>(
                  value: controller.selectedCategory.value,
                  items: [
                    const DropdownMenuItem(value: null, child: Text('Aucune catégorie')),
                    ...controller.categories.map((cat) => DropdownMenuItem(
                      value: cat.id,
                      child: Text(cat.name),
                    )),
                  ],
                  onChanged: controller.onCategoryChanged,
                  decoration: const InputDecoration(labelText: 'Catégorie'),
                )),
                SizedBox(height: Dimens.sixTeen),

                // Sous-catégorie (dynamique)
                Obx(() => DropdownButtonFormField<int>(
                  value: controller.selectedSubcategory.value,
                  items: [
                    const DropdownMenuItem(value: null, child: Text('Aucune sous-catégorie')),
                    ...controller.subcategories.map((sub) => DropdownMenuItem(
                      value: sub.id,
                      child: Text(sub.name),
                    )),
                  ],
                  onChanged: (v) => controller.selectedSubcategory.value = v,
                  decoration: const InputDecoration(labelText: 'Sous-catégorie'),
                )),
                SizedBox(height: Dimens.sixTeen),

                // Langue
                DropdownButtonFormField<String>(
                  value: controller.selectedLanguage.value,
                  items: const [
                    DropdownMenuItem(value: 'fr', child: Text('Français')),
                    DropdownMenuItem(value: 'en', child: Text('English')),
                    DropdownMenuItem(value: 'es', child: Text('Español')),
                    DropdownMenuItem(value: 'de', child: Text('Deutsch')),
                  ],
                  onChanged: (v) => controller.selectedLanguage.value = v!,
                  decoration: const InputDecoration(labelText: 'Langue'),
                ),
                SizedBox(height: Dimens.sixTeen),

                // Difficulté
                DropdownButtonFormField<String>(
                  value: controller.selectedDifficulty.value,
                  items: const [
                    DropdownMenuItem(value: 'facile', child: Text('Facile')),
                    DropdownMenuItem(value: 'moyen', child: Text('Moyen')),
                    DropdownMenuItem(value: 'difficile', child: Text('Difficile')),
                  ],
                  onChanged: (v) => controller.selectedDifficulty.value = v!,
                  decoration: const InputDecoration(labelText: 'Difficulté'),
                ),
                SizedBox(height: Dimens.sixTeen),

                // Mode de jeu
                DropdownButtonFormField<String>(
                  value: controller.selectedGameMode.value,
                  items: const [
                    DropdownMenuItem(value: '1_player', child: Text('1 Joueur')),
                    DropdownMenuItem(value: '2_players', child: Text('2 Joueurs')),
                    DropdownMenuItem(value: '3_players', child: Text('3 Joueurs')),
                    DropdownMenuItem(value: '4_players', child: Text('4 Joueurs')),
                  ],
                  onChanged: (v) => controller.selectedGameMode.value = v!,
                  decoration: const InputDecoration(labelText: 'Mode de jeu'),
                ),
                SizedBox(height: Dimens.sixTeen),

                // Visibilité
                Obx(() => SwitchListTile(
                  title: const Text('Quiz public'),
                  value: controller.isPublic.value,
                  onChanged: (v) => controller.isPublic.value = v,
                )),
                SizedBox(height: Dimens.thirtyTwo),

                // Bouton de sauvegarde
                SizedBox(
                  width: double.infinity,
                  height: Dimens.fifty,
                  child: ElevatedButton(
                    onPressed: controller.saveQuiz,
                    child: Text(controller.quizId.value.isEmpty ? 'Créer' : 'Mettre à jour'),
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