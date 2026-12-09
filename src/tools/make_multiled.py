"""Prepare src/subprojects/multi_led_blink/ for lessons 1.8.9 and 1.8.10 (MultiLED Blink):
steps/step0..step4 = the project at each commit of the tutorial (step4 = the BlinkLEDs project exactly as given),
git/*.txt = the real output of the tutorial's git commands, run in a fresh repository with fixed dates and a neutral
author, so the hashes in the lessons are reproducible.  usage: python src/tools/make_multiled.py <BlinkLEDs folder> <this repo> [scratch folder for the demo repository]"""
import os, shutil, subprocess, sys
from pathlib import Path

USER, APP = Path(sys.argv[1]), Path(sys.argv[2])
OUT = APP / "src" / "subprojects" / "multi_led_blink"
STEPS = OUT / "steps"

INI0 = """; PlatformIO Project Configuration File
;
;   Build options: build flags, source filter
;   Upload options: custom upload port, speed and extra flags
;   Library options: dependencies, extra library storages
;   Advanced options: extra scripting
;
; Please visit documentation for the other options and examples
; https://docs.platformio.org/page/projectconf.html

[env:nodemcu-32s]
platform = espressif32
board = nodemcu-32s
framework = arduino
"""
MAIN0 = """#include <Arduino.h>

// put function declarations here:
int myFunction(int, int);

void setup() {
  // put your setup code here, to run once:
  int result = myFunction(2, 3);
}

void loop() {
  // put your main code here, to run repeatedly:
}

// put function definitions here:
int myFunction(int x, int y) {
  return x + y;
}"""
MAIN1 = """#include <Arduino.h>
// Arduino Blink Example

constexpr uint8_t LED_PIN = 4;
constexpr uint32_t Dl_MS = 500;
void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(Dl_MS);
  digitalWrite(LED_PIN, LOW);
  delay(Dl_MS);
}"""
MAIN2 = """#include <Arduino.h>
// Arduino Blink Example

constexpr uint8_t LED_PIN = 4;
constexpr uint32_t Dl_MS = 500;

const int LED1_PIN = 4;
const unsigned long HIGH_TIME_1 = 1200; // 1.2 seconds
const unsigned long LOW_TIME_1  = 800;  // 0.8 seconds

unsigned long previousMillis1 = 0;
bool led1State = HIGH;

void setup() {
  Serial.begin(115200);
  pinMode(LED1_PIN, OUTPUT);
  digitalWrite(LED1_PIN, led1State); // Start ON
}

void loop() {
  unsigned long currentMillis = millis();
  unsigned long waitTime = (led1State == HIGH) ? HIGH_TIME_1 : LOW_TIME_1;

  if (currentMillis - previousMillis1 >= waitTime) {
    previousMillis1 = currentMillis;
    led1State = !led1State;           // Flip between HIGH and LOW
    digitalWrite(LED1_PIN, led1State);
  }
}"""
MAIN3 = """#include <Arduino.h>
// Arduino Blink Example

constexpr uint8_t LED_PIN = 4;
constexpr uint32_t Dl_MS = 500;

// ---- LED 1: 1.2 s ON, 0.8 s OFF
const int LED1_PIN = 4;
const unsigned long HIGH_TIME_1 = 1200; // 1.2 seconds
const unsigned long LOW_TIME_1  = 800;  // 0.8 seconds

unsigned long previousMillis1 = 0;
bool led1State = HIGH;

void setupTask1() {
  pinMode(LED1_PIN, OUTPUT);
  digitalWrite(LED1_PIN, led1State); // Start ON
}

void loopTask1() {
  unsigned long currentMillis = millis();
  unsigned long waitTime = (led1State == HIGH) ? HIGH_TIME_1 : LOW_TIME_1;

  if (currentMillis - previousMillis1 >= waitTime) {
    previousMillis1 = currentMillis;
    led1State = !led1State;           // Flip between HIGH and LOW
    digitalWrite(LED1_PIN, led1State);
  }
}

// ---- LED 2: 0.5 s ON, 0.5 s OFF
const int LED2_PIN = 5;
const unsigned long HIGH_TIME_2 = 500;  // 0.5 seconds
const unsigned long LOW_TIME_2  = 500; // 0.5 seconds

unsigned long previousMillis2 = 0;
bool led2State = HIGH;

void setupTask2() {
  pinMode(LED2_PIN, OUTPUT);
  digitalWrite(LED2_PIN, led2State); // Start ON
}

void loopTask2() {
  unsigned long currentMillis = millis();
  unsigned long waitTime = (led2State == HIGH) ? HIGH_TIME_2 : LOW_TIME_2;

  if (currentMillis - previousMillis2 >= waitTime) {
    previousMillis2 = currentMillis;
    led2State = !led2State;           // Flip between HIGH and LOW
    digitalWrite(LED2_PIN, led2State);
  }
}

void setup() {
  Serial.begin(115200);
    setupTask1();
    setupTask2();
}

void loop() {
  loopTask1();
  loopTask2();
}"""


def write(p, text):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes(text.encode("utf-8"))                       # UTF-8, no BOM, LF


def base(step, ini):
    d = STEPS / step
    if d.exists():
        shutil.rmtree(d)
    for f in (".gitignore", "include/README", "lib/README", "test/README"):
        write(d / f, (USER / f).read_bytes().decode("utf-8").replace("\r\n", "\n"))
    write(d / "platformio.ini", ini)
    return d


ini_final = (USER / "platformio.ini").read_bytes().decode("utf-8").replace("\r\n", "\n")
d = base("step0", INI0); write(d / "src/main.cpp", MAIN0)
d = base("step1", ini_final); write(d / "src/main.cpp", MAIN1)
d = base("step2", ini_final); write(d / "src/main.cpp", MAIN2)
d = base("step3", ini_final); write(d / "src/main.cpp", MAIN3)
d = base("step4", ini_final)
for f in ("main.cpp", "TaskLed1.h", "TaskLed1.cpp", "TaskLed2.h", "TaskLed2.cpp"):
    write(d / "src" / f, (USER / "src" / f).read_bytes().decode("utf-8").replace("\r\n", "\n"))
print("steps written")

# ---------------------------------------------------------------- the git transcripts
REPO = Path(sys.argv[3]) if len(sys.argv) > 3 else Path(os.environ["TEMP"]) / "mlb_git_demo"
GIT = OUT / "git"
if GIT.exists():
    shutil.rmtree(GIT)
GIT.mkdir(parents=True)
if REPO.exists():
    shutil.rmtree(REPO)
proj = REPO / "MultiLedBlink"
proj.mkdir(parents=True)
clock = [0]
env = dict(os.environ, GIT_CONFIG_GLOBAL=str(REPO / "gitconfig"), GIT_CONFIG_NOSYSTEM="1", LANG="C", LC_ALL="C")
(REPO / "gitconfig").write_text("", encoding="utf-8")


def git(*args, show=True):
    clock[0] += 1
    t = f"2026-12-01T10:{clock[0]:02d}:00+01:00"
    e = dict(env, GIT_AUTHOR_DATE=t, GIT_COMMITTER_DATE=t)
    r = subprocess.run(["git", "-c", "color.ui=false", "-c", "core.autocrlf=false", "-c", "core.pager=cat", *args],
                       cwd=proj, env=e, capture_output=True, text=True, encoding="utf-8")
    out = (r.stdout + r.stderr).replace(str(proj).replace("\\", "/"), "C:/Projects/MultiLedBlink").replace(str(proj), "C:\\Projects\\MultiLedBlink")
    if r.returncode:
        raise SystemExit(f"git {' '.join(args)} failed:\n{out}")
    return ("$ git " + " ".join(a if " " not in a else f'"{a}"' for a in args) + "\n" + out.rstrip("\n")).rstrip("\n")


def put(step):                                                # the working folder becomes the project at this step
    for p in proj.iterdir():
        if p.name != ".git":
            shutil.rmtree(p) if p.is_dir() else p.unlink()
    shutil.copytree(STEPS / step, proj, dirs_exist_ok=True)


def save(name, *blocks):
    (GIT / name).write_bytes(("\n\n".join(blocks) + "\n").encode("utf-8"))


save("01-config.txt", git("config", "--global", "user.name", "Student Name"),
     git("config", "--global", "user.email", "student@example.com"),
     git("config", "--global", "init.defaultBranch", "main"),
     git("config", "--global", "--list"))
put("step0")
save("02-init.txt", git("init"), git("status"))
save("03-first-add.txt", git("add", "."), git("status"))
save("04-first-commit.txt", git("commit", "-m", "Create the PlatformIO project"), git("log"))
put("step1")
save("05-step1-status-diff.txt", git("status"), git("diff"))
save("06-step1-stage.txt", git("add", "platformio.ini", "src/main.cpp"), git("status"), git("diff", "--staged", "--stat"))
save("07-step1-commit.txt", git("commit", "-m", "Blink LED 1 with delay()"), git("log", "--oneline"))
put("step2")
save("08-step2-diff.txt", git("diff", "--stat"), git("diff"))
# a mistake and its repair: stage, unstage, stage again
save("09-step2-unstage.txt", git("add", "src/main.cpp"), git("restore", "--staged", "src/main.cpp"), git("status", "--short"))
save("10-step2-commit.txt", git("add", "src/main.cpp"), git("commit", "-m", "Blink LED 1 without blocking: millis()"),
     git("log", "--oneline"))
put("step3")
save("11-step3-commit.txt", git("status", "--short"), git("diff", "--stat"), git("commit", "-am", "Add LED 2 with its own rhythm"),
     git("log", "--oneline"))
save("12-branch.txt", git("switch", "-c", "split-modules"), git("branch"))
put("step4")
save("13-step4-status.txt", git("status"))
save("14-step4-commit.txt", git("add", "src"), git("status", "--short"), git("commit", "-m", "Move each LED task into its own module"),
     git("log", "--oneline", "--graph", "--all"))
save("15-merge.txt", git("switch", "main"), git("merge", "split-modules"), git("log", "--oneline", "--graph"), git("branch", "-d", "split-modules"))
save("16-tag.txt", git("tag", "-a", "v1.0", "-m", "MultiLED Blink, first working version"), git("tag"), git("log", "--oneline", "--decorate"))
save("17-show.txt", git("show", "--stat", "v1.0"))
save("18-history-file.txt", git("log", "--oneline", "--follow", "--", "src/main.cpp"))
save("19-remote.txt", git("remote", "add", "origin", "https://github.com/YOUR-NAME/MultiLedBlink.git"), git("remote", "-v"))
print("transcripts:", sorted(p.name for p in GIT.iterdir()))
shutil.rmtree(REPO, ignore_errors=True)
