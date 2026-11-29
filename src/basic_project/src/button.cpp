// button.cpp - input 1: the push button (Arduino-like C)
#include <Arduino.h>                  // pinMode, digitalRead, millis
#include "button.h"                   // our own declarations: the compiler checks they match
#include "pins.h"                     // PIN_BUTTON

static const unsigned long DEBOUNCE_MS = 30;   // a contact bounces for a few ms: wait 30 ms
static bool stableState = false;               // the accepted state (true = pressed)
static bool lastRaw = false;                   // the last raw reading
static unsigned long lastChangeMs = 0;         // when the raw reading last changed

void buttonBegin() {
  pinMode(PIN_BUTTON, INPUT_PULLUP);           // released = HIGH, pressed = LOW (switch to GND)
}

bool buttonIsPressed() {
  bool raw = (digitalRead(PIN_BUTTON) == LOW); // LOW means the switch closes to GND
  if (raw != lastRaw) {                        // the contact moved, or bounced
    lastRaw = raw;
    lastChangeMs = millis();                   // restart the quiet-time clock
  }
  if (millis() - lastChangeMs >= DEBOUNCE_MS) {
    stableState = raw;                         // unchanged for 30 ms: accept it
  }
  return stableState;
}
