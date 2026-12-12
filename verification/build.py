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
    tmp = Path(tmp)
    artifacts = []
    for directory, name in [(root, "main"),
                            (root / "visual_proof", "recognition-guide"),
                            (root / "visual_proof", "fano-proof")]:
        for _ in range(3):
            res = subprocess.run(
                ["pdflatex", "-interaction=nonstopmode", "-halt-on-error",
                 "-file-line-error", f"-output-directory={tmp}", f"{name}.tex"],
                cwd=directory, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                text=True)
            if res.returncode:
                raise SystemExit(res.stdout[-1100:])
        log = (tmp / f"{name}.log").read_text(errors="replace")
        issues = [s for s in log.splitlines() if re.search(
            r"Overfull|Warning:|Missing character:", s)]
        if issues:
            raise SystemExit(f"{name}:\n" + "\n".join(issues[:10]))
        artifacts.append((directory / f"{name}.pdf", tmp / f"{name}.pdf"))

    for guide_name, pages_name, page_count in [
        ("recognition-guide", "pages", 8), ("fano-proof", "fano-pages", 6)
    ]:
        guide = tmp / f"{guide_name}.pdf"
        info = subprocess.run(["pdfinfo", str(guide)], check=True,
                              stdout=subprocess.PIPE, text=True).stdout
        pages = re.search(r"^Pages:\s+(\d+)\s*$", info, re.MULTILINE)
        if not pages or int(pages.group(1)) != page_count:
            raise SystemExit(f"{guide_name} must have exactly {page_count} pages.")
        render_dir = tmp / guide_name
        render_dir.mkdir()
        subprocess.run(["pdftoppm", "-png", "-r", "180", str(guide),
                        str(render_dir / "page")], check=True)
        pages_dir = root / "visual_proof" / pages_name
        expected = {f"page-{number}.png" for number in range(1, page_count + 1)}
        surplus = {path.name for path in pages_dir.glob("*.png")} - expected
        if surplus:
            raise SystemExit(f"Surplus PNGs in {pages_dir}: " + ", ".join(sorted(surplus)))
        artifacts.extend((pages_dir / name, render_dir / name) for name in sorted(expected))

    if options.update:
        for destination, generated in artifacts:
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(generated.read_bytes())
        print("Updated main.pdf and visual proof PDFs and pages")
    else:
        stale = [str(destination.relative_to(root)) for destination, generated in artifacts
                 if not destination.is_file() or destination.read_bytes() != generated.read_bytes()]
        if stale:
            raise SystemExit("Missing or stale output: " + ", ".join(stale))
        print("Reproduced main.pdf and visual proof PDFs and pages")
