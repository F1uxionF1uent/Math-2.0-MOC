"""Repair legacy TeX escapes in build inputs while retaining canonical Markdown sources."""
from pathlib import Path
import re
import sys

for page in Path(sys.argv[1]).rglob("*.md"):
    original = page.read_text()
    header = re.match(r"\A---\n(.*?)\n---(?=\n)", original, re.S)
    text = original
    if header:
        repaired = re.sub(r"(?<!\\)\\(?=[{}])", lambda _: "\\\\", header[1])
        text = original[:header.start(1)] + repaired + original[header.end(1):]
    text = text.replace("\x0barepsilon", r"\varepsilon").replace("\x08ot", r"\bot")
    if text != original:
        page.write_text(text)
