"""Build the notes in isolation. Refuse stale or incomplete typesetting."""
import argparse
import os
from pathlib import Path
import re
import subprocess
import tempfile

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--update", action="store_true")
options = parser.parse_args()
os.environ.update(SOURCE_DATE_EPOCH="1767225600", FORCE_SOURCE_DATE="1")
with tempfile.TemporaryDirectory() as tmp:
    for _ in range(3):
        res = subprocess.run(
            ["pdflatex", "-interaction=nonstopmode", "-halt-on-error",
             "-file-line-error", f"-output-directory={tmp}", "main.tex"],
            cwd=root, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        if res.returncode:
            raise SystemExit(res.stdout[-1100:])
    log = (Path(tmp) / "main.log").read_text(errors="replace")
    issues = [s for s in log.splitlines() if re.search(
        r"Overfull|Warning:|Missing character:", s)]
    if issues:
        raise SystemExit("\n".join(issues[:10]))
    generated = (Path(tmp) / "main.pdf").read_bytes()
    pdf = root / "main.pdf"
    if options.update:
        pdf.write_bytes(generated)
    elif not pdf.is_file() or pdf.read_bytes() != generated:
        raise SystemExit("The tracked manuscript does not match the typeset sources.")
    print("Updated main.pdf" if options.update else "Reproduced main.pdf")
