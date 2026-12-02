// #include <Arduino.h>
// #include <WiFi.h>
// #include <WebSocketsServer.h>
// #include <Wire.h>
// #include <Adafruit_PCF8574.h>

// // =========================================================
// // CONFIGURATION WiFi SoftAP
// // =========================================================
// const char* ssid = "amz_neurona";
// const char* password = "12345678";
// IPAddress local_ip(192, 168, 4, 1);
// IPAddress gateway(192, 168, 4, 1);
// IPAddress subnet(255, 255, 255, 0);

// // =========================================================
// // BROCHAGE
// // =========================================================
// const int buzzerPins[4] = { 16, 17, 18, 19 };  // INPUT_PULLUP
// const int ledPins[4]    = { 4, 5, 12, 2 };     // OUTPUT
// int player1_pins[4]     = { 32, 33, 25, 26 };
// int player2_pins[4]     = { 27, 14, 13, 15 };

// Adafruit_PCF8574 pcf;
// #define PCF8574_ADDR 0x20

// WebSocketsServer webSocket = WebSocketsServer(81);

// // =========================================================
// // MODES DE JEU
// // =========================================================
// enum GameMode {
//   MODE_CLASSIC,  // Round 1, 3, 4 : buzzer puis réponse
//   MODE_HOT,      // Round 2 : tous répondent en parallèle
//   MODE_IDLE      // hors jeu
// };

// GameMode currentMode = MODE_IDLE;

// // =========================================================
// // ÉTATS
// // =========================================================
// bool gameStarted = false;
// bool waitingForStart = false;
// bool buzzerEnabled = true;
// bool waitingForAnswer = false;          // Mode classique : on attend A/B/C/D du joueur actif
// bool waitingForNextQuestion = false;
// int currentPlayer = -1;
// int numberOfPlayers = 0;
// unsigned long buzzerPressedAt = 0;
// const unsigned long ANSWER_DELAY_MS = 250;

// // Mode HOT : suivi de qui a déjà répondu sur la question courante
// bool hotAnswered[4] = { false, false, false, false };

// void webSocketEvent(uint8_t num, WStype_t type, uint8_t* payload, size_t length);

// // =========================================================
// // SETUP
// // =========================================================
// void setup() {
//   Serial.begin(115200);
//   WiFi.softAP(ssid, password);
//   WiFi.softAPConfig(local_ip, gateway, subnet);
//   Serial.print("IP: ");
//   Serial.println(WiFi.softAPIP());

//   for (int i = 0; i < 4; i++) {
//     pinMode(buzzerPins[i], INPUT_PULLUP);
//     pinMode(ledPins[i], OUTPUT);
//     digitalWrite(ledPins[i], LOW);
//     pinMode(player1_pins[i], INPUT);
//     pinMode(player2_pins[i], INPUT);
//   }

//   Wire.begin(21, 22);
//   if (!pcf.begin(PCF8574_ADDR, &Wire)) {
//     Serial.println("PCF8574 non trouvé !");
//     while (1) delay(100);
//   }
//   for (int i = 0; i < 8; i++) pcf.pinMode(i, INPUT);

//   webSocket.begin();
//   webSocket.onEvent(webSocketEvent);
//   Serial.println("ESP32 prêt – attente commande");
// }

// // =========================================================
// // HELPERS LECTURE BOUTONS RÉPONSE
// // =========================================================
// // Retourne l'index 0..3 du bouton A/B/C/D pressé pour le joueur physique donné, ou -1
// int readAnswerForPlayer(int physicalIndex) {
//   if (physicalIndex == 0) {
//     for (int i = 0; i < 4; i++) {
//       if (digitalRead(player1_pins[i]) == HIGH) return i;
//     }
//   } else if (physicalIndex == 1) {
//     for (int i = 0; i < 4; i++) {
//       if (digitalRead(player2_pins[i]) == HIGH) return i;
//     }
//   } else if (physicalIndex == 2 || physicalIndex == 3) {
//     int offset = (physicalIndex == 2) ? 0 : 4;
//     for (int i = 0; i < 4; i++) {
//       // PCF8574 boutons à LOW quand pressés (pull-up)
//       if (pcf.digitalRead(offset + i) == LOW) return i;
//     }
//   }
//   return -1;
// }

// // =========================================================
// // BOUCLE PRINCIPALE
// // =========================================================
// void loop() {
//   webSocket.loop();

//   // -----------------------------------------------------
//   // 1. Premier buzzer (démarrage de partie)
//   // -----------------------------------------------------
//   if (!gameStarted && waitingForStart) {
//     for (int i = 0; i < 4; i++) {
//       if (digitalRead(buzzerPins[i]) == LOW) {
//         while (digitalRead(buzzerPins[i]) == LOW) { delay(50); }
//         waitingForStart = false;
//         gameStarted = true;
//         buzzerEnabled = true;
//         String msg = "{\"type\":\"game_start\",\"player\":" + String(i + 1) + "}";
//         webSocket.broadcastTXT(msg);
//         Serial.println(msg);
//         break;
//       }
//     }
//     return;
//   }

//   // -----------------------------------------------------
//   // 2. Attente du prochain challenge (prioritaire)
//   // -----------------------------------------------------
//   if (gameStarted && waitingForNextQuestion) {
//     for (int i = 0; i < numberOfPlayers; i++) {
//       if (digitalRead(buzzerPins[i]) == LOW) {
//         while (digitalRead(buzzerPins[i]) == LOW) { delay(50); }
//         waitingForNextQuestion = false;
//         buzzerEnabled = true;
//         String msg = "{\"type\":\"next_question\"}";
//         webSocket.broadcastTXT(msg);
//         Serial.println(msg);
//         break;
//       }
//     }
//     return;
//   }

//   // -----------------------------------------------------
//   // MODE HOT (Round 2) : tous appuient en parallèle, sans buzzer
//   // -----------------------------------------------------
//   if (gameStarted && currentMode == MODE_HOT) {
//     for (int p = 0; p < numberOfPlayers; p++) {
//       if (hotAnswered[p]) continue;
//       int idx = readAnswerForPlayer(p);
//       if (idx != -1) {
//         hotAnswered[p] = true;
//         char choice = 'A' + idx;
//         unsigned long t = millis();
//         String msg = "{\"type\":\"hot_answer\",\"player\":" + String(p + 1)
//                    + ",\"choice\":\"" + String(choice) + "\""
//                    + ",\"t\":" + String(t) + "}";
//         webSocket.broadcastTXT(msg);
//         Serial.println(msg);
//       }
//     }
//     return;
//   }

//   // -----------------------------------------------------
//   // MODE CLASSIQUE (Round 1, 3, 4)
//   // -----------------------------------------------------
//   if (gameStarted && currentMode == MODE_CLASSIC) {
//     // 3a : on attend un buzz
//     if (buzzerEnabled && !waitingForAnswer && numberOfPlayers > 0) {
//       for (int i = 0; i < numberOfPlayers; i++) {
//         if (digitalRead(buzzerPins[i]) == LOW) {
//           while (digitalRead(buzzerPins[i]) == LOW) { delay(50); }
//           currentPlayer = i;
//           buzzerEnabled = false;
//           waitingForAnswer = true;
//           buzzerPressedAt = millis();
//           digitalWrite(ledPins[i], HIGH);
//           String msg = "{\"type\":\"buzzer_pressed\",\"player\":" + String(i + 1) + "}";
//           webSocket.broadcastTXT(msg);
//           Serial.println(msg);
//           break;
//         }
//       }
//       return;
//     }

//     // 3b : on attend la réponse du joueur actif
//     if (waitingForAnswer && currentPlayer >= 0 && currentPlayer < numberOfPlayers) {
//       if (millis() - buzzerPressedAt < ANSWER_DELAY_MS) return;

//       int pressedIndex = readAnswerForPlayer(currentPlayer);
//       if (pressedIndex != -1) {
//         char choice = 'A' + pressedIndex;
//         String msg = "{\"type\":\"answer\",\"player\":" + String(currentPlayer + 1)
//                    + ",\"choice\":\"" + String(choice) + "\"}";
//         webSocket.broadcastTXT(msg);
//         Serial.println(msg);
//         digitalWrite(ledPins[currentPlayer], LOW);
//         currentPlayer = -1;
//         waitingForAnswer = false;
//         buzzerEnabled = true;
//       }
//       return;
//     }
//   }
// }

// // =========================================================
// // HELPERS
// // =========================================================
// void resetHotAnswered() {
//   for (int i = 0; i < 4; i++) hotAnswered[i] = false;
// }

// void turnOffAllLeds() {
//   for (int i = 0; i < 4; i++) digitalWrite(ledPins[i], LOW);
// }

// // =========================================================
// // GESTIONNAIRE WEBSOCKET
// // =========================================================
// void webSocketEvent(uint8_t num, WStype_t type, uint8_t* payload, size_t length) {
//   switch (type) {
//     case WStype_DISCONNECTED:
//       Serial.printf("[%u] Déconnecté\n", num);
//       break;

//     case WStype_CONNECTED:
//       Serial.printf("[%u] Connecté\n", num);
//       gameStarted = false;
//       waitingForStart = false;
//       buzzerEnabled = true;
//       waitingForAnswer = false;
//       currentPlayer = -1;
//       waitingForNextQuestion = false;
//       numberOfPlayers = 0;
//       currentMode = MODE_IDLE;
//       resetHotAnswered();
//       turnOffAllLeds();
//       webSocket.sendTXT(num, "{\"type\":\"welcome\"}");
//       break;

//     case WStype_TEXT: {
//       // Sécurisation du payload (null-termination explicite)
//       char buf[256];
//       size_t len = length < 255 ? length : 255;
//       memcpy(buf, payload, len);
//       buf[len] = '\0';
//       String msg = String(buf);
//       Serial.println("Reçu: " + msg);

//       if (msg == "enable_start_buzzer") {
//         waitingForStart = true;
//         gameStarted = false;
//         currentMode = MODE_CLASSIC;
//         webSocket.sendTXT(num, "{\"type\":\"start_buzzer_enabled\"}");
//       }
//       else if (msg == "reset") {
//         gameStarted = false;
//         waitingForStart = false;
//         buzzerEnabled = true;
//         waitingForAnswer = false;
//         currentPlayer = -1;
//         waitingForNextQuestion = false;
//         currentMode = MODE_IDLE;
//         resetHotAnswered();
//         turnOffAllLeds();
//       }
//       else if (msg == "reset_buzzer") {
//         buzzerEnabled = true;
//         waitingForAnswer = false;
//         currentPlayer = -1;
//         turnOffAllLeds();
//         Serial.println("Buzzer reset by Flutter");
//       }
//       else if (msg.startsWith("players:")) {
//         numberOfPlayers = msg.substring(8).toInt();
//         Serial.print("Nombre de joueurs configuré: ");
//         Serial.println(numberOfPlayers);
//       }
//       else if (msg == "disable_all_buzzers") {
//         buzzerEnabled = false;
//         waitingForAnswer = false;
//         turnOffAllLeds();
//       }
//       else if (msg == "enable_buzzers") {
//         buzzerEnabled = true;
//         waitingForAnswer = false;
//         currentPlayer = -1;
//       }
//       else if (msg == "wait_next_question") {
//         waitingForNextQuestion = true;
//         buzzerEnabled = false;
//         waitingForAnswer = false;
//       }
//       // ----- Nouveaux : changement de mode -----
//       else if (msg == "mode:classic") {
//         currentMode = MODE_CLASSIC;
//         resetHotAnswered();
//         waitingForAnswer = false;
//         Serial.println("Mode CLASSIQUE activé");
//       }
//       else if (msg == "mode:hot") {
//         currentMode = MODE_HOT;
//         resetHotAnswered();
//         buzzerEnabled = false; // pas de buzzer en mode hot
//         waitingForAnswer = false;
//         Serial.println("Mode HOT activé");
//       }
//       else if (msg == "hot_reset") {
//         // Réarme tous les joueurs pour la question suivante du R2
//         resetHotAnswered();
//         Serial.println("HOT reset (nouvelle question)");
//       }
//       break;
//     }
//   }
// }