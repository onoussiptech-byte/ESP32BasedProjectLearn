// potentiometer.cpp - input 2: the potentiometer (Arduino-like C)
#include <Arduino.h>                  // analogRead, analogReadResolution, map
#include "potentiometer.h"
#include "pins.h"                     // PIN_POT

static const int DEAD_ZONE = 100;     // knob near zero: motor stopped
static const int MIN_SPS   = 50;      // slowest speed, steps per second
static const int MAX_SPS   = 800;     // fastest speed, steps per second

void potBegin() {
  analogReadResolution(12);           // 12 bits: 0 .. 4095 (the default range is 0 .. 3.3 V)
}

int potReadRaw() {
  return analogRead(PIN_POT);
}

int potToStepsPerSecond() {
  int raw = potReadRaw();
  if (raw < DEAD_ZONE) {
    return 0;                         // stopped
  }
  return map(raw, DEAD_ZONE, 4095, MIN_SPS, MAX_SPS);   // scale 100..4095 to 50..800
}
