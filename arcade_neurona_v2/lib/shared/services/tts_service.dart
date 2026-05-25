import 'dart:async';
import 'dart:ui';

import 'package:flutter_tts/flutter_tts.dart';
import 'package:get/get.dart';

class TtsService extends GetxService {
  final FlutterTts _flutterTts = FlutterTts();
  final RxBool isEnabled = true.obs;

  VoidCallback? onTtsCompletion; // pour être informé de la fin

  @override
  void onInit() {
    super.onInit();
    _initTts();
  }

  Future<void> _initTts() async {
    await _flutterTts.setLanguage('fr-FR');
    await _flutterTts.setSpeechRate(0.5);
    await _flutterTts.setPitch(1.0);
    _flutterTts.setCompletionHandler(() {
      onTtsCompletion?.call();
    });
  }

  Future<void> speak(String text) async {
    if (!isEnabled.value) return;
    await _flutterTts.speak(text);
  }

  Future<void> speakAndWait(String text) async {
    if (!isEnabled.value) return;
    final completer = Completer<void>();
    onTtsCompletion = () {
      if (!completer.isCompleted) completer.complete();
    };
    await speak(text);
    await completer.future;
    onTtsCompletion = null;
  }

  Future<void> stop() async {
    await _flutterTts.stop();
  }

  void setLanguage(String languageCode) => _flutterTts.setLanguage(languageCode);
  void toggleEnabled() => isEnabled.toggle();
}