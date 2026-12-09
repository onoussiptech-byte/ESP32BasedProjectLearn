#include <Arduino.h>
#include "TaskLed1.h" 
#include "TaskLed2.h"
// Arduino Blink Example

constexpr uint8_t LED_PIN = 4;
constexpr uint32_t Dl_MS = 500;
void setup() {
  Serial.begin(115200);
    setupTask1();  
    setupTask2();  
}

void loop() {
  loopTask1();
  loopTask2();
}