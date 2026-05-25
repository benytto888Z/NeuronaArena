import 'dart:convert';
import 'package:get/get.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:audioplayers/audioplayers.dart';
import '../../../shared/models/player_model.dart';
import '../../../shared/models/quiz_game_model.dart';
import '../../../shared/services/api_service.dart';
import '../../../shared/services/tts_service.dart';

class GameController extends GetxController {
  final ApiService _api = Get.find();
  final TtsService _tts = Get.find();
  final AudioPlayer _audioPlayer = AudioPlayer();

  final RxInt pendingPlayerId = (-1).obs;
  final RxInt pendingBonus = 0.obs;

  // Paramètres du jeu
  final gameMode = 2.obs; // 1, 2, 3, 4 joueurs
  final players = <PlayerModel>[].obs;
  final currentQuiz = Rxn<QuizGameModel>();

  // État du jeu
  final isGameStarted = false.obs;
  final currentRound = 1.obs;
  final isLoading = false.obs;

  @override
  void onInit() {
    super.onInit();
    _loadCachedQuiz();
  }

  void setPendingPlayer(int playerId, int bonus) {
    pendingPlayerId.value = playerId;
    pendingBonus.value = bonus;
  }

  void clearPendingPlayer() {
    pendingPlayerId.value = -1;
    pendingBonus.value = 0;
  }

  bool isPlayerPending(int playerId) {
    return pendingPlayerId.value == playerId;
  }

  Future<void> _loadCachedQuiz() async {
    final prefs = await SharedPreferences.getInstance();
    final jsonString = prefs.getString('cached_quiz_json');
    if (jsonString != null && jsonString.isNotEmpty) {
      try {
        final Map<String, dynamic> json = jsonDecode(jsonString);
        currentQuiz.value = QuizGameModel.fromJson(json);
        print("Quiz chargé depuis le stockage : ${currentQuiz.value?.title}");
      } catch (e) {
        print("Erreur parsing du quiz stocké: $e");
      }
    } else {
      print("Aucun quiz trouvé dans le stockage");
    }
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

  void endRound(int roundNumber) {
    final activePlayers = players.where((p) => p.isActive).toList();
    if (activePlayers.length <= 2) return;
    activePlayers.sort((a, b) => a.score.compareTo(b.score));
    final eliminated = activePlayers.first;
    eliminated.isActive = false;
    print('Joueur ${eliminated.name} éliminé après le round $roundNumber');
  }
}