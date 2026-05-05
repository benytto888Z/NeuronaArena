import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import '../../../routes/app_pages.dart';
import '../../../shared/services/api_service.dart';
import '../../../core/values/color_values.dart';
import '../../../core/styles/app_styles.dart';
import '../../../core/utils/dimens.dart';
import '../../../core/utils/helpers.dart';
import '../../../shared/models/category_model.dart';
import '../../backoffice/controllers/dashboard_controller.dart';
import '../../backoffice/controllers/quiz_controller.dart';

class NeuroBotGenerateScreen extends StatefulWidget {
  const NeuroBotGenerateScreen({super.key});

  @override
  State<NeuroBotGenerateScreen> createState() => _NeuroBotGenerateScreenState();
}

class _NeuroBotGenerateScreenState extends State<NeuroBotGenerateScreen> {
  final ApiService _api = Get.find();

  final formKey = GlobalKey<FormState>();

  // Paramètres
  final gameMode = '3_players'.obs;
  final categoryId = Rxn<int>();
  final subcategoryId = Rxn<int>();
  final language = 'fr'.obs;
  final difficulty = 'moyen'.obs;
  final customTopic = ''.obs;
  final title = ''.obs;

  // États de chargement
  final isLoading = false.obs;
  final isGenerating = false.obs;
  final isLoadingSubcategories = false.obs;
  final currentMessage = ''.obs;

  // Listes pour les dropdowns
  final categories = <CategoryModel>[].obs;
  final subcategories = <SubCategoryModel>[].obs;

  @override
  void initState() {
    super.initState();
    loadCategories();
  }

  Future<void> loadCategories() async {
    try {
      categories.value = await _api.getCategories();
    } catch (e) {
      Helpers.showError('Erreur chargement catégories');
    }
  }

  Future<void> onCategoryChanged(int? catId) async {
    categoryId.value = catId;
    subcategoryId.value = null;
    if (catId != null) {
      isLoadingSubcategories.value = true;
      try {
        // Méthode 1: si l'API renvoie les sous-catégories séparément
        subcategories.value = await _api.getSubCategories(catId);

        // Méthode 2: si les enfants sont déjà dans l'objet catégorie
        // final cat = categories.firstWhere((c) => c.id == catId);
        // subcategories.value = cat.children;
      } catch (e) {
        subcategories.clear();
      } finally {
        isLoadingSubcategories.value = false;
      }
    } else {
      subcategories.clear();
    }
  }

  Future<void> generateQuiz() async {
    if (!formKey.currentState!.validate()) return;

    if (subcategoryId.value != null && categoryId.value == null) {
      Helpers.showError('Veuillez d’abord choisir une catégorie');
      return;
    }

    isGenerating.value = true;
    isLoading.value = true;
    currentMessage.value = 'Génération en cours... (peut prendre 1 à 2 minutes)';

    try {
      final response = await _api.generateQuizWithLongTimeout({
        'game_mode': gameMode.value,
        'category_id': categoryId.value,
        'subcategory_id': subcategoryId.value,
        'language': language.value,
        'difficulty': difficulty.value,
        'custom_topic': customTopic.value.isEmpty ? null : customTopic.value,
        'title': title.value.isEmpty ? null : title.value,
      });

      if (response['success'] == true) {
        Helpers.showSuccess('Quiz généré avec succès !');
        _refreshQuizLists();
        Get.offNamed(AppRoutes.BACKOFFICE_QUIZ_LIST);
      } else {
        Helpers.showError(response['message'] ?? 'Erreur génération');
      }
    } catch (e) {
      Helpers.showError('Erreur : $e');
    } finally {
      isGenerating.value = false;
      isLoading.value = false;
    }
  }

  void _refreshQuizLists() {
    if (Get.isRegistered<DashboardController>()) {
      Get.find<DashboardController>().loadDashboardData();
    }
    if (Get.isRegistered<QuizController>()) {
      Get.find<QuizController>().refreshList();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('neurobot_ai'.tr),
        centerTitle: true,
      ),
      body: Obx(() {
        if (isGenerating.value) {
          return _buildProgressView();
        }
        return _buildForm();
      }),
    );
  }

  Widget _buildProgressView() {
    return Center(
      child: Padding(
        padding: EdgeInsets.all(Dimens.twentyFour),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const CircularProgressIndicator(),
            SizedBox(height: Dimens.twentyFour),
            Text(
              currentMessage.value,
              style: AppStyles.style16Bold,
              textAlign: TextAlign.center,
            ),
            SizedBox(height: Dimens.sixTeen),
            const LinearProgressIndicator(),
          ],
        ),
      ),
    );
  }

  Widget _buildForm() {
    return Form(
      key: formKey,
      child: SingleChildScrollView(
        padding: EdgeInsets.all(Dimens.sixTeen),
        child: Column(
          children: [
            // Mode de jeu
            DropdownButtonFormField<String>(
              value: gameMode.value,
              items: const [
                DropdownMenuItem(value: '1_player', child: Text('1 Joueur')),
                DropdownMenuItem(value: '2_players', child: Text('2 Joueurs')),
                DropdownMenuItem(value: '3_players', child: Text('3 Joueurs')),
                DropdownMenuItem(value: '4_players', child: Text('4 Joueurs')),
              ],
              onChanged: (v) => gameMode.value = v!,
              decoration: const InputDecoration(labelText: 'Mode de jeu'),
            ),
            SizedBox(height: Dimens.sixTeen),

            // Catégorie
            Obx(() => DropdownButtonFormField<int>(
              value: categoryId.value,
              items: [
                const DropdownMenuItem(value: null, child: Text('Aucune catégorie')),
                ...categories.map((cat) => DropdownMenuItem(
                  value: cat.id,
                  child: Text(cat.name),
                )),
              ],
              onChanged: onCategoryChanged,
              decoration: const InputDecoration(labelText: 'Catégorie (optionnelle)'),
            )),
            SizedBox(height: Dimens.sixTeen),

            // Sous-catégorie (dynamique avec indicateur de chargement)
            Obx(() {
              if (isLoadingSubcategories.value) {
                return const Padding(
                  padding: EdgeInsets.all(8.0),
                  child: Center(child: CircularProgressIndicator()),
                );
              }
              return DropdownButtonFormField<int>(
                value: subcategoryId.value,
                items: [
                  const DropdownMenuItem(value: null, child: Text('Aucune sous-catégorie')),
                  ...subcategories.map((sub) => DropdownMenuItem(
                    value: sub.id,
                    child: Text(sub.name),
                  )),
                ],
                onChanged: (v) => subcategoryId.value = v,
                decoration: const InputDecoration(labelText: 'Sous-catégorie (optionnelle)'),
              );
            }),
            SizedBox(height: Dimens.sixTeen),

            // Langue
            DropdownButtonFormField<String>(
              value: language.value,
              items: const [
                DropdownMenuItem(value: 'fr', child: Text('Français')),
                DropdownMenuItem(value: 'en', child: Text('English')),
                DropdownMenuItem(value: 'es', child: Text('Español')),
                DropdownMenuItem(value: 'de', child: Text('Deutsch')),
              ],
              onChanged: (v) => language.value = v!,
              decoration: const InputDecoration(labelText: 'Langue'),
            ),
            SizedBox(height: Dimens.sixTeen),

            // Difficulté
            DropdownButtonFormField<String>(
              value: difficulty.value,
              items: const [
                DropdownMenuItem(value: 'facile', child: Text('Facile')),
                DropdownMenuItem(value: 'moyen', child: Text('Moyen')),
                DropdownMenuItem(value: 'difficile', child: Text('Difficile')),
              ],
              onChanged: (v) => difficulty.value = v!,
              decoration: const InputDecoration(labelText: 'Difficulté'),
            ),
            SizedBox(height: Dimens.sixTeen),

            // Thème personnalisé
            TextFormField(
              onChanged: (v) => customTopic.value = v,
              decoration: const InputDecoration(
                labelText: 'Thème personnalisé (optionnel)',
                hintText: 'Ex: Capitales du monde',
              ),
            ),
            SizedBox(height: Dimens.sixTeen),

            // Titre personnalisé
            TextFormField(
              onChanged: (v) => title.value = v,
              decoration: const InputDecoration(
                labelText: 'Titre du quiz (optionnel)',
              ),
            ),
            SizedBox(height: Dimens.thirtyTwo),

            // Bouton générer
            SizedBox(
              width: double.infinity,
              height: Dimens.fifty,
              child: ElevatedButton.icon(
                onPressed: isLoading.value ? null : generateQuiz,
                icon: const Icon(Icons.auto_awesome),
                label: Text('Générer avec NeuroBot AI'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}