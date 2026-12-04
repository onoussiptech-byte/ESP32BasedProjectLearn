// =============================================================================
// main.cpp - subproject 3.2.10 "Temp and Level Control" (TempLevelControl)
// Inputs : float switch (LevelSwitch, GPIO 27) and water temperature (TemperatureSensor, DS18B20 on GPIO 4)
// Outputs: 12 V DC motor standing in for the pump (PumpDriver, PWM on GPIO 25)
//          and the heater demo resistors (HeaterDriver, GPIO 32)
// Four FreeRTOS tasks and no delay(): safety 100 ms, control 1 s, sensing 1 s, report 1 s.
// Velxio (no DS18B20 part there): write  #define USE_NTC_STANDIN 1  as the very first line.
// =============================================================================
#include <Arduino.h>                           // Serial, FreeRTOS (xTaskCreate...), millis
#include <atomic>                              // values shared between tasks
#include <esp_task_wdt.h>                      // the hardware task watchdog

#include "config.h"                            // pins, periods, priorities, thresholds (3.2.1, 3.2.2)
#include "logger.h"                            // LOGI, LOGW (3.2.4)
#include "types.h"                             // SensorReading, LevelReading (3.2.3)
#include "e1_sensors/LevelSwitch.h"            // input 1: float switch (3.2.5, 3.2.6)
#include "p3_outputs/PumpDriver.h"             // output 1: DC motor = pump stand-in
#include "p3_outputs/HeaterDriver.h"           // output 2: heater demo
#include "control/TempLevelLogic.h"            // the decisions (pure C++)

#ifndef USE_NTC_STANDIN
#define USE_NTC_STANDIN 0                      // 1 = NTC part instead of the DS18B20 (Velxio)
#endif
#if USE_NTC_STANDIN
#include "sim/NtcTemperatureSensor.h"          // Velxio stand-in, same readTempC() contract
using TempSensor = NtcTemperatureSensor;
#else
#include "e1_sensors/TemperatureSensor.h"      // input 2: DS18B20, non-blocking (3.2.8, 3.2.9)
using TempSensor = TemperatureSensor;
#endif

namespace {                                    // private to this file

constexpr const char* TAG = "TLC";             // log tag of the subproject
constexpr float SETPOINT_C = cfg::temp::SETPOINT_DEFAULT; // 27 deg C

// ---- One object per input and per output
LevelSwitch level;                             // input 1
TempSensor temp;                               // input 2
PumpDriver pump;                               // output 1
HeaterDriver heater;                           // output 2
tlc::TempLevelLogic logic(cfg::temp::HYSTERESIS, cfg::pump::BOOT_DUTY, cfg::fault::INVALID_CYCLES);

// ---- Data shared between tasks
QueueHandle_t tempMailbox = nullptr;           // sensing -> control: the latest SensorReading (queue of 1)
std::atomic<uint8_t> wantedDuty{0};            // control -> safety: requested pump duty, %
std::atomic<bool> wantedHeater{false};         // control -> safety: requested heater state
std::atomic<bool> lowWaterNow{false};          // safety -> report
std::atomic<bool> faultNow{false};             // control -> report
std::atomic<float> lastTempC{0.0f};            // control -> report
std::atomic<bool> lastTempValid{false};        // control -> report

// ---- Task 1: safety, every 100 ms, highest priority. It alone drives the outputs.
void safetyTask(void*) {
  esp_task_wdt_add(nullptr);                   // this task must feed the 5 s watchdog
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    level.update();                            // one debounce step (3.2.6)
    const bool low = !level.levelOK().value;   // a contact is always readable
    lowWaterNow.store(low);
    if (low) {                                 // ICD 4.6: low water -> pump OFF at once, heater OFF
      pump.forceOff();
      heater.set(false);
    } else {                                   // otherwise apply what the control task asked for
      pump.setTarget(wantedDuty.load());
      heater.set(wantedHeater.load());
      pump.service(cfg::tasks::SAFETY_PERIOD_MS); // soft-start ramp, 1 s from 0 to 100 %
    }
    esp_task_wdt_reset();                      // proof of life
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(cfg::tasks::SAFETY_PERIOD_MS));
  }
}

// ---- Task 2: sensing, every 1 s. Reads the temperature and posts it in the mailbox.
void sensingTask(void*) {
  esp_task_wdt_add(nullptr);
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    const SensorReading r = temp.readTempC();  // never waits (3.2.9)
    xQueueOverwrite(tempMailbox, &r);          // the newest value replaces the old one
    esp_task_wdt_reset();
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(cfg::tasks::SENSING_PERIOD_MS));
  }
}

// ---- Task 3: control, every 1 s. Takes the inputs, decides, posts requests.
void controlTask(void*) {
  esp_task_wdt_add(nullptr);
  TickType_t wake = xTaskGetTickCount();
  SensorReading t{0.0f, false};                // last temperature received
  for (;;) {
    xQueueReceive(tempMailbox, &t, 0);         // a new value if there is one, never wait
    const tlc::Inputs in{t, level.levelOK(), SETPOINT_C};
    const tlc::Outputs out = logic.step(in);   // the rules, pure C++
    wantedDuty.store(out.pumpDuty);
    wantedHeater.store(out.heaterOn);
    faultNow.store(out.sensorFault);
    lastTempC.store(t.value);
    lastTempValid.store(t.valid);
    esp_task_wdt_reset();
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(cfg::tasks::CONTROL_PERIOD_MS));
  }
}

// ---- Task 4: report, every 1 s, lowest priority. Only this task prints status lines.
void reportTask(void*) {
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    LOGI(TAG, "T %.2f C %s | level %s | heater %s | pump %u %% (target %u %%)%s",
         lastTempC.load(), lastTempValid.load() ? "ok" : "INVALID", lowWaterNow.load() ? "LOW" : "OK",
         heater.isOn() ? "ON" : "OFF", pump.duty(), pump.target(), faultNow.load() ? " | SENSOR_FAULT" : "");
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(1000));
  }
}

bool startWatchdog() {                         // 5 s, reset the chip if a watched task hangs
  esp_task_wdt_config_t wdt = {};
  wdt.timeout_ms = cfg::wdt::TIMEOUT_MS;
  wdt.idle_core_mask = 0;                      // watch our tasks only
  wdt.trigger_panic = true;
  esp_err_t err = esp_task_wdt_reconfigure(&wdt); // the Arduino core usually started it already
  if (err == ESP_ERR_INVALID_STATE) err = esp_task_wdt_init(&wdt);
  return err == ESP_OK;
}

}  // namespace

void setup() {
  Serial.begin(115200);
  LOGI(TAG, "Temp and Level Control - setpoint %.1f C, pump stand-in at %u %%", SETPOINT_C, cfg::pump::BOOT_DUTY);
  pump.begin();                                // outputs first, in their safe state: pump OFF
  heater.begin();                              // heater OFF
  level.begin();                               // then the inputs
  temp.begin();
  if (!startWatchdog()) LOGW(TAG, "watchdog not configured");
  tempMailbox = xQueueCreate(1, sizeof(SensorReading)); // before any task uses it
  xTaskCreatePinnedToCore(safetyTask, "safety", cfg::tasks::SAFETY_STACK, nullptr, cfg::tasks::SAFETY_PRIORITY, nullptr, cfg::tasks::SAFETY_CORE);
  xTaskCreatePinnedToCore(controlTask, "control", cfg::tasks::CONTROL_STACK, nullptr, cfg::tasks::CONTROL_PRIORITY, nullptr, cfg::tasks::CONTROL_CORE);
  xTaskCreatePinnedToCore(sensingTask, "sensing", cfg::tasks::SENSING_STACK, nullptr, cfg::tasks::SENSING_PRIORITY, nullptr, cfg::tasks::SENSING_CORE);
  xTaskCreatePinnedToCore(reportTask, "report", 4096, nullptr, 1, nullptr, 1);
}

void loop() { vTaskDelete(nullptr); }          // all the work is in the tasks
