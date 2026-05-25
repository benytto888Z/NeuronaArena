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
// const int ledPins[4] = { 4, 5, 12, 2 };        // OUTPUT (optionnel)

// // Réponses tactiles joueurs 1 et 2 (directs ESP32)
// int player1_pins[4] = { 32, 33, 25, 26 };
// int player2_pins[4] = { 27, 14, 13, 15 };

// // PCF8574 pour joueurs 3 et 4
// Adafruit_PCF8574 pcf;
// #define PCF8574_ADDR 0x20

// // WebSocket
// WebSocketsServer webSocket = WebSocketsServer(81);

// // Variables globales
// bool gameStarted = false;      // ← AJOUTÉ : indique si la partie est en cours
// bool waitingForStart = false;  // Attente du premier buzzer
// bool buzzerEnabled = true;     // Autorisation de buzzer pendant le jeu
// int currentPlayer = -1;        // Joueur qui a buzzé (0..3)
// int numberOfPlayers = 0;       // nombre de joueurs actifs (0 = non défini)

// // =========================================================
// // SETUP
// // =========================================================
// void setup() {
//   Serial.begin(115200);

//   // WiFi SoftAP
//   WiFi.softAP(ssid, password);
//   WiFi.softAPConfig(local_ip, gateway, subnet);
//   Serial.print("IP: ");
//   Serial.println(WiFi.softAPIP());

//   // Configuration des boutons buzzer et LEDs
//   for (int i = 0; i < 4; i++) {
//     pinMode(buzzerPins[i], INPUT_PULLUP);
//     pinMode(ledPins[i], OUTPUT);
//     digitalWrite(ledPins[i], LOW);
//   }

//   // Configuration des réponses tactiles directes
//   for (int i = 0; i < 4; i++) {
//     pinMode(player1_pins[i], INPUT);
//     pinMode(player2_pins[i], INPUT);
//   }

//   // Initialisation PCF8574
//   Wire.begin(21, 22);  // SDA=21, SCL=22
//   if (!pcf.begin(PCF8574_ADDR, &Wire)) {
//     Serial.println("PCF8574 non trouvé !");
//     while (1) delay(100);
//   }
//   for (int i = 0; i < 8; i++) pcf.pinMode(i, INPUT);
//   Serial.println("PCF8574 initialisé");

//   // WebSocket
//   webSocket.begin();
//   webSocket.onEvent(webSocketEvent);

//   Serial.println("ESP32 prêt – attente commande enable_start_buzzer");
// }

// // =========================================================
// // BOUCLE PRINCIPALE
// // =========================================================
// void loop() {
//   webSocket.loop();

//   // =====================================================
//   // 1. Détection du premier buzzer (démarrage)
//   // =====================================================
//   if (!gameStarted && waitingForStart) {
//     for (int i = 0; i < 4; i++) {
//       if (digitalRead(buzzerPins[i]) == LOW) {
//         waitingForStart = false;
      
//         gameStarted = true;    // ✅ Indique que la partie a démarré
//         buzzerEnabled = true;  // ✅ Autorise les buzzers suivants
//         String msg = "{\"type\":\"game_start\",\"player\":" + String(i + 1) + "}";
//         webSocket.broadcastTXT(msg);
//         Serial.println(msg);
//         break;
//       }
//     }
//   }

//   // =====================================================
//   // 2. Détection des buzzers pendant le jeu
//   // =====================================================
//   if (gameStarted && buzzerEnabled) {
//     for (int i = 0; i < 4; i++) {
//       if (digitalRead(buzzerPins[i]) == LOW) {
//         currentPlayer = i;
//         buzzerEnabled = false;
//         digitalWrite(ledPins[i], HIGH);
//         String msg = "{\"type\":\"buzzer_pressed\",\"player\":" + String(i + 1) + "}";
//         webSocket.broadcastTXT(msg);
//         Serial.println(msg);
//         break;
//       }
//     }
//   }

//   // =====================================================
//   // 3. Détection de la réponse du joueur actif
//   // =====================================================
//   if (gameStarted && !buzzerEnabled && currentPlayer != -1 && currentPlayer < numberOfPlayers) {
//     int pressedIndex = -1;  // 0 = A, 1 = B, 2 = C, 3 = D

//     if (currentPlayer == 0) {  // Joueur 1
//       for (int i = 0; i < 4; i++) {
//         if (digitalRead(player1_pins[i]) == HIGH) {
//           pressedIndex = i;
//           break;
//         }
//       }
//     } else if (currentPlayer == 1) {  // Joueur 2
//       for (int i = 0; i < 4; i++) {
//         if (digitalRead(player2_pins[i]) == HIGH) {
//           pressedIndex = i;
//           break;
//         }
//       }
//     } else if (currentPlayer == 2 || currentPlayer == 3) {  // Joueurs 3 et 4 via PCF8574
//       int offset = (currentPlayer == 2) ? 0 : 4;            // P3: broches 0-3, P4: broches 4-7
//       for (int i = 0; i < 4; i++) {
//         if (pcf.digitalRead(offset + i) == LOW) {  // actif à l'état bas
//           pressedIndex = i;
//           break;
//         }
//       }
//     }

//     if (pressedIndex != -1) {
//       char choice = 'A' + pressedIndex;
//       String msg = "{\"type\":\"answer\",\"player\":" + String(currentPlayer + 1) + ",\"choice\":\"" + String(choice) + "\"}";
//       webSocket.broadcastTXT(msg);
//       Serial.println(msg);

//       // Réinitialisation pour la prochaine question
//       digitalWrite(ledPins[currentPlayer], LOW);
//       currentPlayer = -1;
//       buzzerEnabled = true;
//     }
//   }
// }

// void ResetGameData() {
//   gameStarted = false;
//   waitingForStart = false;
//   buzzerEnabled = true;
//   currentPlayer = -1;
//   for (int i = 0; i < 4; i++) digitalWrite(ledPins[i], LOW);
// }

// // =========================================================
// // GESTIONNAIRE D'ÉVÉNEMENTS WEBSOCKET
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
//       currentPlayer = -1;
//       ResetGameData();

//       webSocket.sendTXT(num, "{\"type\":\"welcome\"}");
//       break;
//     case WStype_TEXT:
//       String msg = String((char*)payload);
//       Serial.println("Reçu: " + msg);
//       if (msg == "enable_start_buzzer") {
//         waitingForStart = true;
//         gameStarted = false;
//         buzzerEnabled = true;
//         currentPlayer = -1;
//         webSocket.sendTXT(num, "{\"type\":\"start_buzzer_enabled\"}");
//         Serial.println("En attente du premier buzzer...");
//       } else if (msg == "reset") {
//         gameStarted = false;
//         waitingForStart = false;
//         buzzerEnabled = true;
//         currentPlayer = -1;
//         for (int i = 0; i < 4; i++) digitalWrite(ledPins[i], LOW);
//       } else if (msg == "reset_buzzer") {
//         buzzerEnabled = true;
//         currentPlayer = -1;
//         for (int i = 0; i < 4; i++) digitalWrite(ledPins[i], LOW);
//         Serial.println("Buzzer reset by Flutter");
//       } else if (msg.startsWith("players:")) {
//         numberOfPlayers = msg.substring(8).toInt();
//         Serial.print("Nombre de joueurs configuré: ");
//         Serial.println(numberOfPlayers);
//       } else if (msg == "disable_all_buzzers") {
//         buzzerEnabled = false;
//         // Éteindre les LEDs des joueurs actifs
//         for (int i = 0; i < numberOfPlayers; i++) {
//           digitalWrite(ledPins[i], LOW);
//         }
//       }
//       break;
//   }
// }