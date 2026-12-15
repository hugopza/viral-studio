"""Deterministic renderer: headless Chromium draws frame n at t=n/fps, FFmpeg encodes. The page gets no network."""
import base64
import io
import mimetypes
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
mimetypes.add_type("text/javascript", ".js")
ORIGIN = "http://stage.local/"
ALLOWED = ("src/stage", "videos", "assets", "output/voice")


@contextmanager
def stage(video: str):
    errors = []

    def serve(route):
        url = route.request.url.split("?")[0]
        f = (ROOT / url.removeprefix(ORIGIN)).resolve()
        if url.startswith(ORIGIN) and f.is_file() and any(f.is_relative_to(ROOT / a) for a in ALLOWED):
            route.fulfill(body=f.read_bytes(), content_type=mimetypes.guess_type(f.name)[0] or "application/octet-stream")
        else:
            route.abort()
            if not url.endswith("favicon.ico"):
                errors.append(f"blocked request: {url}")

    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page(viewport={"width": 540, "height": 960})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.route("**/*", serve)
        page.goto(f"{ORIGIN}src/stage/index.html?video={video}")
        try:
            page.wait_for_function("window.ready", timeout=20000)
        except Exception as e:
            raise RuntimeError(f"stage failed to load: {errors or e}") from None
        yield page, errors
        b.close()


def grab(page, t, q=0.95) -> bytes:
    return base64.b64decode(page.evaluate("([t,q]) => film.jpeg(t,q)", [t, q]))


def info(page) -> dict:
    return page.evaluate("({duration: film.duration, cues: film.cues, music: film.music, shots: film.shots})")


def chunk(video, n0, n1, fps, out):
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(fps), "-i", "-",
         "-vf", "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p",
         "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-threads", "3",
         "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", str(out)], stdin=subprocess.PIPE)
    with stage(video) as (page, errors):
        for n in range(n0, n1):
            ff.stdin.write(grab(page, n / fps))
        if errors:
            raise RuntimeError(errors)
    ff.stdin.close()
    if ff.wait():
        raise RuntimeError("ffmpeg failed")


def render(video, out: Path, fps=30, workers=3) -> dict:
    t0 = time.time()
    with stage(video) as (page, errors):
        meta = info(page)
        if errors:
            raise RuntimeError(errors)
    total = round(meta["duration"] * fps)
    out.parent.mkdir(parents=True, exist_ok=True)
    cuts = [total * i // workers for i in range(workers + 1)]
    parts = [out.with_name(f"part{i}.mp4") for i in range(workers)]
    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(lambda i: chunk(video, cuts[i], cuts[i + 1], fps, parts[i]), range(workers)))
    lst = out.with_name("parts.txt")
    lst.write_text("".join(f"file '{p.name}'\n" for p in parts), "utf8")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-i", str(lst), "-c", "copy", str(out)], check=True)
    for p in (*parts, lst):
        p.unlink()
    return {**meta, "frames": total, "render_s": round(time.time() - t0, 1)}


def invariants(video):
    """Cheap guard before a long render: a frame depends only on t, and planted feet do not slide."""
    with stage(video) as (page, errors):
        d = info(page)["duration"]
        ts = [d * k / 7 for k in range(7)]
        first = [grab(page, t) for t in ts]
        if first[::-1] != [grab(page, t) for t in reversed(ts)]:
            raise RuntimeError("a frame depends on drawing order, not only on t")
        slip = page.evaluate("""async () => { const { foot } = await import('/src/stage/engine.js'); let worst = 0;
            for (let i = 0; i < 8; i++) for (let X = 0; X < 900; X += 3) { const a = foot(i, X), b = foot(i, X + 3); if (!a.lift && !b.lift) worst = Math.max(worst, Math.abs(a.x - b.x)); } return worst; }""")
        if slip > 1e-6 or errors:
            raise RuntimeError(f"feet slide by {slip}px while planted; {errors}")


def sheet(video, times, out: Path, cols=5, scale=0.3):
    """Contact sheet for review."""
    from PIL import Image, ImageDraw
    size = (int(1080 * scale), int(1920 * scale))
    with stage(video) as (page, errors):
        ims = [Image.open(io.BytesIO(grab(page, t))).resize(size) for t in times]
        if errors:
            raise RuntimeError(errors)
    S = Image.new("RGB", (size[0] * cols, size[1] * -(-len(ims) // cols)))
    for i, (im, t) in enumerate(zip(ims, times)):
        ImageDraw.Draw(im).text((6, 4), f"{t:.2f}", fill="white")
        S.paste(im, (i % cols * size[0], i // cols * size[1]))
    out.parent.mkdir(parents=True, exist_ok=True)
    S.save(out, quality=90)



def cover(video, t, lines, out: Path):
    """Thumbnail: the frame at t without captions, with 1-3 big lines of text over the lower third."""
    from PIL import Image, ImageDraw, ImageFont
    with stage(video) as (page, errors):
        page.evaluate("globalThis.NO_CAPTIONS = true")
        im = Image.open(io.BytesIO(grab(page, t))).convert("RGB").resize((1080, 1920))
        if errors:
            raise RuntimeError(errors)
    d, font_path = ImageDraw.Draw(im), str(ROOT / "assets/fonts/LilitaOne-Regular.ttf")
    y = 1270
    for i, s in enumerate(lines):
        size = 150
        while (f := ImageFont.truetype(font_path, size)).getlength(s) > 960:
            size -= 4
        d.text((540, y), s, font=f, anchor="mm", fill="#ffcb68" if i == len(lines) - 1 else "#fff3d4",
               stroke_width=max(8, size // 9), stroke_fill="#2b1b2e")
        y += int(size * 1.05)
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, quality=92)
    return out


if __name__ == "__main__":
    import sys
    vid, name, *ts = sys.argv[1:]
    sheet(vid, [float(x) for x in ts], ROOT / f"output/review/{name}.jpg", cols=min(5, len(ts)), scale=0.36 if len(ts) <= 10 else 0.26)
