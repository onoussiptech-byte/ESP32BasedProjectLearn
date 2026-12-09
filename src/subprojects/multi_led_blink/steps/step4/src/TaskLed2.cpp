#include "TaskLed2.h"

#include <Arduino.h>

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
