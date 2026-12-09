# MultiLED Blink (lessons 1.8.9 and 1.8.10)

Two LEDs blink at different rhythms on an ESP32 (NodeMCU-32S board, PlatformIO, Arduino framework), without `delay()`:

| LED | GPIO | ON | OFF |
|---|---|---|---|
| LED 1 | 4 | 1.2 s | 0.8 s |
| LED 2 | 5 | 0.5 s | 0.5 s |

Each LED goes through a resistor (220 Ω to 330 Ω) to GND. GPIO 5 is a strapping pin: it is safe for an LED, but keep it free of
strong pull-downs at boot.

## `steps/`: the project at each commit of the tutorial

| Folder | Commit message | What changes |
|---|---|---|
| `step0` | Create the PlatformIO project | The files PlatformIO makes for a new project |
| `step1` | Blink LED 1 with delay() | `monitor_speed`, `upload_speed`; a blocking blink |
| `step2` | Blink LED 1 without blocking: millis() | Asymmetric timing with `millis()` |
| `step3` | Add LED 2 with its own rhythm | Two tasks in one file |
| `step4` | Move each LED task into its own module | `TaskLed1.h/.cpp`, `TaskLed2.h/.cpp` (the finished project) |

`step4` is the original BlinkLEDs project, unchanged. Every step compiles with PlatformIO (espressif32 8.0.0). With
`-Wall -Wextra`, steps 1 to 4 give no warning; `step0` gives one (`unused variable 'result'`), which comes from PlatformIO's
new-project template and is a good first warning to read.

## `git/`: real git output

The `.txt` files are the output of the tutorial's git commands, recorded in a fresh repository with a neutral author
(`Student Name <student@example.com>`) and fixed dates, so the commit hashes shown in the lessons (`be086c8`, `480595e`,
`800765f`, `0ab7b3a`, `60b6601`) are always the same. A student's own hashes will differ: they depend on the name, e-mail and time.

Lessons quote these files with `"project": "multiled"` (code, `"firmware": "step2/src/main.cpp"`) and
`"project": "multigit"` (transcripts, `"firmware": "04-first-commit.txt"`).
