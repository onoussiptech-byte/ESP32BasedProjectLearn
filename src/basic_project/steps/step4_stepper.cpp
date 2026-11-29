// Step 4 - add the stepper motor: its speed follows the potentiometer
#include <Arduino.h>
#include "pins.h"
#include "button.h"
#include "led.h"
#include "potentiometer.h"
#include "stepper.h"

basic::Stepper motor(PIN_STEP, PIN_DIR);        // one object = one motor
unsigned long lastPrintMs = 0;

void setup() {
  Serial.begin(115200);
  buttonBegin();
  ledBegin();
  potBegin();
  motor.begin();
  Serial.println("Step 4: stepper test");
}

void loop() {
  ledSet(buttonIsPressed());
  motor.setSpeed(potToStepsPerSecond());
  motor.update();                               // must run very often: no delay() in loop()
  if (millis() - lastPrintMs >= 1000) {
    lastPrintMs = millis();
    Serial.printf("speed %3d steps/s  position %ld\n", potToStepsPerSecond(), motor.position());
  }
}
