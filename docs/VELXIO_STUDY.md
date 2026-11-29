# Velxio study for sub-lesson 3.1.8 "Get started with Velxio"

Study made on 29 November 2026 from Velxio's own sources only. Nothing here is generated into the app yet.
Velxio changes quickly: re-check the marked points (⚠) just before writing the lesson.

## Sources (official)

| Key | Source | What it gives |
|---|---|---|
| S1 | https://velxio.dev/docs/ (user docs): first-project, interface-tour, placing-components, wiring, serial-monitor, libraries, projects, boards/overview, boards/esp32, wifi-iot/esp32-wifi, instruments/analog-simulation | The user interface, step by step |
| S2 | https://github.com/davidmonterocrespo24/velxio : README.md, docs/getting-started.md | What Velxio is, licence, ways to run it, boards |
| S3 | same repo: docs/components.md, docs/ESP32_EMULATION.md, docs/emulator.md, docs/ARCHITECTURE.md | Parts catalogue, ESP32 engine, pins, wiring internals |
| S4 | https://developer.espressif.com/blog/2026/07/velxio-browser-based-esp32-simulation/ (31 July 2026, by Velxio's author David Montero Crespo; community article, not verified by Espressif) | ESP32 overview, first ESP32 example |
| S5 | https://velxio.dev/examples | The example gallery |

## 1. What Velxio is

- A free, open-source simulator of microcontroller boards and circuits that runs in the web browser (S1, S2).
- It runs the **real compiled firmware** on an emulated chip: AVR and RP2040 boards are emulated in the browser (avr8js, rp2040js);
  the ESP32 family runs on a **QEMU** machine on Velxio's server (lcgamboa QEMU fork, the one used by PICSimLab) (S2, S3, S4).
- Analog parts are solved by **ngspice compiled to WebAssembly** (SPICE), coupled with the digital simulation (S3, S4).
- Inspired by Wokwi and reuses some of its open libraries (wokwi-elements, avr8js, rp2040js) (S2).
- Licence: **AGPLv3**, or a paid commercial licence (S2).
- Ways to use it (S2): hosted at **velxio.dev** (no install); **Docker** (`docker run ... -p 3080:80 ghcr.io/davidmonterocrespo24/velxio:master`, then http://localhost:3080);
  from source (Node 18+, Python 3.12+, arduino-cli; ESP32 then needs Docker or a hand-built QEMU); a desktop app (Tauri) that needs the paid Pro plan.
- Plans (S1, S2, velxio.dev home): the free plan runs Arduino, Pico and ESP32 boards; STM32 and Raspberry Pi (Linux) need a paid plan;
  saving private projects is paid, public projects are free; an account is needed to save. ⚠ Free ESP32 runs are "time-capped" (home page).

## 2. Boards relevant to AquaNode (S1 boards/overview, S2, S4)

- Classic ESP32: **ESP32 DevKit V1**, DevKit-C V4, ESP32-CAM, Lolin32 Lite (Xtensa LX6). Also ESP32-S3 and ESP32-C3 families.
- Languages on the ESP32 family: **Arduino C++**, MicroPython, ESP-IDF (selector in the toolbar).
- ESP32 Arduino builds use **arduino-esp32 3.3.10 on ESP-IDF 5.5** (S3, S4). Sketches with the old 2.x LEDC API (`ledcSetup`, `ledcAttachPin`) do not compile (S3).
  AquaNode already uses the 3.x API (`ledcAttach`), so this fits.
- Cold ESP32 builds take a few minutes, warm builds under a minute (S4).

## 3. The interface (S1 interface-tour)

- Menu bar: File · Edit · View · Account · Help.
- Toolbar, left to right: layout (Code / Circuit / Both), language selector, **Compile** (Ctrl+B), **Run**, **Stop**, **Reset**, **Libraries**,
  Output toggle, **Board selector**, **Serial**, **Scope**, **Add**.
- Left: the project **file tree** (sketch.ino, libraries.json, ...), with icons for new workspace, open, save.
- Centre: the **circuit canvas** (scroll to pan, zoom bottom-right, right-click a part = part inspector), with a yellow **SPICE** badge.
- Bottom: **Output** (compiler messages), **Serial monitor** (one tab per board), **Oscilloscope**.
- Right: an AI assistant (Basic, Agent, Tutor tabs; daily limits on the free plan).

## 4. Basic workflow to teach (S1 first-project, placing-components, wiring, serial-monitor, libraries, projects)

1. Open https://velxio.dev/editor or load an example: https://velxio.dev/example/esp32-blink-led (ESP32 DevKit, LED on GPIO4 through a resistor; on-board LED GPIO2).
2. Choose the board with the **Board selector**, the language **Arduino C++**.
3. Write the code in the editor (Monaco: highlighting, completion; several .ino/.h/.cpp files possible).
4. Add parts: **Add** (or **+** on the canvas) opens the component picker; search, filter by category, click a card to place it; drag to move;
   right-click for the part inspector (properties, pinout, datasheet, rotate, delete); Delete removes it.
5. Wire: click a pin, then click the other pin (right-angle routing); Esc cancels; click a wire then Delete removes it;
   colour keys while drawing: 0 black, 2 red, 3 orange, 4 gold, 5 green, 6 blue, y yellow, ... (red/black kept for power).
6. **Compile** (Ctrl+B), then **Run**; **Stop** / **Reset**.
7. **Serial**: the monitor at the bottom; baud must match `Serial.begin(115200)`; type and **Send** with a line-ending choice. Nothing appears without `Serial.begin()`.
8. Libraries: **Libraries** button, search the Arduino registry, add; they are listed in `libraries.json`; a missing one gives "No such file or directory".
9. Save: save icon or Ctrl+S (account); Public or Private (paid); open `.vlx` files or **Wokwi `.zip` archives**.

## 5. Parts catalogue and AquaNode stand-ins (S1 parts sidebar, S3 components.md)

About 150 parts in 11 categories (S3). Checked against what AquaNode needs:

| AquaNode part | In Velxio? | Stand-in for the lesson |
|---|---|---|
| ESP32 DevKit V1 | Yes | the real board |
| DS18B20 (1-Wire) | **No** (not in docs or catalogue) | NTC temperature sensor on an ADC pin, or the simulated sensors of SIM_MODE |
| ADS1115 | **No** | read the pH stand-in directly on GPIO 35 (ADC1), as the firmware's fallback already does |
| PH-4502C / pH probe | **No** | **Potentiometer** on GPIO 35 (0–3.3 V mapped to pH in code) |
| YF-S201 flow sensor | No | **Signal Generator** (square wave) on GPIO 34; ⚠ confirm its exact controls on its part page |
| Float switch | No | **Slide Switch** or Pushbutton to GND on GPIO 27 |
| IRLZ44N MOSFET | No, but **2N7000** and **IRF540** N-MOSFETs exist | IRF540 with a gate resistor, pull-down, diode |
| 1N5819 flyback diode | **Yes** (1N5819, 1N5817, 1N4007, 1N4148) | the real part |
| 12 V pump / air pump | No standalone DC motor part (examples model a motor as a resistor or use the L293D) | LED + resistor, or servo |
| Power supply / rails | Yes (configurable supply, GND/5V/3V3 rails) | the real part |
| Resistors, capacitors, potentiometers, LED | Yes | the real parts |
| Instruments | Voltmeter, ammeter, oscilloscope (4 channels, logic mode), signal/function generator | for the bench checks |

ESP32 emulation (S1 boards/esp32, S3): GPIO, PWM (LEDC, 16 channels), ADC (12-bit, 0–3300 mV, fed by canvas potentiometers or SPICE nodes),
I2C, SPI, UART0–2, timers, interrupts on GPIO. Input-only pins 34, 35, 36, 39 are modelled.
Not supported (S3): touch, DAC, more than one ESP32 per run, flash other than 4 MB. ⚠ Bluetooth: the docs disagree (emulator.md: basic BLE; ESP32_EMULATION.md: none). Treat Bluetooth as not available, as CLAUDE.md already plans.

## 6. Wi-Fi and the web server (S1 wifi-iot/esp32-wifi, S3, S4)

- The ESP32 joins a **built-in network as a station**: Velxio-GUEST (open), PICSimLabWifi, Espressif, MasseyWifi. The compiler rewrites every SSID in the sketch
  to a built-in one and blanks the password, so AquaNode's SIM_MODE station code still connects. There is no soft-AP (matches CLAUDE.md: SoftAP not simulated).
- A "WiFi Access Point" part can define a custom SSID (paid plans list "custom WiFi access points").
- Internet through SLIRP NAT (real DHCP, DNS, TCP). When running, a **WiFi badge** in the toolbar opens the ESP32's own web server in the browser through Velxio's IoT gateway.
  So AquaNode's `/`, `/api/status` and `/api/cmd` can be reached from the browser in SIM_MODE. ⚠ To be tried on the real site before writing.

## 7. Questions to settle before writing 3.1.8 (⚠)

1. Whether Velxio keeps sub-folders (`src/e1_sensors/...`) and a `platformio.ini`: Velxio builds Arduino sketches with arduino-cli, not PlatformIO.
   The lesson should therefore start with small single-file sketches, and leave the full AquaNode build to PlatformIO.
2. The Signal Generator part's controls (frequency, square wave), for the flow pulses on GPIO 34.
3. The exact free-plan time cap for ESP32 runs.
4. How the WiFi badge shows the web server.

## 8. Consequences for the course

- 3.1.8 is now "Get started with Velxio" / "Prise en main de Velxio" (course.json).
- The end of 3.1.7 still says "Next, in 3.1.8, we read the whole platformio.ini line by line" (s07.json p3 and p4): it must change when 3.1.8 is written.
- Proposed pages for 3.1.8 (4 at most): (1) what Velxio is, boards, plans, how it simulates; (2) the interface and a first ESP32 blink;
  (3) adding parts, wiring, Serial, libraries, saving; (4) AquaNode stand-ins (pot on 35, generator on 34, slide switch on 27, LEDs/MOSFET on 25, 26, 32, 33), Wi-Fi and limits, pitfalls.
