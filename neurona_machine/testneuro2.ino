// #include <WiFi.h>
// #include <WebSocketsServer.h>

// const char* ssid = "amz_neurona";
// const char* password = "12345678";
// IPAddress local_ip(192,168,4,1);
// IPAddress gateway(192,168,4,1);
// IPAddress subnet(255,255,255,0);

// WebSocketsServer webSocket = WebSocketsServer(81);
// void webSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) ;

// void webSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {
//   switch (type) {
//     case WStype_DISCONNECTED:
//       Serial.printf("[%u] Disconnected!\n", num);
//       break;
//     case WStype_CONNECTED:
//       {
//         IPAddress ip = webSocket.remoteIP(num);
//         Serial.printf("[%u] Connected from %d.%d.%d.%d\n", num, ip[0], ip[1], ip[2], ip[3]);
//         webSocket.sendTXT(num, "{\"type\":\"welcome\"}");
//       }
//       break;
//     case WStype_TEXT:
//       Serial.printf("[%u] Text: %s\n", num, payload);
//       break;
//   }
// }

// void setup() {
//   Serial.begin(115200);

//   WiFi.softAP(ssid, password);
//   WiFi.softAPConfig(local_ip, gateway, subnet);
//   Serial.print("AP IP address: ");
//   Serial.println(WiFi.softAPIP());

//   webSocket.begin();
//   webSocket.onEvent(webSocketEvent);
//   Serial.println("WebSocket server started on port 81");
// }

// void loop() {
//   webSocket.loop();
// }