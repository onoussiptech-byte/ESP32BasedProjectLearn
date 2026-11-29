// stepper.cpp - output 2: the stepper motor through an A4988 driver (pure C++)
#include <Arduino.h>                  // pinMode, digitalWrite, micros, delayMicroseconds
#include "driver/gpio.h"              // ESP-IDF C driver: gpio_set_level() is faster than digitalWrite()
#include "stepper.h"

namespace basic {

Stepper::Stepper(uint8_t stepPin, uint8_t dirPin) : stepPin_(stepPin), dirPin_(dirPin) {}

void Stepper::begin() {
  pinMode(stepPin_, OUTPUT);
  pinMode(dirPin_, OUTPUT);
  digitalWrite(stepPin_, LOW);
  digitalWrite(dirPin_, HIGH);
}

void Stepper::setSpeed(int stepsPerSecond) {
  forward_ = (stepsPerSecond >= 0);
  int sps = abs(stepsPerSecond);
  intervalUs_ = (sps == 0) ? 0 : 1000000UL / sps;   // 400 steps/s -> one step every 2500 us
  digitalWrite(dirPin_, forward_ ? HIGH : LOW);
}

void Stepper::update() {
  if (intervalUs_ == 0) {
    return;                                         // stopped
  }
  uint32_t now = micros();
  if (now - lastStepUs_ >= intervalUs_) {           // unsigned subtraction: still right when micros() wraps
    lastStepUs_ = now;
    pulse();
    position_ += forward_ ? 1 : -1;
  }
}

void Stepper::pulse() {
  gpio_set_level(static_cast<gpio_num_t>(stepPin_), 1);   // STEP HIGH (the A4988 needs at least 1 us)
  delayMicroseconds(2);
  gpio_set_level(static_cast<gpio_num_t>(stepPin_), 0);   // STEP LOW: the driver moves one step
}

}  // namespace basic
