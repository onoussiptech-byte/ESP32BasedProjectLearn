// button.h - input 1: the push button (Arduino-like C)
#pragma once

void buttonBegin();                   // configure the pin (call once, in setup)
bool buttonIsPressed();               // debounced state: true while the button is held down
