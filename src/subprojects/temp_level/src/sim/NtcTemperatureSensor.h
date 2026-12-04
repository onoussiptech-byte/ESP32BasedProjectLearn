// =============================================================================
// NtcTemperatureSensor.h - subproject 3.2.10: Velxio stand-in for TemperatureSensor
// Velxio has no DS18B20 part. This class keeps the SAME readTempC() contract (value + validity,
// limits, median-of-5 + EMA filter) but reads the "NTC Temperature Sensor" part on GPIO 35.
// A Slide Switch from GPIO 14 to GND "unplugs" the probe. Header only.
// =============================================================================
#pragma once                                   // include this header only once

#include <Arduino.h>                           // analogRead, digitalRead
#include <math.h>                              // logf

#include "config.h"                            // cfg::temp limits and EMA_ALPHA
#include "types.h"                             // SensorReading
#include "e1_sensors/SignalFilter.h"           // MedianEmaFilter (3.2.7)

class NtcTemperatureSensor {
 public:
  bool begin() {
    analogReadResolution(12);                  // 0 to 4095
    pinMode(UNPLUG_PIN, INPUT_PULLUP);         // slide switch to GND = probe unplugged
    return true;                               // nothing can fail here
  }

  SensorReading readTempC() {                  // same contract as TemperatureSensor (ICD 4.5)
    if (digitalRead(UNPLUG_PIN) == LOW) return SensorReading{last_, false}; // "unplugged"
    const int raw = analogRead(NTC_PIN);
    if (raw <= 0 || raw >= 4095) return SensorReading{last_, false};       // open or shorted divider
    const float c = 1.0f / (logf(1.0f / (4095.0f / raw - 1.0f)) / BETA + 1.0f / 298.15f) - 273.15f; // Beta equation
    if (c < cfg::temp::VALID_MIN || c > cfg::temp::VALID_MAX) return SensorReading{last_, false};
    last_ = filter_.update(c);                 // the same filter as the DS18B20 module
    return SensorReading{last_, true};
  }

 private:
  static constexpr uint8_t NTC_PIN = 35;       // NTC part OUT (ADC1; the pH fallback pin of AquaNode, bench only)
  static constexpr uint8_t UNPLUG_PIN = 14;    // a spare pin of the ICD
  static constexpr float BETA = 3950.0f;       // Beta of a common 10 kOhm NTC (check the part's datasheet)
  filt::MedianEmaFilter filter_{cfg::temp::EMA_ALPHA};
  float last_ = 25.0f;                         // last good value
};
