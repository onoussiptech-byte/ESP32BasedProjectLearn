#include <Arduino.h>
// Arduino Blink Example

constexpr uint8_t LED_PIN = 4;
constexpr uint32_t Dl_MS = 500;
void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(Dl_MS);
  digitalWrite(LED_PIN, LOW);
  delay(Dl_MS);
}