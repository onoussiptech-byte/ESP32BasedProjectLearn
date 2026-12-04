// =============================================================================
// TempLevelLogic.h - subproject 3.2.10: the decisions of the temperature and level control
// Pure C++ (no Arduino, no FreeRTOS): inputs in, outputs out. It can be tested on a PC,
// and the same rules later live in AquaNode's ControlManager and SafetyManager.
// =============================================================================
#pragma once                                   // include this header only once

#include <stdint.h>                            // fixed-width integer types

#include "types.h"                             // SensorReading, LevelReading (3.2.3)

namespace tlc {                                // temperature and level control

struct Inputs {                                // what the sensors say in this cycle
  SensorReading tempC;                         // water temperature: value + validity
  LevelReading level;                          // float switch, debounced: true = level OK
  float setpointC;                             // wanted water temperature, deg C
};

struct Outputs {                               // what the outputs should do
  bool heaterOn;                               // heater demo resistors ON/OFF
  uint8_t pumpDuty;                            // DC motor (pump stand-in), 0..100 %
  bool lowWater;                               // alarm LOW_WATER
  bool sensorFault;                            // alarm SENSOR_FAULT
};

class TempLevelLogic {
 public:
  TempLevelLogic(float hysteresisC, uint8_t runDuty, uint8_t faultCycles)
      : hysteresisC_(hysteresisC), runDuty_(runDuty), faultCycles_(faultCycles) {} // settings, fixed for life

  Outputs step(const Inputs& in);              // one control cycle (call it once a second)

 private:
  const float hysteresisC_;                    // heater band, +/- deg C around the setpoint
  const uint8_t runDuty_;                      // pump duty while the level is OK, %
  const uint8_t faultCycles_;                  // invalid temperatures in a row = SENSOR_FAULT
  bool heaterOn_ = false;                      // hysteresis memory: last heater decision
  uint8_t badTempCycles_ = 0;                  // invalid temperatures in a row so far
};

}  // namespace tlc
