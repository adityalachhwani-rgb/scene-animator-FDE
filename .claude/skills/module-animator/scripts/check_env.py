#!/usr/bin/env python3
"""check_env.py: say what is installed and what is missing, with the fix for each. Changes nothing, calls no network.

    python scripts/check_env.py

Checks Python 3.9 or newer, PyYAML, openpyxl, edge-tts, Pillow, Playwright and its Chromium, and ffmpeg on PATH.
Exit code 1 when anything the pipeline needs is missing. On Windows the hints name the PowerShell command.
"""
import importlib
import platform
import shutil
import sys

WIN = platform.system() == "Windows"
PIP = "python -m pip install"
MODS = [("yaml", "PyYAML", "pyyaml"), ("openpyxl", "openpyxl", "openpyxl"), ("edge_tts", "edge-tts", "edge-tts"),
        ("PIL", "Pillow", "pillow"), ("playwright", "Playwright", "playwright")]
bad = 0


def line(ok, what, fix=""):
    global bad
    print(("ok      " if ok else "MISSING ") + what + ("" if ok else f"\n          fix: {fix}"))
    bad += not ok


line(sys.version_info >= (3, 9), f"Python {platform.python_version()}",
     "install Python 3.11 or newer from python.org and tick 'Add python.exe to PATH'" if WIN else "install Python 3.9 or newer")
for mod, label, pipname in MODS:
    try:
        importlib.import_module(mod)
        line(True, label)
    except ImportError:
        line(False, label, f"{PIP} {pipname}")
try:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        path = p.chromium.executable_path
    import os
    line(os.path.exists(path), "Playwright Chromium", "python -m playwright install chromium")
except Exception:  # noqa: BLE001
    line(False, "Playwright Chromium", "python -m playwright install chromium")
ff = shutil.which("ffmpeg")
line(bool(ff), "ffmpeg on PATH" + (f" ({ff})" if ff else ""),
     "winget install Gyan.FFmpeg, then close and reopen the terminal so PATH refreshes" if WIN else "install ffmpeg with your package manager")
print()
print("Everything the pipeline needs is installed." if not bad else f"{bad} item(s) missing. Edge voice also needs internet access at build time (not checked here).")
sys.exit(1 if bad else 0)
