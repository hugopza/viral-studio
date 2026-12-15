"""Encode captioned frames and the matching narration in Blender's sequencer."""
import argparse
import sys
import time
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "output/blender"
VOICE = ROOT / "output/voice/pulpo-coco/narration.wav"
FPS = 30
FRAMES = 110


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", default="captioned")
    parser.add_argument("--name", default="hook3d")
    parser.add_argument("--frames", type=int, default=FRAMES)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])

    bpy.ops.wm.read_factory_settings(use_empty=True)
    start = time.perf_counter()
    scene = bpy.context.scene
    sequence = scene.sequence_editor_create()
    folder = OUTPUT / args.source
    frames = [folder / f"{index:04}.png" for index in range(args.frames)]
    for file in frames:
        if not file.is_file():
            raise FileNotFoundError(file)
    pictures = sequence.strips.new_image("Captioned Blender frames", str(frames[0]), 1, 1)
    for file in frames[1:]:
        pictures.elements.append(file.name)
    pictures.frame_final_duration = args.frames
    sound = sequence.strips.new_sound("Original Spanish narration", str(VOICE), 2, 1)
    sound.frame_final_end = 1 + args.frames

    scene.frame_start = 1
    scene.frame_end = args.frames
    scene.render.fps = FPS
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.use_sequencer = True
    scene.render.use_file_extension = True
    scene.view_settings.view_transform = "Standard"
    scene.render.image_settings.media_type = "VIDEO"
    scene.render.image_settings.file_format = "FFMPEG"
    settings = scene.render.ffmpeg
    settings.format = "MPEG4"
    settings.codec = "H264"
    settings.constant_rate_factor = "HIGH"
    settings.ffmpeg_preset = "GOOD"
    settings.audio_codec = "AAC"
    settings.audio_bitrate = 192
    settings.audio_mixrate = 48000
    settings.use_autosplit = False
    scene.render.filepath = str(OUTPUT / f"{args.name}.mp4")
    bpy.ops.render.render(animation=True)
    print(f"ENCODE {time.perf_counter() - start:.3f}s", flush=True)


if __name__ == "__main__":
    main()
