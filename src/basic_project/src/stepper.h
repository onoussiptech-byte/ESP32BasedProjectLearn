// stepper.h - output 2: the stepper motor through an A4988 driver (pure C++)
#pragma once

#include <stdint.h>                   // uint8_t, uint32_t

namespace basic {                     // our names cannot clash with a library's "Stepper"

// A class keeps the pins, the speed and the timing of one motor together:
// a second motor would simply be a second object.
class Stepper {
public:
  Stepper(uint8_t stepPin, uint8_t dirPin);    // constructor: remembers the two pins
  void begin();                                // configures the pins (call once, in setup)
  void setSpeed(int stepsPerSecond);           // 0 = stop; a negative speed turns the other way
  void update();                               // call very often: makes one step when it is time
  long position() const { return position_; }  // steps done since the start

private:
  void pulse();                                // one STEP pulse: the fast, time-critical part
  const uint8_t stepPin_;
  const uint8_t dirPin_;
  uint32_t intervalUs_ = 0;                    // microseconds between two steps, 0 = stopped
  uint32_t lastStepUs_ = 0;                    // when the last step was made
  long position_ = 0;
  bool forward_ = true;
};

}  // namespace basic
