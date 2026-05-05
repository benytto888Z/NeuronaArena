import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../../core/services/localization_service.dart';
import '../controllers/settings_controller.dart';
import '../../../core/constants/app_icons.dart';
import '../../../core/values/color_values.dart';
import '../../../core/styles/app_styles.dart';
import '../../../core/utils/dimens.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Get.put(SettingsController());

    return Scaffold(
      appBar: AppBar(
        title: Text('settings'.tr),
        centerTitle: true,
      ),
      body: ListView(
        padding: EdgeInsets.all(Dimens.sixTeen),
        children: [
          // Langue
          Card(
            child: ListTile(
              leading: Icon(AppIcons.language, color: ColorValues.gamePrimary),
              title: Text('language'.tr),
              subtitle: Text(LocalizationService.languageNames[controller.selectedLanguage.value] ?? 'Français'),
              trailing: DropdownButton<String>(
                value: controller.selectedLanguage.value,
                items: LocalizationService.languageNames.entries.map((entry) {
                  return DropdownMenuItem(
                    value: entry.key,
                    child: Text(entry.value),
                  );
                }).toList(),
                onChanged: (value) {
                  if (value != null) controller.changeLanguage(value);
                },
              ),
            ),
          ),
          SizedBox(height: Dimens.sixTeen),

          // Thème
          Card(
            child: ListTile(
              leading: Icon(AppIcons.theme, color: ColorValues.gamePrimary),
              title: Text('theme'.tr),
              subtitle: Text('${controller.selectedTheme.value.tr}'),
              trailing: DropdownButton<String>(
                value: controller.selectedTheme.value,
                items: ['light', 'dark', 'system'].map((mode) {
                  return DropdownMenuItem(
                    value: mode,
                    child: Text(mode.tr),
                  );
                }).toList(),
                onChanged: (value) {
                  if (value != null) controller.changeTheme(value);
                },
              ),
            ),
          ),
          SizedBox(height: Dimens.thirtyTwo),

          // Informations
          Card(
            child: Padding(
              padding: EdgeInsets.all(Dimens.sixTeen),
              child: Column(
                children: [
                  Icon(AppIcons.neuroBot, size: 48, color: ColorValues.gamePrimary),
                  SizedBox(height: Dimens.eight),
                  Text('NeuroBot AI', style: AppStyles.style16Bold),
                  Text('Version 1.0.0', style: AppStyles.style12NormalGrey),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}