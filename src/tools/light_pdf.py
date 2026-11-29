"""Light phone copies of large PDFs without PyMuPDF.

The cited pages are drawn by PDF.js (the same vendored copy the phones use, src/assets/vendor/pdfjs) inside headless
Microsoft Edge, sent back as JPEG pictures, and put into a new PDF with Pillow and pypdf. The copy keeps the same
number of pages and the same page sizes, so every "#page=N" link still opens the right page; the pages that are not
cited stay blank with a short note. The output is deterministic: the same input always gives the same bytes.

Used by build.py when PyMuPDF cannot be loaded (for example when a Windows Application Control policy blocks it).
Needs: Microsoft Edge (or Chrome), pypdf, Pillow.
"""
import functools
import hashlib
import http.server
import io
import json
import os
import shutil
import subprocess
import tempfile
import threading
from pathlib import Path

from PIL import Image
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import FreeText
from pypdf.generic import ArrayObject, ByteStringObject

PDFJS = Path(__file__).resolve().parents[1] / "assets" / "vendor" / "pdfjs"
BROWSERS = (r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
            r"C:\Program Files\Google\Chrome\Application\chrome.exe", "/usr/bin/microsoft-edge", "/usr/bin/google-chrome", "/usr/bin/chromium")
NOTE = ("Page {n}: not in the phone copy of this document. Open the full document on a computer.\n"
        "Page {n} : absente de la copie pour telephone. Ouvrez le document complet sur un ordinateur.")

PAGE = """<!doctype html><meta charset="utf-8"><script type="module">
import * as pdfjs from '/pdfjs/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';
const KEEP = %s, SCALE = %f, Q = %f;
try {
  const doc = await pdfjs.getDocument({ url: '/doc.pdf', cMapUrl: '/pdfjs/cmaps/', cMapPacked: true, standardFontDataUrl: '/pdfjs/standard_fonts/' }).promise;
  for (const n of KEEP) {
    const page = await doc.getPage(n), vp = page.getViewport({ scale: SCALE });
    const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', Q));
    await fetch('/page/' + n, { method: 'POST', body: blob });
    page.cleanup();
  }
  await fetch('/done', { method: 'POST' });
} catch (e) { await fetch('/error', { method: 'POST', body: String(e && e.stack || e) }); }
</script>"""


def browser():
    exe = os.environ.get("ESP32TOUR_BROWSER") or next((p for p in BROWSERS if os.path.exists(p)), None)
    if not exe:
        raise RuntimeError("no Edge or Chrome found for the light PDF copies (set ESP32TOUR_BROWSER)")
    return exe


def render_pages(src, pages, dpi, quality, timeout=300):
    """{page number: JPEG bytes} for the given pages of src, drawn by PDF.js in headless Edge."""
    got, state, done = {}, {}, threading.Event()
    html = (PAGE % (json.dumps(sorted(pages)), dpi / 72.0, quality / 100.0)).encode()

    class H(http.server.BaseHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def _send(self, body, ctype):
            self.send_response(200); self.send_header("Content-Type", ctype); self.send_header("Content-Length", str(len(body)))
            self.end_headers(); self.wfile.write(body)

        def do_GET(self):
            path = self.path.split("?")[0]
            if path == "/":
                return self._send(html, "text/html")
            if path == "/doc.pdf":
                return self._send(Path(src).read_bytes(), "application/pdf")
            if path.startswith("/pdfjs/"):
                f = (PDFJS / path[len("/pdfjs/"):]).resolve()
                if PDFJS.resolve() in f.parents and f.is_file():
                    return self._send(f.read_bytes(), "text/javascript" if f.suffix == ".mjs" else "application/octet-stream")
            self.send_error(404)

        def do_POST(self):
            body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
            if self.path.startswith("/page/"):
                got[int(self.path[len("/page/"):])] = body
            elif self.path == "/error":
                state["error"] = body.decode("utf-8", "replace"); done.set()
            elif self.path == "/done":
                done.set()
            self._send(b"ok", "text/plain")

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    profile = tempfile.mkdtemp(prefix="esp32tour-render-")
    proc = subprocess.Popen([browser(), "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
                             f"--user-data-dir={profile}", f"http://127.0.0.1:{srv.server_address[1]}/"],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        if not done.wait(timeout):
            raise RuntimeError(f"PDF.js rendering timed out for {src}")
    finally:
        if os.name == "nt":
            subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], capture_output=True)
        else:
            proc.kill()
        proc.wait(timeout=30)
        srv.shutdown(); srv.server_close()
        shutil.rmtree(profile, ignore_errors=True)
    if "error" in state:
        raise RuntimeError(f"PDF.js could not draw {src}: {state['error'][:300]}")
    missing = set(pages) - set(got)
    if missing:
        raise RuntimeError(f"pages not drawn for {src}: {sorted(missing)[:10]}")
    return got


def light_copy(src, keep, out, dpi=110, quality=62):
    """Write the light copy of src to out: the pages in keep as JPEG pictures, the others blank with a note."""
    reader = PdfReader(str(src))
    n = len(reader.pages)
    keep = sorted(p for p in keep if 1 <= p <= n)
    jpgs = {}
    if keep:
        try:
            jpgs = render_pages(src, keep, dpi, quality)
        except RuntimeError:                         # a stuck browser start: try once more before failing the build
            jpgs = render_pages(src, keep, dpi, quality)
    w = PdfWriter()
    for i in range(n):
        box = reader.pages[i].mediabox
        pw, ph = float(box.width), float(box.height)
        if (reader.pages[i].get("/Rotate") or 0) % 180:
            pw, ph = ph, pw
        if i + 1 in jpgs:
            im = Image.open(io.BytesIO(jpgs[i + 1])).convert("RGB")
            buf = io.BytesIO()
            im.save(buf, "PDF", resolution=im.width / (pw / 72.0), quality=quality)    # page size = original size in points
            w.add_page(PdfReader(buf).pages[0])
        else:
            w.add_blank_page(width=pw, height=ph)
            w.add_annotation(page_number=i, annotation=FreeText(text=NOTE.format(n=i + 1), rect=(50, ph - 140, pw - 50, ph - 60),
                                                                font="Helvetica", font_size="11pt", border_color=None, background_color=None))
    w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    digest = hashlib.sha256(Path(src).read_bytes() + json.dumps([keep, dpi, quality]).encode()).digest()[:16]
    w._ID = ArrayObject([ByteStringObject(digest), ByteStringObject(digest)])    # fixed file ID: same input, same bytes
    w.metadata = None
    with open(out, "wb") as f:
        w.write(f)
    return out
