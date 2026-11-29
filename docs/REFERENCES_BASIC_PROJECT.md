# Offline references for the basic project (3.1.9, 3.1.10)

All files are in this `docs/` folder and indexed with exact pages in `src/references/index.json` (key in brackets),
so a lesson can link to the right page with no internet. Downloaded or printed on 29-30 November 2026.

| Key | File | Source | Licence | Used for |
|---|---|---|---|---|
| freertos_book | freertos-mastering-kernel-v1.1.0.pdf | FreeRTOS project, GitHub release V1.1.0 (Aug 2024): github.com/FreeRTOS/FreeRTOS-Kernel-Book | CC BY-SA 4.0 (licenses/) | Tasks, priorities, delays, queues, notifications, mutexes (3.1.10) |
| idf | esp-idf-en-v5.3-esp32.pdf (already here) | Espressif | Espressif | "FreeRTOS Overview" p2175, "FreeRTOS (IDF)" p2177 (SMP, tasks, cores), "Task Watchdog Timer" p2509, "GPIO & RTC GPIO" p1203, LEDC, ADC |
| beej_c | beej-guide-c-programming.pdf | beej.us/guide/bgc (v1.1.0) | free download from the author | C: Multifile Projects, Includes and Function Prototypes, Repeated Includes, static and extern, scope, const, volatile |
| cpp_ref | cpp-language-reference.pdf | Printed pages of cppreference.com (CC BY-SA 3.0) and the GCC C preprocessor manual (GFDL) | as stated | #include, header files, include guards, translation phases, ODR, storage class, extern "C", namespaces, classes, enum, constexpr, const/volatile, references, lambdas, std::atomic |
| pio_docs | platformio-docs-guide.pdf | Printed pages of docs.platformio.org | Apache-2.0 | VS Code IDE, platformio.ini, [env], build_flags, lib_deps, monitor_speed, upload_port, LDF, pio project init / run / device monitor, espressif32, esp32dev, Arduino |
| pio_rnt | Getting Started with VS Code and PlatformIO IDE … .pdf (added by the author) | Random Nerd Tutorials | copyright of RNT: use on the PC only, do not cite in lessons published to phones | Installation walk-through |
| arduino_esp32 | arduino-esp32-api-guide.pdf | Printed pages of docs.espressif.com/projects/arduino-esp32 | LGPL-2.1 | Getting started, GPIO, ADC, LEDC, Timer, Troubleshooting |
| arduino_ref | arduino-language-reference.pdf | Printed pages of docs.arduino.cc | CC BY-SA | pinMode, digitalRead, digitalWrite, analogRead, map, millis, micros, delay, delayMicroseconds, attachInterrupt |
| velxio_docs | velxio-user-guide.pdf | Printed pages of velxio.dev/docs | not stated on the site (Velxio itself is AGPLv3): keep citations few | First project, interface, projects, placing components, wiring, part inspector, compile and run, simulation control, serial monitor, libraries, ESP32 boards, instruments, the parts Pushbutton, Potentiometer, LED, Resistor 220 Ω, Stepper Motor, A4988 |
| a4988 | a4988-datasheet.pdf | Allegro MicroSystems | manufacturer datasheet | STEP/DIR, microstepping table, typical application, pin-out |

`printed-docs-manifest.json` lists every printed page with its URL and first page in the PDF.
The printed PDFs were made with headless Microsoft Edge (`print-to-pdf`), one bookmark per page.

The compiled basic project itself is in `src/basic_project/` (PlatformIO, espressif32@8.0.0); lessons quote it with
`{"type": "code", "project": "basic", "firmware": "src/button.cpp"}`, so a lesson can never show code that differs.
