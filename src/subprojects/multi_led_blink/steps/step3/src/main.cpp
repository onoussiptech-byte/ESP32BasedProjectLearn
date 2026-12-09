#include <Arduino.h>
// Arduino Blink Example

constexpr uint8_t LED_PIN = 4;
constexpr uint32_t Dl_MS = 500;

// ---- LED 1: 1.2 s ON, 0.8 s OFF
const int LED1_PIN = 4;
const unsigned long HIGH_TIME_1 = 1200; // 1.2 seconds
const unsigned long LOW_TIME_1  = 800;  // 0.8 seconds

unsigned long previousMillis1 = 0;
bool led1State = HIGH;

void setupTask1() {
  pinMode(LED1_PIN, OUTPUT);
  digitalWrite(LED1_PIN, led1State); // Start ON
}

void loopTask1() {
  unsigned long currentMillis = millis();
  unsigned long waitTime = (led1State == HIGH) ? HIGH_TIME_1 : LOW_TIME_1;

  if (currentMillis - previousMillis1 >= waitTime) {
    previousMillis1 = currentMillis;
    led1State = !led1State;           // Flip between HIGH and LOW
    digitalWrite(LED1_PIN, led1State);
  }
}

// ---- LED 2: 0.5 s ON, 0.5 s OFF
const int LED2_PIN = 5;
const unsigned long HIGH_TIME_2 = 500;  // 0.5 seconds
const unsigned long LOW_TIME_2  = 500; // 0.5 seconds

unsigned long previousMillis2 = 0;
bool led2State = HIGH;

void setupTask2() {
  pinMode(LED2_PIN, OUTPUT);
  digitalWrite(LED2_PIN, led2State); // Start ON
}

void loopTask2() {
  unsigned long currentMillis = millis();
  unsigned long waitTime = (led2State == HIGH) ? HIGH_TIME_2 : LOW_TIME_2;

  if (currentMillis - previousMillis2 >= waitTime) {
    previousMillis2 = currentMillis;
    led2State = !led2State;           // Flip between HIGH and LOW
    digitalWrite(LED2_PIN, led2State);
  }
}

void setup() {
  Serial.begin(115200);
    setupTask1();
    setupTask2();
}

void loop() {
  loopTask1();
  loopTask2();
}