#include <Arduino.h>
#include <WiFi.h>
#include <WebSocketsServer.h>
#include <Wire.h>
#include <Adafruit_NeoPixel.h>
#include <Adafruit_PCF8574.h>

// =========================================================
// CONFIGURATION WiFi en mode SoftAP
// =========================================================
const char* ssid     = "amz_neurona";
const char* password = "12345678";
IPAddress local_ip(192, 168, 4, 1);
IPAddress gateway(192, 168, 4, 1);
IPAddress subnet(255, 255, 255, 0);

// =========================================================
// BROCHAGE
// =========================================================
const int buzzerPins[4] = {16, 17, 18, 19};   // INPUT_PULLUP
const int ledPins[4]   = {4,  5,  12, 2};    // OUTPUT

// WS2812 (LED strip) sur GPIO23
#define LED_PIN 0
#define NUM_LEDS 40
Adafruit_NeoPixel strip(NUM_LEDS, LED_PIN, NEO_GRB + NEO_KHZ800);

// Réponses tactiles joueurs 1 et 2 (directs ESP32)
int player1_pins[4] = {32, 33, 25, 26};
int player2_pins[4] = {27, 14, 13, 15};

// PCF8574 pour joueurs 3 et 4
Adafruit_PCF8574 pcf;
#define PCF8574_ADDR 0x20

// WebSocket
WebSocketsServer webSocket = WebSocketsServer(81);

// Variables globales
bool buzzerEnabled = true;
int currentPlayer = -1;      // -1 = aucun, 0..3 = joueur actif

// =========================================================
// SETUP
// =========================================================
void setup() {
  Serial.begin(115200);

  // Configuration du point d'accès WiFi
  WiFi.softAP(ssid, password);
  WiFi.softAPConfig(local_ip, gateway, subnet);
  Serial.print("Point d'accès créé : ");
  Serial.println(ssid);
  Serial.print("IP de l'ESP32 : ");
  Serial.println(WiFi.softAPIP());

  // Initialisation LED strip
  strip.begin();
  strip.show();

  // Configuration des boutons buzzer et LEDs
  for (int i = 0; i < 4; i++) {
    pinMode(buzzerPins[i], INPUT_PULLUP);
    pinMode(ledPins[i], OUTPUT);
    digitalWrite(ledPins[i], LOW);
  }

  // Configuration des réponses tactiles directes
  for (int i = 0; i < 4; i++) {
    pinMode(player1_pins[i], INPUT);
    pinMode(player2_pins[i], INPUT);
  }

  // Initialisation PCF8574
  Wire.begin(21, 22);  // SDA=21, SCL=22
  if (!pcf.begin(PCF8574_ADDR, &Wire)) {
    Serial.println("PCF8574 non trouvé");
    while (1);
  }
  // Configurer les 8 broches du PCF8574 en entrée
  for (int i = 0; i < 8; i++) {
    pcf.pinMode(i, INPUT);
  }
  Serial.println("PCF8574 initialisé");

  // WebSocket
  webSocket.begin();
  webSocket.onEvent(webSocketEvent);

  Serial.println("Neurona Arena ESP32 prêt");
}

// =========================================================
// BOUCLE PRINCIPALE
// =========================================================
void loop() {
  webSocket.loop();

  // 1. Détection du buzzer (si autorisé)
  if (buzzerEnabled) {
    for (int i = 0; i < 4; i++) {
      if (digitalRead(buzzerPins[i]) == LOW) {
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

  // 2. Détection de la réponse du joueur actif
  if (!buzzerEnabled && currentPlayer != -1) {
    int pressedIndex = -1;  // 0 = A, 1 = B, 2 = C, 3 = D

    if (currentPlayer == 0) { // Joueur 1
      for (int i = 0; i < 4; i++) {
        if (digitalRead(player1_pins[i]) == HIGH) {
          pressedIndex = i;
          break;
        }
      }
    }
    else if (currentPlayer == 1) { // Joueur 2
      for (int i = 0; i < 4; i++) {
        if (digitalRead(player2_pins[i]) == HIGH) {
          pressedIndex = i;
          break;
        }
      }
    }
    else if (currentPlayer == 2 || currentPlayer == 3) { // Joueurs 3 et 4 via PCF8574
      // Lire chaque broche individuellement
      int offset = (currentPlayer == 2) ? 0 : 4; // P3: broches 0-3, P4: broches 4-7
      for (int i = 0; i < 4; i++) {
        if (pcf.digitalRead(offset + i) == LOW) { // actif à l'état bas
          pressedIndex = i;
          break;
        }
      }
    }

    if (pressedIndex != -1) {
      char choice = 'A' + pressedIndex;

      String msg = "{\"type\":\"answer\",\"player\":" + String(currentPlayer + 1) +
                   ",\"choice\":\"" + String(choice) + "\"}";
      webSocket.broadcastTXT(msg);
      Serial.println(msg);

      // Réinitialisation
      digitalWrite(ledPins[currentPlayer], LOW);
      currentPlayer = -1;
      buzzerEnabled = true;
    }
  }
}

// =========================================================
// GESTIONNAIRE D'ÉVÉNEMENTS WEBSOCKET
// =========================================================
void webSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {
  switch (type) {
    case WStype_DISCONNECTED:
      Serial.printf("[%u] Déconnecté\n", num);
      break;
    case WStype_CONNECTED:
      Serial.printf("[%u] Connecté\n", num);
      break;
    case WStype_TEXT:
      String msg = String((char *)payload);
      Serial.println(msg);
      if (msg == "reset") {
        buzzerEnabled = true;
        currentPlayer = -1;
        for (int i = 0; i < 4; i++) {
          digitalWrite(ledPins[i], LOW);
        }
        // Réinitialiser l'animation des LEDs WS2812 (optionnel)
        strip.clear();
        strip.show();
      }
      break;
  }
}