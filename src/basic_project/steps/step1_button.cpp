// Step 1 - test the push button alone (src/main.cpp in PlatformIO, sketch.ino in Velxio)
#include <Arduino.h>
#include "button.h"

bool lastPressed = false;

void setup() {
  Serial.begin(115200);
  buttonBegin();
  Serial.println("Step 1: push button test");
}

void loop() {
  bool pressed = buttonIsPressed();
  if (pressed != lastPressed) {       // print only when the state changes
    Serial.println(pressed ? "pressed" : "released");
    lastPressed = pressed;
  }
}
