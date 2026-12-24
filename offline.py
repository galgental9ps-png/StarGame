"""Build a self-contained HTML copy from the web version with Python 3."""
import base64
import re
from pathlib import Path

root = Path(__file__).resolve().parent
page = (root / "index.html").read_text(encoding="utf-8")
script = (root / "game.js").read_text(encoding="utf-8")
style = (root / "style.css").read_text(encoding="utf-8")

def embed(match):
    raw = (root / match[0]).read_bytes()
    return "data:image/png;base64," + base64.b64encode(raw).decode("ascii")

script = re.sub(r"assets/[a-zA-Z0-9_-]+\.png", embed, script)
page = page.replace('<link rel="stylesheet" href="style.css?v=3">', '<style>' + style + '</style>')
page = page.replace('<script src="game.js?v=3"></script>', '<script>' + script + '</script>')
Path("Schattenhain-Himmelskrone.html").write_text(page, encoding="utf-8")
