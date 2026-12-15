"""Original procedural score, effects and narration mix for Viral Studio."""

import io
import json
import math
import os
import re
import shutil
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import ndimage, signal

SR = 48_000
TAIL = 0.6
SFX_LENGTH = {
    "clonk": .30, "tap": .13, "bubble": .22, "bubbles": .75, "jet": .62,
    "whoosh": .43, "pop": .14, "sting": .48, "snap": .31, "slide_up": .44,
    "boing": .56, "thud": .32, "laugh_bubbles": .90, "shimmer": .70,
}
# Dm9, Gm7, C7, Fmaj7, Bbmaj7, Em7b5, A7b9, Dm6. Notes are MIDI pitches.
CHORDS = (
    (38, (53, 60, 64, 69)), (43, (53, 58, 62, 67)),
    (36, (52, 58, 62, 67)), (41, (52, 57, 60, 65)),
    (34, (53, 57, 62, 65)), (40, (55, 58, 62, 67)),
    (33, (55, 58, 61, 64)), (38, (53, 57, 59, 65)),
)
MELODY = (
    ((.5, 69), (1.5, 72), (2, 74), (3.5, 76)),
    ((0, 77), (1.5, 74), (2.5, 70)),
    ((.5, 67), (1, 70), (2.5, 72), (3.5, 76)),
    ((0, 77), (1.5, 76), (2, 72)),
    ((.5, 74), (1, 77), (2.5, 81), (3.5, 77)),
    ((0, 79), (1.5, 74), (2.5, 70)),
    ((.5, 73), (1.5, 76), (2.5, 70), (3.5, 73)),
    ((0, 74), (1.5, 69), (2.5, 65)),
)
MOODS = {"none", "sneaky", "walk", "danger", "warm"}


def _time(length):
    return np.arange(length) / SR


def _ramp(length):
    return np.sin(np.linspace(0, np.pi / 2, length)) ** 2 if length > 1 else np.zeros(length)


def _edges(audio, attack=.004, release=.025):
    first = min(len(audio), max(1, round(attack * SR)))
    last = min(len(audio), max(1, round(release * SR)))
    shape = (-1,) + (1,) * (audio.ndim - 1)
    audio[:first] *= _ramp(first).reshape(shape)
    audio[-last:] *= _ramp(last)[::-1].reshape(shape)
    return audio


def _filter(audio, kind, cutoff, order=2):
    sos = signal.butter(order, cutoff, btype=kind, fs=SR, output="sos")
    return signal.sosfilt(sos, audio, axis=0)


def _noise(t, rng, low, high):
    return _filter(rng.standard_normal(len(t)), "bandpass", (low, high))


def _modes(t, base, modes):
    return sum(
        weight * np.sin(2 * np.pi * min(base * ratio, .45 * SR) * t) * np.exp(-t / decay)
        for ratio, weight, decay in modes
    )


def _sweep(frequency):
    return np.sin(np.cumsum(np.minimum(frequency, .45 * SR)) * (2 * np.pi / SR))


def _bubble(t, pitch):
    rise = 1 - np.exp(-t / .029)
    return (_sweep(pitch * (370 + 580 * rise)) + .16 * _sweep(pitch * (735 + 900 * rise))) * np.exp(-t / .056)


def _sfx(name, length, pitch, rng):
    """Render one effect at 48 kHz with the caller's seeded random generator."""
    t = _time(length)
    if name == "clonk":
        audio = _modes(t, 235 * pitch, ((1, 1, .090), (1.62, .68, .067), (2.71, .35, .027), (4.14, .21, .012)))
    elif name == "tap":
        audio = .50 * _noise(t, rng, 420, 2300) * np.exp(-t / .022)
        audio += _modes(t, 190 * pitch, ((1, .55, .023), (1.49, .19, .013)))
    elif name == "bubble":
        audio = _bubble(t, pitch)
    elif name in {"bubbles", "laugh_bubbles"}:
        audio = np.zeros(length)
        if name == "bubbles":
            offsets = sorted(rng.uniform(.035, .79, max(2, round(length / SR * 13))))
            bursts = [(0, 1.0)] + [(offset, rng.uniform(.72, 1.58)) for offset in offsets]
        else:
            bursts = [(0, 1.12), (.10, 1.41), (.32, 1.05), (.41, 1.30), (.63, .86), (.72, 1.11)]
        for index, (offset, register) in enumerate(bursts):
            start = int(offset * length)
            segment = t[:min(length - start, round(.18 * SR))]
            pulse = _edges(_bubble(segment, pitch * register))
            audio[start:start + len(pulse)] += pulse * (.72 if index % 2 else 1)
    elif name in {"jet", "whoosh"}:
        phase = np.arange(length) / max(1, length - 1)
        contour = np.sin(np.pi * phase) ** (.65 if name == "jet" else 1.65)
        if name == "jet":
            turbulence = .68 + .22 * np.sin(2 * np.pi * 29 * t) + .10 * np.sin(2 * np.pi * 47 * t)
            audio = (_noise(t, rng, 330, 3000) * turbulence + .16 * _sweep(pitch * (780 - 470 * phase))) * contour
        else:
            audio = (_noise(t, rng, 720, 4400) * (1 - .58 * phase)
                     + _noise(t, rng, 120, 840) * phase) * contour
    elif name == "pop":
        audio = _sweep(pitch * (175 + 520 * np.exp(-t / .012))) * np.exp(-t / .021)
        audio += .35 * _noise(t, rng, 1000, 6100) * np.exp(-t / .007)
    elif name == "sting":
        audio = sum(_modes(t, fundamental * pitch, ((1, 1, .12), (2.01, .4, .037)))
                    for fundamental in (116.54, 164.81, 233.08))
    elif name == "snap":
        modes = ((1, 1, .077), (1.53, .64, .051), (2.77, .35, .021))
        audio = .46 * _modes(t, 230 * pitch, modes)
        offset = min(round(.027 * SR), length // 3)
        audio[offset:] += _modes(t[:length - offset], 152 * pitch, modes)
        audio += .44 * _noise(t, rng, 550, 2650) * np.exp(-t / .013)
    elif name == "slide_up":
        phase = np.arange(length) / max(1, length - 1)
        frequency = pitch * (220 + 880 * phase ** 1.7)
        audio = (_sweep(frequency) + .22 * _sweep(1.995 * frequency)) * np.sin(np.pi * phase) ** .8
    elif name == "boing":
        frequency = pitch * (160 + 215 * np.exp(-t / .18) * (1 + .68 * np.cos(2 * np.pi * 13 * t)))
        audio = (_sweep(frequency) + .29 * _sweep(frequency * 2.07)) * np.exp(-t / .19)
    elif name == "thud":
        audio = _sweep(pitch * (57 + 72 * np.exp(-t / .027))) * np.exp(-t / .060)
        audio += .43 * _noise(t, rng, 95, 690) * np.exp(-t / .035)
    elif name == "shimmer":
        audio = np.zeros(length)
        for index, frequency in enumerate((660, 880, 990, 1173, 1320, 1760)):
            offset = round(index * .078 * length)
            ring = _modes(t[:length - offset], frequency * pitch, ((1, 1, .22), (2.76, .13, .075)))
            audio[offset:] += _edges(ring, .013) / (1 + .16 * index)
    else:
        raise ValueError(f"Unknown SFX: {name!r}")

    _edges(audio, .003, .031)
    audio /= max(1e-12, np.max(np.abs(audio)))
    return audio


def _place(track, mono, offset, gain, pan):
    left = max(0, offset)
    right = min(len(track), offset + len(mono))
    if right > left:
        angle = (pan + 1) * np.pi / 4
        track[left:right] += mono[left - offset:right - offset, None] * (
            gain * np.array([np.cos(angle), np.sin(angle)])
        )


def _note(pitch, kind, length, tone):
    t = _time(length)
    frequency = 440 * 2 ** ((pitch - 69) / 12)
    if kind == "bass":
        modes = ((1, 1, .22), (2, .34, .095), (3, .15, .065), (4, .07, .045))
        attack = .012
    elif kind == "pizz":
        modes = ((1, 1, .15), (2, .47, .086), (3.01, .25, .048), (4.02, .10, .032))
        attack = .008
    else:
        modes = ((1, 1, .19), (3.99, .32, .048), (9.13, .12, .016), (14.2, .045, .010))
        attack = .004
    voiced = [(partial, gain * tone ** index, decay) for index, (partial, gain, decay) in enumerate(modes)]
    return _edges(_modes(t, frequency, voiced), attack, .042)


def _section_score(destination, offset, start, end, beat, mood):
    tone = {"sneaky": .69, "walk": .90, "danger": .82, "warm": .54}[mood]
    bass_beats = {
        "sneaky": (0, 2.5), "walk": (0, 1.5, 2.5, 3.5),
        "danger": (0, 1, 2.5, 3.5), "warm": (0, 2),
    }[mood]
    chord_beats = {"sneaky": (1.5, 3.5), "walk": (.5, 2.5), "danger": (1.5, 2.5, 3.5), "warm": (0, 2.5)}[mood]

    def play(bar, position, midi, kind, duration, level, pan):
        swing = .10 if position % 1 else 0
        onset = (4 * bar + position + swing) * beat
        if onset >= end or onset + duration <= start:
            return
        _place(destination, _note(midi, kind, round(duration * SR), tone),
               round(onset * SR) - offset, level, pan)

    first_bar = max(0, math.floor(start / (4 * beat)) - 1)
    for bar in range(first_bar, math.ceil(end / (4 * beat))):
        index = bar % len(CHORDS)
        root, voicing = CHORDS[index]
        next_root = CHORDS[(index + 1) % len(CHORDS)][0]
        for hit, position in enumerate(bass_beats):
            pitch = root if hit % 2 == 0 else root + 7
            if position == 3.5 and mood in {"walk", "danger"}:
                pitch = next_root + (1 if next_root < root else -1)
            play(bar, position, pitch, "bass", min(.48, .82 * beat), .54 if hit == 0 else .34, -.08)
        for hit, position in enumerate(chord_beats):
            pitches = voicing[:3] if mood == "warm" else voicing[(hit % 2):(hit % 2) + 2]
            for voice, pitch in enumerate(pitches):
                play(bar, position + .014 * voice, pitch, "pizz",
                     min(.38, .68 * beat), .17, (-.44, .36, .12)[voice])
        for hit, (position, pitch) in enumerate(MELODY[index]):
            if mood == "warm" and hit == 1 and len(MELODY[index]) > 3:
                continue
            if mood == "danger":
                pitch -= 12
            if bar // len(CHORDS) % 2 and hit == len(MELODY[index]) - 1 and index != 7:
                pitch = voicing[-1] + (0 if mood == "danger" else 12)
            play(bar, position, pitch, "pizz" if mood == "danger" else "marimba",
                 min(.45 if mood == "warm" else .32, .80 * beat), .31 if hit == 0 else .23, .29)


def _score(length, narration_end, sections, beat):
    score = np.zeros((length, 2))
    cuts = [round(start * SR) for start, _ in sections] + [narration_end]
    # Both arrangements use the same beat grid. Crossfades preserve sustained notes.
    overlap = [0] + [min(round(.18 * SR), (cuts[i + 1] - cuts[i]) // 2)
                     for i in range(1, len(cuts) - 1)] + [0]
    ending_mood = "none"
    for i, (_, mood) in enumerate(sections):
        start, stop = cuts[i], cuts[i + 1]
        if stop <= start:
            continue
        ending_mood = mood
        if mood == "none":
            continue
        extended_stop = stop + overlap[i + 1]
        part = np.zeros((extended_stop - start, 2))
        _section_score(part, start, start / SR, extended_stop / SR, beat, mood)
        fade_in = overlap[i] or min(round(.012 * SR), len(part))
        part[:fade_in] *= _ramp(fade_in)[:, None]
        fade_out = overlap[i + 1] or min(round(.22 * SR), len(part))
        part[-fade_out:] *= (1 - _ramp(fade_out))[:, None]
        score[start:extended_stop] += part
    if ending_mood != "none":
        # A rolled D minor-sixth button resolves the last bar at the voice endpoint.
        _place(score, _note(38, "bass", round(.47 * SR), .62), narration_end, .44, -.09)
        for i, pitch in enumerate((57, 65, 69, 74)):
            _place(score, _note(pitch, "marimba", round(.45 * SR), .64),
                   narration_end + round(i * .021 * SR), .20, (-.34, .28, -.16, .22)[i])
    return score


def _reverb(audio):
    wet = _filter(audio, "lowpass", 3300)
    result = audio.copy()
    for index, delay in enumerate((.023, .034, .047, .063, .082, .109, .141, .179)):
        offset = round(delay * SR)
        reflection = wet[:-offset] if index % 2 else wet[:-offset, ::-1]
        result[offset:] += reflection * (.10 * np.exp(-delay / .10))
    return result


def _number(value, label, *, minimum=0, strict=False):
    try:
        number = float(value)
    except (TypeError, ValueError, OverflowError) as error:
        raise ValueError(f"Invalid {label}: {value!r}") from error
    if not math.isfinite(number) or number < minimum or (strict and number == minimum):
        raise ValueError(f"Invalid {label}: {value!r}")
    return number


def _sections(music, voice_seconds):
    entries = music.get("sections", [{"t": 0, "mood": "sneaky"}])
    sections = []
    for entry in entries:
        start = _number(entry["t"], "section time")
        mood = entry["mood"]
        if mood not in MOODS:
            raise ValueError(f"Unknown music mood: {mood!r}")
        if start > voice_seconds:
            raise ValueError(f"Music section outside narration: {start:g}s")
        sections.append((start, mood))
    sections.sort()
    if any(a[0] == b[0] for a, b in zip(sections, sections[1:])):
        raise ValueError("Music sections must have distinct start times")
    return sections


def _effects(cues, length, rng):
    track = np.zeros((length, 2))
    for cue in cues:
        name = cue.get("sfx")
        if name not in SFX_LENGTH:
            raise ValueError(f"Unknown SFX: {name!r}")
        start = _number(cue.get("t"), "cue time")
        if start >= length / SR:
            raise ValueError(f"Cue outside mix duration: {start:g}s")
        gain = _number(cue.get("gain", 1), "cue gain")
        duration = _number(cue.get("dur", SFX_LENGTH[name]), "cue duration", strict=True)
        pitch = _number(cue.get("pitch", 1), "cue pitch", strict=True)
        offset = min(round(start * SR), length - 1)
        # Preserve the onset and fade any truncated effect before the end of the WAV.
        count = max(1, round(min(duration, length / SR) * SR))
        part = _sfx(name, count, pitch, rng)[:length - offset]
        _edges(part, .002, .018)
        _place(track, part, offset, gain, rng.uniform(-.42, .42))
    return track


def _frames(audio, hop):
    padded = np.pad(audio, (0, -len(audio) % hop))
    return np.sqrt(np.mean(padded.reshape(-1, hop) ** 2, axis=1))


def _follow(values, hop, attack, release):
    rise, fall = np.exp(-hop / (SR * np.array([attack, release])))
    envelope = np.empty_like(values)
    level = 0.
    for index, target in enumerate(values):
        coefficient = rise if target > level else fall
        level = target + coefficient * (level - target)
        envelope[index] = level
    return envelope


def _expand(values, hop, length, shift=0.):
    centers = (np.arange(len(values)) + .5) * hop - shift * SR
    return np.interp(np.arange(length), centers, values)


def _narration(path):
    audio, rate = sf.read(path, always_2d=True)
    if not len(audio) or not np.isfinite(audio).all():
        raise ValueError("Narration must contain finite audio samples")
    voice = audio.mean(axis=1)
    if rate != SR:
        divisor = math.gcd(rate, SR)
        voice = signal.resample_poly(voice, SR // divisor, rate // divisor)
    voice = _filter(voice, "highpass", 78)
    voice = .86 * voice + .14 * _filter(voice, "lowpass", 4700)
    hop = SR // 200
    levels = _frames(voice, hop)
    active = levels >= max(1e-8, levels.max() * 10 ** (-27 / 20))
    if active.any():
        threshold = .70 * np.percentile(levels[active], 75)
        envelope = _follow(levels, hop, .009, .085)
        gain = np.maximum(.5, np.maximum(1, envelope / threshold) ** (1 / 2.3 - 1))
        voice *= _expand(gain, hop, len(voice))
    speech = np.repeat(active, hop)[:len(voice)]
    _edges(voice, .006, .018)
    reference = np.sqrt(np.mean(voice[speech] ** 2)) if speech.any() else .10
    activity = _frames(np.pad(voice, (0, round(TAIL * SR))), hop)
    activation = np.clip((activity / max(reference, 1e-8) - .07) / .48, 0, 1)
    duck = _expand(_follow(activation, hop, .012, .29), hop,
                   len(voice) + round(TAIL * SR), shift=.018)
    return voice, speech, reference, 10 ** (-8 * duck / 20)


def _rms(audio):
    return np.sqrt(np.mean(audio ** 2))


def _ffmpeg():
    executable = os.environ.get("FFMPEG") or shutil.which("ffmpeg")
    if executable:
        return executable
    if os.name == "nt" and os.environ.get("LOCALAPPDATA"):
        packages = Path(os.environ["LOCALAPPDATA"]) / "Microsoft/WinGet/Packages"
        candidates = sorted(packages.glob("Gyan.FFmpeg*/ffmpeg-*/bin/ffmpeg.exe"))
        if candidates:
            return str(candidates[-1])
    raise RuntimeError("Set FFMPEG or add FFmpeg to PATH for ebur128 measurement")


def _meter(wav, executable, audio_filter):
    result = subprocess.run(
        [executable, "-hide_banner", "-nostats", "-loglevel", "info", "-i", "pipe:0",
         "-af", audio_filter, "-f", "null", "-"],
        input=wav, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
    )
    return result.returncode, result.stderr.decode(errors="replace")


def _measure(wav, executable):
    code, log = _meter(wav, executable, "ebur128=peak=true")
    if code and ("No such filter" in log or "Filter not found" in log):
        # Minimal FFmpeg builds may expose the EBU meter only through loudnorm.
        code, log = _meter(wav, executable, "loudnorm=I=-14:TP=-1:print_format=json")
        if not code and "{" in log and "}" in log:
            stats = json.loads(log[log.rfind("{"):log.rfind("}") + 1])
            return float(stats["input_i"]), float(stats["input_tp"])
    if code:
        raise RuntimeError(f"FFmpeg loudness measurement failed\n{log.strip()}")
    summary = log.rsplit("Summary:", 1)[-1]
    loudness = re.search(r"I:\s+(-?(?:\d+(?:\.\d+)?|inf))\s+LUFS", summary)
    peak = re.search(r"Peak:\s+(-?(?:\d+(?:\.\d+)?|inf))\s+dBFS", summary)
    if not loudness or not peak:
        raise RuntimeError("Could not read the FFmpeg ebur128 summary")
    return float(loudness[1]), float(peak[1])


def _encode(audio):
    data = io.BytesIO()
    sf.write(data, audio, SR, format="WAV", subtype="PCM_24")
    return data.getvalue()


def _master(audio):
    executable = _ffmpeg()
    sample_peak = np.max(np.abs(audio))
    if sample_peak == 0:
        wav = _encode(audio)
        return wav, *_measure(wav, executable), 0, np.ones(len(audio))

    hop = SR // 1000
    magnitudes = np.max(np.abs(audio), axis=1)
    blocks = np.pad(magnitudes, (0, -len(audio) % hop)).reshape(-1, hop).max(axis=1)
    # Look ahead across each transient, then let the gain recover over roughly 60 ms.
    peaks = ndimage.maximum_filter1d(blocks, size=9, mode="nearest")
    ceiling = 10 ** (-1.35 / 20)
    gain = min(.20 / _rms(audio), ceiling * 20 / sample_peak)
    for _ in range(5):
        reduction = np.maximum(0, 20 * np.log10(np.maximum(1, peaks * gain / ceiling)))
        smooth = _follow(reduction, hop, .001, .060)
        limiter = 10 ** (-_expand(smooth, hop, len(audio)) / 20)
        # Interpolation cannot allow a transient through the sample peak ceiling.
        limiter = np.minimum(limiter, ceiling / np.maximum(ceiling, magnitudes * gain))
        applied_gain = gain * limiter
        result = audio * applied_gain[:, None]
        wav = _encode(result)
        loudness, peak = _measure(wav, executable)
        error = -14.0 - loudness
        if abs(error) <= .15 or loudness <= -69.9:
            break
        gain *= 10 ** (np.clip(error, -20, 12) / 20)
    if peak > -1.1 or loudness > -13.85:
        trim = 10 ** (min(0., -1.15 - peak, -14. - loudness) / 20)
        applied_gain *= trim
        result *= trim
        wav = _encode(result)
        loudness, peak = _measure(wav, executable)
    clipped = int(np.count_nonzero(np.abs(result) >= 1))
    return wav, loudness, peak, clipped, applied_gain


def build_mix(narration_wav: Path, cues: list[dict], out_wav: Path, music: dict) -> dict:
    """Write a 48 kHz stereo WAV, with cue starts in [0, voice duration + 0.6).

    Music gain is a linear multiplier (1 is nominal). The speech-to-bed metric
    compares the processed stereo voice and ducked music, ambience and SFX over
    active 5 ms speech frames. Master gain is linked across both stems and
    channels. The ratio is None when one of the stems is absent during speech.
    """
    voice, active, reference, duck = _narration(narration_wav)
    length = len(duck)
    bpm = _number(music.get("bpm", 112), "BPM", strict=True)
    music_gain = _number(music.get("gain", 1), "music gain")
    sections = _sections(music, len(voice) / SR)
    rng_music, rng_sfx = (np.random.default_rng(seed) for seed in np.random.SeedSequence(41297).spawn(2))
    score = _score(length, len(voice), sections, 60 / bpm)
    current = _filter(rng_music.standard_normal((length, 2)), "bandpass", (56, 430))
    current *= .82 + .18 * np.sin(2 * np.pi * .21 * _time(length))[:, None]
    score = (_reverb(score) + .27 * current) * duck[:, None]
    effects = _reverb(_effects(cues, length, rng_sfx)) * (1.65 * reference * duck[:, None])
    speech = np.pad(active, (0, length - len(voice)))
    score_reference = _rms(score[speech]) if active.any() else _rms(score)
    bed = score * (music_gain * reference * 10 ** (-16 / 20) / max(.035, score_reference)) + effects
    _edges(bed, .020, .095)
    bed_level = _rms(bed[speech]) if active.any() else 0.
    if bed_level:
        bed *= min(1., reference * 10 ** (-13 / 20) / bed_level)

    stereo_voice = np.pad(voice, (0, length - len(voice)))[:, None]
    wav, loudness, peak, clipped, master_gain = _master(stereo_voice + bed)
    ratio = None
    if bed_level:
        gain = master_gain[speech, None]
        voice_rms = _rms(stereo_voice[speech] * gain)
        bed_rms = _rms(bed[speech] * gain)
        if voice_rms and bed_rms:
            ratio = float(20 * np.log10(voice_rms / bed_rms))
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    out_wav.write_bytes(wav)
    return {
        "duration": length / SR,
        "integrated_lufs": loudness,
        "true_peak_dbtp": peak,
        "speech_to_bed_db": ratio,
        "clipped_samples": clipped,
    }
