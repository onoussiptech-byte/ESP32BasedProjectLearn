// led.cpp - output 1: the LED (Arduino-like C)
#include <Arduino.h>                  // pinMode, digitalWrite
#include "led.h"
#include "pins.h"                     // PIN_LED

void ledBegin() {
  pinMode(PIN_LED, OUTPUT);
  digitalWrite(PIN_LED, LOW);         // start off
}

void ledSet(bool on) {
  digitalWrite(PIN_LED, on ? HIGH : LOW);   // HIGH = 3.3 V on the pin: the LED lights
}
