// #include <Wire.h>
// #include <Adafruit_PCF8574.h>

// Adafruit_PCF8574 pcf;
// #define PCF8574_ADDR 0x20

// void setup() {
//   Serial.begin(115200);

//     Wire.begin(21, 22);
//   if (!pcf.begin(PCF8574_ADDR, &Wire)) {
//     Serial.println("PCF8574 non trouvé !");
//     while (1) delay(100);
//   }
//   for (int i = 0; i < 8; i++) pcf.pinMode(i, INPUT);

// }

// int pressedIndex;

// void loop() {

//       for (int i = 0; i < 4; i++) {
//         if (pcf.digitalRead(i) == HIGH) {
//          while(pcf.digitalRead(i) == HIGH) {
//             //delay(300);
//           }
//            pressedIndex = i; 
//            Serial.println(pressedIndex);
//            break; 
//          }
//       }

//         for (int i = 4; i < 8; i++) {
//         if (pcf.digitalRead(i) == HIGH) {
//           while(pcf.digitalRead(i) == HIGH) {
//            // delay(300);
//           }
//            pressedIndex = i-4; 
//            Serial.println(pressedIndex);
//            break; 
//          }
//       }

// }