"""Write src/subprojects/multi_led_blink/velxio/stepN.vlx: Velxio project files (File > Open project) holding the
circuit of MultiLED Blink (ESP32 DevKit V1, two 220-ohm resistors, two LEDs) and the code of each step.
Velxio builds an Arduino project from sketch.ino, so src/main.cpp of each step becomes sketch.ino; the module files
of step 4 (TaskLed1.h ...) keep their names.   usage: python src/tools/make_multiled_velxio.py"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SUB = ROOT / "src" / "subprojects" / "multi_led_blink"
OUT = SUB / "velxio"

COMPONENTS = [
    {"id": "r1", "metadataId": "resistor", "x": 320, "y": 205, "properties": {"value": "220"}},
    {"id": "led1", "metadataId": "led", "x": 470, "y": 190, "properties": {"color": "red"}},
    {"id": "r2", "metadataId": "resistor", "x": 320, "y": 105, "properties": {"value": "220"}},
    {"id": "led2", "metadataId": "led", "x": 470, "y": 90, "properties": {"color": "green"}},
]


def wire(id_, a, b, color):
    return {"waypoints": [], "id": id_, "start": {"componentId": a[0], "pinName": a[1]},
            "end": {"componentId": b[0], "pinName": b[1]}, "color": color}


WIRES = [
    wire("w-gpio4-r1", ("esp32", "4"), ("r1", "1"), "#e67e22"),
    wire("w-r1-led1", ("r1", "2"), ("led1", "A"), "#e67e22"),
    wire("w-led1-gnd", ("led1", "C"), ("esp32", "GND.1"), "#2c3e50"),
    wire("w-gpio5-r2", ("esp32", "5"), ("r2", "1"), "#27ae60"),
    wire("w-r2-led2", ("r2", "2"), ("led2", "A"), "#27ae60"),
    wire("w-led2-gnd", ("led2", "C"), ("esp32", "GND.1"), "#2c3e50"),
]


def project(step):
    src = SUB / "steps" / f"step{step}" / "src"
    files = [{"name": "sketch.ino", "content": (src / "main.cpp").read_text(encoding="utf-8")}]
    for f in sorted(src.iterdir()):
        if f.name != "main.cpp":
            files.append({"name": f.name, "content": f.read_text(encoding="utf-8")})
    return {"format": "velxio-project", "version": 1, "name": f"MultiLedBlink-step{step}",
            "boards": [{"id": "esp32", "boardKind": "esp32", "x": 50, "y": 50, "activeFileGroupId": "group-esp32",
                        "languageMode": "arduino", "serialBaudRate": 115200}],
            "fileGroups": {"group-esp32": files}, "components": COMPONENTS, "wires": WIRES, "activeBoardId": "esp32"}


OUT.mkdir(exist_ok=True)
for step in (1, 2, 3, 4):
    (OUT / f"MultiLedBlink-step{step}.vlx").write_text(json.dumps(project(step), indent=2) + "\n", encoding="utf-8")
    print("wrote", f"MultiLedBlink-step{step}.vlx")
