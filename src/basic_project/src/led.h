// led.h - output 1: the LED (Arduino-like C)
#pragma once

void ledBegin();                      // configure the pin, LED off
void ledSet(bool on);                 // true = LED on, false = LED off
