// pins.h - the pin map of the basic project (ESP32 DevKit V1), shared by every module
#pragma once                          // the compiler reads this file only once per .cpp file

#include <stdint.h>                   // uint8_t

constexpr uint8_t PIN_BUTTON = 18;    // push button to GND, internal pull-up (pressed = LOW)
constexpr uint8_t PIN_POT    = 34;    // potentiometer wiper, ADC1 channel (input only)
constexpr uint8_t PIN_LED    = 4;     // LED + 220 ohm resistor to GND
constexpr uint8_t PIN_STEP   = 26;    // A4988 STEP: one pulse = one step
constexpr uint8_t PIN_DIR    = 27;    // A4988 DIR: HIGH = one way, LOW = the other
