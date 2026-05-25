import 'dart:async';
import 'dart:convert';
import 'package:get/get.dart';
import '../../../shared/services/websocket_service.dart';
import '../../../shared/services/tts_service.dart';
import '../controllers/game_controller.dart';
import '../controllers/websocket_controller.dart';

class Round1SelectionController extends GetxController {
  final GameController _gameController = Get.find();
  final TtsService _tts = Get.find();
  final WebSocketController _wsController = Get.find<WebSocketController>();
  final WebSocketService _webSocket = Get.find<WebSocketService>();

  final RxList<dynamic> questions = <dynamic>[].obs;
  final currentQuestionIndex = 0.obs;
  int totalQuestions = 0;

  final timeLeftTenths = 300.obs;
  int _initialTenths = 300;

  final isQuestionActive = false.obs;
  final currentQuestionText = ''.obs;
  final isWaitingForBuzz = false.obs;
  final Rx<int?> currentBuzzerPlayer = Rx<int?>(null);
  final isRebondPhase = false.obs;
  final RxList<int> scores = RxList<int>.filled(4, 0);
  final isLoading = true.obs;

  final RxList<bool> answerVisible = RxList<bool>.filled(4, false);
  final isRevealingAnswers = false.obs;
  final showBonus = true.obs;
  final bonusValue = 5.obs;

  final isWaitingForStart = false.obs;
  bool _announcementDone = false;
  bool _waitingForNextChallenge = false;

  Timer? _timer;

  int _pendingBonus = 0;
  int _pendingPlayer = -1;
  final RxString selectedAnswerLetter = ''.obs;
  final RxBool selectedAnswerIsCorrect = false.obs;

  bool _revealStarted = false;
  bool _answersRevealed = false;
  bool _rebondUsed = false; // ✅ s'assure qu'un seul rebond par question

  int _getInitialTenths() {
    switch (_gameController.gameMode.value) {
      case 4: return 600;
      case 3: return 600;
      case 2: return 600;
      default: return 500;
    }
  }

  @override
  void onInit() {
    super.onInit();
    _setupWebSocketCallbacks();
    _loadRoundData();
  }

  void _setupWebSocketCallbacks() {
    _webSocket.onMessage = (message) async {
      print("Round1Controller: Reçu -> $message");
      try {
        final data = jsonDecode(message);
        final type = data['type'];
        if (type == 'buzzer_pressed') {
          onBuzzerPressed(data['player']);
        } else if (type == 'answer') {
          onAnswerReceived(data['player'], data['choice']);
        } else if (type == 'game_start') {
          if (isWaitingForStart.value) {
            await _tts.speakAndWait("C’est parti !");
            _startGame();
          }
        } else if (type == 'next_question') {
          if (_waitingForNextChallenge) {
            _waitingForNextChallenge = false;
            _nextQuestion();
          }
        }
      } catch (e) {
        print("Erreur parsing: $e");
      }
    };
  }

  Future<void> _loadRoundData() async {
    final quiz = _gameController.currentQuiz.value;
    if (quiz == null) {
      print("ERREUR: currentQuiz null");
      isLoading.value = false;
      return;
    }
    final round = quiz.rounds['round1'];
    if (round == null) {
      print("ERREUR: round1 introuvable");
      isLoading.value = false;
      return;
    }
    questions.assignAll(round['questions'] as List);
    totalQuestions = questions.length;
    isLoading.value = false;
    await _startWelcomeAnnouncement();
  }

  Future<void> _startWelcomeAnnouncement() async {
    isWaitingForStart.value = true;
    final activePlayers = _gameController.players.where((p) => p.isActive).toList();
    final names = activePlayers.map((p) => p.name).toList();
    final namesText = (names.length == 1)
        ? names.first
        : '${names.sublist(0, names.length - 1).join(', ')} et ${names.last}';

    await _tts.speakAndWait("Ils sont venus pour gagner ...:");
    await Future.delayed(const Duration(milliseconds: 500));
    await _tts.speakAndWait("$namesText.");
    await Future.delayed(const Duration(milliseconds: 500));
    await _tts.speakAndWait("Bienvenue dans neurona arena.");
    await Future.delayed(const Duration(milliseconds: 800));
    await _tts.speakAndWait("Qui est le plus cultivé et le plus rapide .!");
    await Future.delayed(const Duration(milliseconds: 500));
    await _tts.speakAndWait("Appuyer un buzzer pour débuter la partie.");

    if (!_wsController.isConnected.value) {
      int attempts = 0;
      while (!_wsController.isConnected.value && attempts < 50) {
        await Future.delayed(const Duration(milliseconds: 100));
        attempts++;
      }
    }
    if (_wsController.isConnected.value) {
      _wsController.sendCommand('enable_start_buzzer');
      print("enable_start_buzzer envoyé");
    }
    _announcementDone = true;
  }

  void _startGame() {
    if (!isWaitingForStart.value) return;
    isWaitingForStart.value = false;
    _wsController.sendCommand('players:${_gameController.players.length}');
    _loadNextQuestion();
  }

  Future<void> _loadNextQuestion() async {
    if (currentQuestionIndex.value >= totalQuestions) {
      _endRound();
      return;
    }
    // Nettoyage avant nouvelle question
    _gameController.clearPendingPlayer();
    selectedAnswerLetter.value = '';
    selectedAnswerIsCorrect.value = false;
    _pendingPlayer = -1;
    _pendingBonus = 0;
    _revealStarted = false;
    _answersRevealed = false;
    _rebondUsed = false;
    isWaitingForBuzz.value = false;
    currentBuzzerPlayer.value = null;

    final q = questions[currentQuestionIndex.value];
    currentQuestionText.value = q['text'];
    _initialTenths = _getInitialTenths();
    timeLeftTenths.value = _initialTenths;
    isRebondPhase.value = false;
    isQuestionActive.value = true;
    showBonus.value = true;
    bonusValue.value = 5;

    for (int i = 0; i < 4; i++) answerVisible[i] = false;

    _startTimer();

    _wsController.sendCommand('reset_buzzer');
    await Future.delayed(const Duration(milliseconds: 50));

    await _tts.speakAndWait(currentQuestionText.value);

    // Phase de révélation des réponses
    await _revealAnswersSequentially();
    _answersRevealed = true;

    // Si un joueur a buzzé pendant la révélation, on lui donne la main
    if (_pendingPlayer != -1) {
      await _tts.speakAndWait("Joueur ${_pendingPlayer + 1}, à toi de jouer !");
      currentBuzzerPlayer.value = _pendingPlayer;
      _pendingPlayer = -1;
    } else {
      // Aucun buzzer pendant la révélation : on attend un buzzer
      isWaitingForBuzz.value = true;
    }
  }

  Future<void> _revealAnswersSequentially() async {
    isRevealingAnswers.value = true;
    _revealStarted = true;
    final q = questions[currentQuestionIndex.value];
    final List answers = q['answers'];

    for (int i = 0; i < 4; i++) {
      if (_answersRevealed) break;
      final answerData = answers[i];
      final letter = answerData['letter'];
      final text = answerData['text'];
      if (i == 2) showBonus.value = false;
      await _tts.speakAndWait("Réponse $letter : $text");
      answerVisible[i] = true;
      await Future.delayed(const Duration(milliseconds: 300));
    }
    isRevealingAnswers.value = false;
  }

  void _startTimer() {
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(milliseconds: 100), (timer) {
      if (timeLeftTenths.value <= 0) {
        timer.cancel();
        _onTimeout();
      } else {
        timeLeftTenths.value--;
      }
    });
  }

  void _onTimeout() {
    if (!isQuestionActive.value) return;
    isQuestionActive.value = false;
    _waitForNextChallenge();
  }

  Future<void> _waitForNextChallenge() async {
    _waitingForNextChallenge = true;
    _wsController.sendCommand('disable_all_buzzers');
    await _tts.speakAndWait("Appuyer sur n'importe quel bouton pour le défi suivant.");
    _wsController.sendCommand('wait_next_question');
  }

  void onBuzzerPressed(int playerId) {
    if (!_announcementDone) return;
    if (isWaitingForStart.value) return;
    if (!isQuestionActive.value) return;
    if (_waitingForNextChallenge) return;

    // Cas 1 : on attend un buzzer après la fin des réponses (aucun buzz avant)
    if (isWaitingForBuzz.value && currentBuzzerPlayer.value == null) {
      currentBuzzerPlayer.value = playerId - 1;
      isWaitingForBuzz.value = false;
      _pendingBonus = 0;
      _gameController.setPendingPlayer(playerId, 0);
      _tts.speakAndWait("Joueur $playerId a buzzé");
      return;
    }

    // Cas 2 : pendant la lecture (question ou réponses) – phase de bonus
    if (currentBuzzerPlayer.value != null) return;

    int bonus = 0;
    if (!_revealStarted) {
      bonus = 5;
    } else if (_revealStarted && !_answersRevealed && showBonus.value) {
      bonus = 3;
    }
    // bonus = 0 si après la 3e réponse ou après fin de révélation

    _pendingPlayer = playerId - 1;
    _pendingBonus = bonus;
    _gameController.setPendingPlayer(playerId, bonus);

    if (bonus > 0) {
      _tts.speak("Joueur $playerId a buzzé avec bonus +$bonus !");
    } else {
      _tts.speak("Joueur $playerId a buzzé");
    }
  }

  void onAnswerReceived(int playerId, String choice) {
    if (currentBuzzerPlayer.value != playerId - 1) return;
    if (!isQuestionActive.value) return;

    final q = questions[currentQuestionIndex.value];
    final correctLetter = _getCorrectAnswerLetter(q);
    final isCorrect = (choice == correctLetter);
    final hadBonus = _pendingBonus > 0;

    int points = 0;
    if (isCorrect) {
      points = 2 + _pendingBonus;
      _tts.speakAndWait("Bonne réponse ! +$points points");
    } else {
      if (_pendingBonus == 5) points = -3;
      else if (_pendingBonus == 3) points = -2;
      else points = -1;
      _tts.speakAndWait("Mauvaise réponse ! $points points");
    }

    _gameController.updatePlayerScore(playerId, points);
    scores[playerId - 1] += points;
    selectedAnswerLetter.value = choice;
    selectedAnswerIsCorrect.value = isCorrect;

    _gameController.clearPendingPlayer();
    currentBuzzerPlayer.value = null;
    int currentPendingPlayer = _pendingPlayer;
    _pendingPlayer = -1;

    // Rebond : si mauvaise réponse avec bonus et rebond pas encore utilisé
    if (!isCorrect && hadBonus && !_rebondUsed) {
      _rebondUsed = true;
      isRebondPhase.value = true;
      _tts.speakAndWait("Les autres joueurs peuvent maintenant répondre");
      // Réactiver les buzzers pour les autres joueurs
      _wsController.sendCommand('enable_buzzers');
      // Attendre un nouveau buzzer (mais plus de bonus)
      isWaitingForBuzz.value = true;
      _pendingBonus = 0;
      return;
    }

    // Sinon (bonne réponse, ou mauvaise sans bonus, ou rebond déjà utilisé)
    _waitForNextChallenge();
  }

  String _getCorrectAnswerLetter(dynamic question) {
    final answers = question['answers'];
    for (var a in answers) {
      if (a['is_correct'] == true) return a['letter'];
    }
    return 'A';
  }

  void _nextQuestion() {
    _timer?.cancel();
    isQuestionActive.value = false;
    currentQuestionIndex.value++;
    if (currentQuestionIndex.value < totalQuestions) {
      _loadNextQuestion();
    } else {
      _endRound();
    }
  }

  void _endRound() {
    _gameController.endRound(1);
    Get.offNamed('/game/round2');
  }

  @override
  void onClose() {
    _timer?.cancel();
    _tts.stop();
    super.onClose();
  }
}