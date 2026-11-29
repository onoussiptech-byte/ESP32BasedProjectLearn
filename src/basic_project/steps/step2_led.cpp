// Step 2 - add the LED: it follows the push button
#include <Arduino.h>
#include "button.h"
#include "led.h"

bool lastPressed = false;

void setup() {
  Serial.begin(115200);
  buttonBegin();
  ledBegin();
  Serial.println("Step 2: the LED follows the button");
}

void loop() {
  bool pressed = buttonIsPressed();
  ledSet(pressed);                    // pressed = LED on, released = LED off
  if (pressed != lastPressed) {
    Serial.println(pressed ? "LED on" : "LED off");
    lastPressed = pressed;
  }
}
