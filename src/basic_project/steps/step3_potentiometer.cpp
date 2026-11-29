// Step 3 - add the potentiometer: print its value and the speed it asks for
#include <Arduino.h>
#include "button.h"
#include "led.h"
#include "potentiometer.h"

unsigned long lastPrintMs = 0;

void setup() {
  Serial.begin(115200);
  buttonBegin();
  ledBegin();
  potBegin();
  Serial.println("Step 3: potentiometer test");
}

void loop() {
  ledSet(buttonIsPressed());
  if (millis() - lastPrintMs >= 500) {          // every 0.5 s, without delay()
    lastPrintMs = millis();
    Serial.printf("raw %4d  ->  %3d steps/s\n", potReadRaw(), potToStepsPerSecond());
  }
}
