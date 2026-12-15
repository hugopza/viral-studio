"""Match the reference's captions and prepare full-size frames for Blender VSE."""
import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "output/blender"
VOICE = ROOT / "output/voice/pulpo-coco"
FONT = ROOT / "assets/fonts/LilitaOne-Regular.ttf"
RESOLUTION = (1080, 1920)
FPS = 30


def caption(frame, time, cues):
    cue = next((cue for cue in cues if cue["start"] <= time < cue["end"]), None)
    if cue is None:
        return

    words = cue["words"]
    for size in range(88, 24, -1):
        font = ImageFont.truetype(str(FONT), size=size)
        gap = font.getlength(" ") * 2.1
        widths = [font.getlength(word["w"]) for word in words]
        full = sum(widths) + gap * (len(words) - 1)
        if full <= 850:
            break

    u = min(1, (time - cue["start"]) / .13) - 1
    pop = .86 + .14 * (1 + 2.70158 * u**3 + 1.70158 * u**2)
    x = 500 - pop * full / 2
    draw = ImageDraw.Draw(frame)
    for index, (word, width) in enumerate(zip(words, widths)):
        end = words[index + 1]["start"] if index + 1 < len(words) else cue["end"]
        active = word["start"] - .03 <= time < end - .03
        face = ImageFont.truetype(str(FONT), size=round(size * pop * (1.06 if active else 1)))
        bounds = face.getbbox(word["w"], anchor="ms")
        center = 1400 - 5 * active
        baseline = center - (bounds[1] + bounds[3]) / 2
        draw.text((x + pop * width / 2, baseline), word["w"], font=face, anchor="ms",
                  fill="#ffd84a" if active else "#ffffff", stroke_fill="#34122f",
                  stroke_width=round(.12 * size * pop))
        x += pop * (width + gap)


def make_frames(source, target, indices):
    cues = json.loads((VOICE / "timing.json").read_text(encoding="utf-8"))["captions"]
    target.mkdir(parents=True, exist_ok=True)
    for index in indices:
        name = f"{index:04}.png"
        with Image.open(source / name) as original:
            frame = original.convert("RGB")
            if frame.size != RESOLUTION:
                frame = frame.resize(RESOLUTION, Image.Resampling.LANCZOS)
            caption(frame, index / FPS, cues)
            frame.save(target / name, compress_level=1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", default="frames")
    parser.add_argument("--target", default="captioned")
    parser.add_argument("--frames", type=int, nargs="+", default=range(110))
    args = parser.parse_args()
    make_frames(OUTPUT / args.source, OUTPUT / args.target, args.frames)
