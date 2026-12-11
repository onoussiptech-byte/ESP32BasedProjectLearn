"""Write src/subprojects/multi_led_blink/pio/*.txt: the real output of the PlatformIO commands of lessons 1.8.7-1.8.10,
run on copies of steps/stepN in a scratch folder. Only the scratch folder's path is replaced by C:\\Projects\\MultiLedBlink
(the folder the lessons use) and the user's home folder by C:\\Users\\you; nothing else is changed.
usage: python src/tools/make_multiled_pio.py <scratch folder> [path to pio.exe]"""
import os, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SUB = ROOT / "src" / "subprojects" / "multi_led_blink"
OUT = SUB / "pio"
WORK = Path(sys.argv[1]).resolve() / "MultiLedBlink"
PIO = sys.argv[2] if len(sys.argv) > 2 else str(Path.home() / ".platformio" / "penv" / "Scripts" / "pio.exe")
HOME = str(Path.home())


def clean(text):
    for p in (str(WORK), str(WORK).replace("\\", "/")):
        text = text.replace(p, "C:\\Projects\\MultiLedBlink" if "\\" in p else "C:/Projects/MultiLedBlink")
    text = text.replace(HOME, "C:\\Users\\you").replace(HOME.replace("\\", "/"), "C:/Users/you")
    text = re.sub(r"\x1b\[[0-9;]*m", "", text)
    text = re.sub(r"Took \d+\.\d+ seconds", "Took N seconds", text)          # timings differ on every PC
    text = re.sub(r"\[(SUCCESS|FAILED)\] Took", r"[\1] Took", text)
    return text


def run(name, shown, *args, cwd=None):
    r = subprocess.run([PIO, *args], cwd=cwd or WORK, capture_output=True, text=True, encoding="utf-8", errors="replace",
                       env=dict(os.environ, PLATFORMIO_NO_ANSI="true", PLATFORMIO_FORCE_ANSI="false"))
    (OUT / name).write_text("$ " + shown + "\n" + clean(r.stdout + r.stderr).rstrip() + "\n", encoding="utf-8")
    print(name, r.returncode)
    return r.returncode


def put(step):
    for item in WORK.iterdir():
        if item.name not in (".pio",):
            shutil.rmtree(item) if item.is_dir() else item.unlink()
    shutil.copytree(SUB / "steps" / f"step{step}", WORK, dirs_exist_ok=True)


OUT.mkdir(exist_ok=True)
if WORK.exists():
    shutil.rmtree(WORK)
WORK.mkdir(parents=True)
run("01-version.txt", "pio --version", "--version")
run("02-boards.txt", "pio boards nodemcu-32s", "boards", "nodemcu-32s")
run("03-init.txt", "pio project init --board nodemcu-32s --project-option \"framework=arduino\"",
    "project", "init", "--board", "nodemcu-32s", "--project-option", "framework=arduino")
put(0)
run("04-build-step0.txt", "pio run", "run")
put(1)
run("05-build-step1.txt", "pio run", "run")
put(4)
run("06-build-step4.txt", "pio run", "run")
run("07-targets.txt", "pio run --list-targets", "run", "--list-targets")
run("08-clean.txt", "pio run -t clean", "run", "-t", "clean")
