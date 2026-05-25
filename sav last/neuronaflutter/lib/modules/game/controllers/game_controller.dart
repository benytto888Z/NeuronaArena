import 'package:get/get.dart';
import '../../../shared/models/player_model.dart';
import '../../../shared/models/quiz_game_model.dart';
import '../../../shared/services/api_service.dart';
import '../../../shared/services/tts_service.dart';
import '../../../core/services/storage_service.dart';
import 'package:audioplayers/audioplayers.dart';



class GameController extends GetxController {
  final ApiService _api = Get.find();
  final TtsService _tts = Get.find();
  final StorageService _storage = Get.find();

  // Paramètres du jeu
  final gameMode = 2.obs; // 1, 2, 3, 4 joueurs
  final selectedTheme = 'neon'.obs; // 'neon' ou 'cartoon'
  final players = <PlayerModel>[].obs;
  final currentQuiz = Rxn<QuizGameModel>();
  final AudioPlayer _audioPlayer = AudioPlayer();

  // État du jeu
  final isGameStarted = false.obs;
  final currentRound = 1.obs;
  final isLoading = false.obs;



  @override
  void onInit() {
    super.onInit();
    // Charger le thème sauvegardé
    selectedTheme.value = _storage.gameTheme;

  }

  void setTheme(String theme) {
    selectedTheme.value = theme;
    _storage.gameTheme = theme;

  }


  void setGameMode(int mode) {
    gameMode.value = mode;
  }

  void addPlayer(String name) {
    players.add(PlayerModel(
      id: players.length + 1,
      name: name,
      score: 0,
      isActive: true,
    ));
  }

  void removePlayer(int id) {
    players.removeWhere((p) => p.id == id);
  }

  void resetPlayers() {
    players.clear();
  }

  Future<void> loadQuiz(String quizId) async {
    isLoading.value = true;
    try {
      final response = await _api.getQuizForGame(quizId);
      currentQuiz.value = QuizGameModel.fromJson(response['data']['game']);
      // Appel TTS sécurisé
      if (Get.isRegistered<TtsService>()) {
        await _tts.speak('Quiz chargé avec succès. Bonne chance !');
      }
    } catch (e) {
      Get.snackbar('Erreur', 'Impossible de charger le quiz');
    } finally {
      isLoading.value = false;
    }
  }

  void startGame() {
    isGameStarted.value = true;
    currentRound.value = 1;
    _tts.speak('C’est parti pour Neurona Arena !');
  }

  void endGame() {
    isGameStarted.value = false;
    currentRound.value = 1;
    players.clear();
  }

  void updatePlayerScore(int playerId, int points) {
    final index = players.indexWhere((p) => p.id == playerId);
    if (index != -1) {
      players[index].score += points;
      players.refresh();
    }
  }

  void eliminatePlayer(int playerId) {
    final index = players.indexWhere((p) => p.id == playerId);
    if (index != -1) {
      players[index].isActive = false;
      players.refresh();
    }
  }


  Future<void> playBuzzerSound() async {
    await _audioPlayer.play(AssetSource('sounds/buzzer.mp3'));
  }
}

