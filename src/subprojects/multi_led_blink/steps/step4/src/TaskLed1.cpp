#include "TaskLed1.h" 
#include <Arduino.h>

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
