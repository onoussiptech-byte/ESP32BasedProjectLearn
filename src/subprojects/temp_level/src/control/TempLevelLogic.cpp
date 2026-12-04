// =============================================================================
// TempLevelLogic.cpp - subproject 3.2.10: the rules, in order of importance
// =============================================================================
#include "control/TempLevelLogic.h"            // this module's interface

namespace tlc {

Outputs TempLevelLogic::step(const Inputs& in) {
  Outputs out{};                               // every field starts at false / 0

  // ---- 1. Level first: low water stops the pump and the heater (ICD 4.6)
  out.lowWater = in.level.valid && !in.level.value;

  // ---- 2. Temperature health: several invalid readings in a row = SENSOR_FAULT
  if (in.tempC.valid) {                        // a good reading...
    badTempCycles_ = 0;                        // ...clears the count
  } else if (badTempCycles_ < 255) {           // a bad one (never let the uint8_t wrap)...
    ++badTempCycles_;                          // ...counts
  }
  out.sensorFault = badTempCycles_ >= faultCycles_;

  // ---- 3. Heater: on/off with hysteresis; never heat blind or heat a dry tank
  if (!in.tempC.valid || out.lowWater) {       // no trustworthy temperature, or no water
    heaterOn_ = false;                         // safe state
  } else if (in.tempC.value < in.setpointC - hysteresisC_) { // too cold
    heaterOn_ = true;                          // heat
  } else if (in.tempC.value > in.setpointC + hysteresisC_) { // warm enough
    heaterOn_ = false;                         // stop heating
  }                                            // inside the band: keep the previous decision
  out.heaterOn = heaterOn_;

  // ---- 4. Pump (DC motor stand-in): fixed circulation duty, zero on low water
  out.pumpDuty = out.lowWater ? 0 : runDuty_;
  return out;
}

}  // namespace tlc
