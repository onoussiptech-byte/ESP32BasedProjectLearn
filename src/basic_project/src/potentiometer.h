// potentiometer.h - input 2: the potentiometer (Arduino-like C)
#pragma once

void potBegin();                      // configure the ADC
int  potReadRaw();                    // 0 .. 4095 for 0 .. 3.3 V
int  potToStepsPerSecond();           // 0 (stopped) or 50 .. 800 steps per second
