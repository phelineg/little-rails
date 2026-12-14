"""Build the standalone game and add Safari metadata to the hosted copy."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent
subprocess.run([sys.executable, str(root / "work/pack.py")], check=True)
html = (root / "outputs/Little Rails.html").read_text(encoding="utf-8")
notice = (root / "world-atlas-LICENSE.txt").read_text(encoding="utf-8")
metadata = f"""
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Little Rails">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#173756">
<link rel="apple-touch-icon" sizes="152x152" href="icon-152.png">
<link rel="apple-touch-icon" sizes="167x167" href="icon-167.png">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="icon-32.png">
<link rel="manifest" href="manifest.webmanifest">
<!-- world-atlas
{notice.rstrip()}
-->
"""
if "</title>" not in html:
    raise ValueError("Missing HTML title")
page = html.replace("</title>", "</title>" + metadata, 1)
(root / "docs/index.html").write_bytes(page.encode("utf-8"))
