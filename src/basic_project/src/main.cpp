// main.cpp - the basic project: four modules joined by FreeRTOS tasks (real time, no delay())
#include <Arduino.h>                  // also brings FreeRTOS: xTaskCreate, queues, notifications
#include <atomic>                     // std::atomic: a value two tasks can share safely
#include "pins.h"
#include "button.h"
#include "led.h"
#include "potentiometer.h"
#include "stepper.h"

// ---- Timing and priorities: all the numbers in one place ----
static const uint32_t BUTTON_PERIOD_MS = 10;    // read the button 100 times a second
static const uint32_t POT_PERIOD_MS    = 50;    // read the knob 20 times a second
static const uint32_t REPORT_PERIOD_MS = 1000;  // print once a second
static const uint64_t STEP_TICK_US     = 100;   // hardware timer: wake the stepper task every 100 us

static const UBaseType_t PRIO_STEPPER = 3;      // the most urgent: steps must come on time
static const UBaseType_t PRIO_BUTTON  = 2;      // a person is waiting for the LED
static const UBaseType_t PRIO_LED     = 2;
static const UBaseType_t PRIO_POT     = 1;
static const UBaseType_t PRIO_REPORT  = 1;      // the least urgent

// ---- Objects shared between tasks ----
static basic::Stepper motor(PIN_STEP, PIN_DIR);  // used by the stepper task only
static QueueHandle_t speedQueue = nullptr;       // pot task -> stepper task: the latest speed
static TaskHandle_t ledTaskHandle = nullptr;     // button task -> LED task: a notification
static TaskHandle_t stepperTaskHandle = nullptr; // timer interrupt -> stepper task
static hw_timer_t *stepTimer = nullptr;
static std::atomic<int>  sharedSpeed{0};         // written by the stepper task, read by the report
static std::atomic<long> sharedPosition{0};

// ---- Interrupt: the hardware timer, every 100 us (pure C++, kept tiny) ----
void ARDUINO_ISR_ATTR onStepTimer() {
  BaseType_t woken = pdFALSE;
  vTaskNotifyGiveFromISR(stepperTaskHandle, &woken);   // "it is time to look"
  portYIELD_FROM_ISR(woken);                           // switch to the stepper task at once
}

// ---- Task 1: the button, every 10 ms ----
void buttonTask(void *) {
  bool last = false;
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    bool pressed = buttonIsPressed();
    if (pressed != last) {                             // only when it changes
      last = pressed;
      xTaskNotify(ledTaskHandle, pressed ? 1 : 0, eSetValueWithOverwrite);
    }
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(BUTTON_PERIOD_MS));   // sleep until the next period
  }
}

// ---- Task 2: the LED, only when the button task sends news ----
void ledTask(void *) {
  uint32_t value = 0;
  for (;;) {
    xTaskNotifyWait(0, 0, &value, portMAX_DELAY);      // blocked, using no CPU, until notified
    ledSet(value != 0);
  }
}

// ---- Task 3: the potentiometer, every 50 ms ----
void potTask(void *) {
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    int sps = potToStepsPerSecond();
    xQueueOverwrite(speedQueue, &sps);                 // a one-place mailbox: keep the newest only
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(POT_PERIOD_MS));
  }
}

// ---- Task 4: the stepper motor, woken by the timer ----
void stepperTask(void *) {
  int sps = 0;
  for (;;) {
    ulTaskNotifyTake(pdTRUE, portMAX_DELAY);           // wait for the next timer tick
    if (xQueueReceive(speedQueue, &sps, 0) == pdTRUE) {   // new speed? (0 = do not wait)
      motor.setSpeed(sps);
      sharedSpeed = sps;
    }
    motor.update();                                    // steps only when its interval is over
    sharedPosition = motor.position();
  }
}

// ---- Task 5: the report, once a second ----
void reportTask(void *) {
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    Serial.printf("speed %3d steps/s  position %6ld  free heap %u B\n",
                  sharedSpeed.load(), sharedPosition.load(), (unsigned)ESP.getFreeHeap());
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(REPORT_PERIOD_MS));
  }
}

void setup() {
  Serial.begin(115200);
  buttonBegin();
  ledBegin();
  potBegin();
  motor.begin();

  speedQueue = xQueueCreate(1, sizeof(int));           // length 1: used as a mailbox

  //          function     name       stack (bytes) arg      priority      handle
  xTaskCreate(stepperTask, "stepper", 2048, nullptr, PRIO_STEPPER, &stepperTaskHandle);
  xTaskCreate(ledTask,     "led",     2048, nullptr, PRIO_LED,     &ledTaskHandle);
  xTaskCreate(buttonTask,  "button",  2048, nullptr, PRIO_BUTTON,  nullptr);
  xTaskCreate(potTask,     "pot",     2048, nullptr, PRIO_POT,     nullptr);
  xTaskCreate(reportTask,  "report",  4096, nullptr, PRIO_REPORT,  nullptr);

  stepTimer = timerBegin(1000000);                     // timer counts at 1 MHz: 1 tick = 1 us
  timerAttachInterrupt(stepTimer, &onStepTimer);
  timerAlarm(stepTimer, STEP_TICK_US, true, 0);        // every 100 us, repeat for ever

  Serial.println("Basic project: 5 tasks running");
}

void loop() {
  vTaskDelete(nullptr);                                // all the work is in the tasks
}
