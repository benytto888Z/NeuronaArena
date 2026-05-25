#include <Arduino.h>
#include <WiFi.h>
#include <WebSocketsServer.h>
#include <Wire.h>
#include <Adafruit_PCF8574.h>

// =========================================================
// CONFIGURATION WiFi SoftAP
// =========================================================
const char* ssid = "amz_neurona";
const char* password = "12345678";
IPAddress local_ip(192, 168, 4, 1);
IPAddress gateway(192, 168, 4, 1);
IPAddress subnet(255, 255, 255, 0);

// =========================================================
// BROCHAGE
// =========================================================
const int buzzerPins[4] = { 16, 17, 18, 19 };  // INPUT_PULLUP
const int ledPins[4] = { 4, 5, 12, 2 };        // OUTPUT

int player1_pins[4] = { 32, 33, 25, 26 };
int player2_pins[4] = { 27, 14, 13, 15 };

Adafruit_PCF8574 pcf;
#define PCF8574_ADDR 0x20

WebSocketsServer webSocket = WebSocketsServer(81);

// États
bool gameStarted = false;
bool waitingForStart = false;
bool buzzerEnabled = true;
int currentPlayer = -1;
int numberOfPlayers = 0;
bool waitingForNextQuestion = false;  // <-- variable clé
void webSocketEvent(uint8_t num, WStype_t type, uint8_t* payload, size_t length);

// =========================================================
// SETUP
// =========================================================
void setup() {
  Serial.begin(115200);
  WiFi.softAP(ssid, password);
  WiFi.softAPConfig(local_ip, gateway, subnet);
  Serial.print("IP: ");
  Serial.println(WiFi.softAPIP());

  for (int i = 0; i < 4; i++) {
    pinMode(buzzerPins[i], INPUT_PULLUP);
    pinMode(ledPins[i], OUTPUT);
    digitalWrite(ledPins[i], LOW);
  }
  for (int i = 0; i < 4; i++) {
    pinMode(player1_pins[i], INPUT);
    pinMode(player2_pins[i], INPUT);
  }
  Wire.begin(21, 22);
  if (!pcf.begin(PCF8574_ADDR, &Wire)) {
    Serial.println("PCF8574 non trouvé !");
    while (1) delay(100);
  }
  for (int i = 0; i < 8; i++) pcf.pinMode(i, INPUT);

  webSocket.begin();
  webSocket.onEvent(webSocketEvent);
  Serial.println("ESP32 prêt – attente commande enable_start_buzzer");
}

// =========================================================
// BOUCLE PRINCIPALE
// =========================================================
void loop() {
  webSocket.loop();

  // 1. Premier buzzer (démarrage)
  if (!gameStarted && waitingForStart) {
    for (int i = 0; i < 4; i++) {
      if (digitalRead(buzzerPins[i]) == LOW) {
        while (digitalRead(buzzerPins[i]) == LOW) {
          delay(300);
        }
        waitingForStart = false;
        gameStarted = true;
        buzzerEnabled = true;
        String msg = "{\"type\":\"game_start\",\"player\":" + String(i + 1) + "}";
        webSocket.broadcastTXT(msg);
        Serial.println(msg);
        break;
      }
    }
    return;
  }

  // 2. Attente du prochain challenge (prioritaire)
  if (gameStarted && waitingForNextQuestion) {
    for (int i = 0; i < numberOfPlayers; i++) {
      if (digitalRead(buzzerPins[i]) == LOW) {

        while (digitalRead(buzzerPins[i]) == LOW) {
          delay(300);
        }
        waitingForNextQuestion = false;
        buzzerEnabled = true;
        String msg = "{\"type\":\"next_question\"}";
        webSocket.broadcastTXT(msg);
        Serial.println(msg);
        break;
      }
    }
    return;
  }

  // 3. Buzzers pendant le jeu
  if (gameStarted && buzzerEnabled && numberOfPlayers > 0) {
    for (int i = 0; i < numberOfPlayers; i++) {
      if (digitalRead(buzzerPins[i]) == LOW) {
        while (digitalRead(buzzerPins[i]) == LOW) {
          delay(300);
        }
        currentPlayer = i;
        buzzerEnabled = false;
        digitalWrite(ledPins[i], HIGH);
        String msg = "{\"type\":\"buzzer_pressed\",\"player\":" + String(i + 1) + "}";
        webSocket.broadcastTXT(msg);
        Serial.println(msg);
        break;
      }
    }
  }

  // 4. Détection de la réponse du joueur actif
  if (gameStarted && !buzzerEnabled && currentPlayer != -1 && currentPlayer < numberOfPlayers) {
    int pressedIndex = -1;
    if (currentPlayer == 0) {
      for (int i = 0; i < 4; i++) {
        if (digitalRead(player1_pins[i]) == HIGH) {
           while(pcf.digitalRead(player1_pins[i]) == HIGH) {}
          pressedIndex = i;
          break;
        }
      }
    } else if (currentPlayer == 1) {
      for (int i = 0; i < 4; i++) {
        if (digitalRead(player2_pins[i]) == HIGH) {
            while(pcf.digitalRead(player2_pins[i]) == HIGH) {}
          pressedIndex = i;
          break;
        }
      }
    } else if (currentPlayer == 2 || currentPlayer == 3) {
      int offset = (currentPlayer == 2) ? 0 : 4;
      for (int i = 0; i < 4; i++) {
        if (pcf.digitalRead(offset + i) == HIGH) {
            while(pcf.digitalRead(player1_pins[offset + i]) == HIGH) {}
          pressedIndex = i;
          break;
        }
      }
    }
    if (pressedIndex != -1) {
      char choice = 'A' + pressedIndex;
      String msg = "{\"type\":\"answer\",\"player\":" + String(currentPlayer + 1) + ",\"choice\":\"" + String(choice) + "\"}";
      webSocket.broadcastTXT(msg);
      Serial.println(msg);
      digitalWrite(ledPins[currentPlayer], LOW);
      currentPlayer = -1;
      buzzerEnabled = true;
    }
  }
}



// =========================================================
// GESTIONNAIRE WEBSOCKET
// =========================================================
void webSocketEvent(uint8_t num, WStype_t type, uint8_t* payload, size_t length) {
  switch (type) {
    case WStype_DISCONNECTED:
      Serial.printf("[%u] Déconnecté\n", num);
      break;
    case WStype_CONNECTED:
      Serial.printf("[%u] Connecté\n", num);
      gameStarted = false;
      waitingForStart = false;
      buzzerEnabled = true;
      currentPlayer = -1;
      waitingForNextQuestion = false;
      numberOfPlayers = 0;
      webSocket.sendTXT(num, "{\"type\":\"welcome\"}");
      break;
    case WStype_TEXT:
      String msg = String((char*)payload);
      Serial.println("Reçu: " + msg);
      if (msg == "enable_start_buzzer") {
        waitingForStart = true;
        gameStarted = false;
        webSocket.sendTXT(num, "{\"type\":\"start_buzzer_enabled\"}");
        Serial.println("En attente du premier buzzer...");
      } else if (msg == "reset") {
        gameStarted = false;
        waitingForStart = false;
        buzzerEnabled = true;
        currentPlayer = -1;
        waitingForNextQuestion = false;
        for (int i = 0; i < 4; i++) digitalWrite(ledPins[i], LOW);
      } else if (msg == "reset_buzzer") {
        buzzerEnabled = true;
        currentPlayer = -1;
        for (int i = 0; i < 4; i++) digitalWrite(ledPins[i], LOW);
        Serial.println("Buzzer reset by Flutter");
      } else if (msg.startsWith("players:")) {
        numberOfPlayers = msg.substring(8).toInt();
        Serial.print("Nombre de joueurs configuré: ");
        Serial.println(numberOfPlayers);
      } else if (msg == "disable_all_buzzers") {
        buzzerEnabled = false;
        for (int i = 0; i < numberOfPlayers; i++) digitalWrite(ledPins[i], LOW);
      } else if (msg == "enable_buzzers") {
        buzzerEnabled = true;
        currentPlayer = -1;
      } else if (msg == "wait_next_question") {
        waitingForNextQuestion = true;
        buzzerEnabled = false;
        Serial.println("Attente d'un buzzer pour la question suivante");
      }
      break;
  }
}