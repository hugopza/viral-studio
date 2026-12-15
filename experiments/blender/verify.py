"""Verify the MP4 container and compare decoded AAC against the original WAV."""
from pathlib import Path
import struct
import sys

import aud
import numpy as np

ROOT = Path(__file__).resolve().parents[2]


def boxes(data, kind):
    cursor = 0
    while cursor + 8 <= len(data):
        length, name = struct.unpack_from(">I4s", data, cursor)
        header = 8
        if length == 1:
            length = struct.unpack_from(">Q", data, cursor + 8)[0]
            header = 16
        length = length or len(data) - cursor
        if length < header or cursor + length > len(data):
            raise ValueError(f"Invalid MP4 box {name!r} at byte {cursor}")
        if name == kind:
            yield data[cursor + header:cursor + length]
        cursor += length


def box(data, kind):
    return next(boxes(data, kind))


def media_clock(data):
    clock = box(data, b"mdhd")
    return struct.unpack_from(">IQ" if clock[0] else ">II", clock, 20 if clock[0] else 12)


def check_movie(file, expected_frames):
    container = box(memoryview(file.read_bytes()), b"moov")
    tracks = {}
    for track in boxes(container, b"trak"):
        media = box(track, b"mdia")
        handler = bytes(box(media, b"hdlr")[8:12])
        table = box(box(media, b"minf"), b"stbl")
        description = box(table, b"stsd")
        tracks[handler] = (media, table, description)

    video, video_table, video_desc = tracks[b"vide"]
    audio, _, audio_desc = tracks[b"soun"]
    assert video_desc[12:16] == b"avc1"
    assert audio_desc[12:16] == b"mp4a"
    width, height = struct.unpack_from(">HH", video_desc, 40)
    assert (width, height) == (1080, 1920)
    frame_count = struct.unpack_from(">I", box(video_table, b"stsz"), 8)[0]
    assert frame_count == expected_frames
    clock, duration = media_clock(video)
    assert clock * expected_frames == duration * 30
    print(f"H.264 {width}x{height}, {frame_count} frames at 30 fps, {duration / clock:.6f}s")
    audio_rate, audio_duration = media_clock(audio)
    assert audio_rate == 48000
    assert abs(audio_duration / audio_rate - expected_frames / 30) < .05
    print(f"AAC {audio_rate} Hz, media duration {audio_duration / audio_rate:.6f}s")


def check_narration(file, expected_frames):
    original = ROOT / "output/voice/pulpo-coco/narration.wav"
    samples = round(48000 * expected_frames / 30)
    ref = aud.Sound.file(str(original)).resample(48000).data()[:samples].mean(axis=1)
    actual = aud.Sound.file(str(file)).data().mean(axis=1)
    # Allow for AAC priming and test the audible signal outside both stream edges.
    ref = ref[2048:-2048].astype("float64")
    actual = actual.astype("float64")
    block = 1 << (len(actual) + len(ref) - 2).bit_length()
    corr = np.fft.irfft(np.fft.rfft(actual, block) * np.fft.rfft(ref[::-1], block), block)
    offsets = np.arange(0, min(len(actual) - len(ref), 4096) + 1)
    best = int(offsets[np.argmax(corr[offsets + len(ref) - 1])])
    score = np.corrcoef(ref, actual[best:best + len(ref)])[0, 1]
    lag = (best - 2048) / 48000
    print(f"Decoded narration correlation {score:.5f}; lag {lag * 1000:+.2f} ms")
    assert score > .98 and abs(lag) < .025


if __name__ == "__main__":
    arguments = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    output = Path(arguments[0]) if arguments else ROOT / "output/blender/hook3d.mp4"
    frames = int(arguments[1]) if len(arguments) > 1 else 110
    check_movie(output, frames)
    check_narration(output, frames)
