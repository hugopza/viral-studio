import io
import tempfile
import unittest
from pathlib import Path

import numpy as np
import soundfile as sf

from src.studio import sound


def _synthetic_narration(path, seconds):
    """Make changing vowel-like harmonics and phrase gaps at the TTS sample rate."""
    rate = 24_000
    t = np.arange(round(seconds * rate)) / rate
    syllable = np.clip(np.sin(2 * np.pi * 3.17 * t), 0, 1) ** .8
    phrase = np.clip(np.sin(2 * np.pi * .78 * t) + .58, 0, 1)
    f0 = 138 + 21 * np.sin(2 * np.pi * .54 * t) + 10 * np.sin(2 * np.pi * 2.4 * t)
    phase = 2 * np.pi * np.cumsum(f0) / rate
    vowel = sum(gain * np.sin(harmonic * phase) for harmonic, gain in
                ((1, .50), (2, .30), (4, .45), (5, .21), (9, .18), (12, .09)))
    breath = np.random.default_rng(609).standard_normal(len(t)) * .014
    sf.write(path, .31 * syllable * phrase * (vowel + breath), rate)


class SoundTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.directory = Path(temporary.name)
        self.voice = self.directory / "voice.wav"
        self.output = self.directory / "mix.wav"

    def test_determinism(self):
        _synthetic_narration(self.voice, 4)
        cues = [
            {"t": .55, "sfx": "laugh_bubbles", "dur": .66, "pitch": 1.14},
            {"t": 2.9, "sfx": "jet", "gain": .7},
        ]
        music = {"sections": [{"t": 0, "mood": "sneaky"}, {"t": 2.2, "mood": "warm"}]}
        first = sound.build_mix(self.voice, cues, self.output, music)
        other = self.directory / "other.wav"
        second = sound.build_mix(self.voice, cues, other, music)
        self.assertEqual(first, second)
        self.assertEqual(self.output.read_bytes(), other.read_bytes())

    def test_every_effect_is_finite_and_non_silent(self):
        expected = {
            "clonk", "tap", "bubble", "bubbles", "jet", "whoosh", "pop", "sting",
            "snap", "slide_up", "boing", "thud", "laugh_bubbles", "shimmer",
        }
        self.assertEqual(set(sound.SFX_LENGTH), expected)
        for name in sorted(expected):
            with self.subTest(sfx=name):
                length = round(sound.SFX_LENGTH[name] * sound.SR)
                wave = sound._sfx(name, length, 1, np.random.default_rng(72))
                self.assertEqual(wave.shape, (length,))
                self.assertTrue(np.isfinite(wave).all())
                self.assertGreater(np.sqrt(np.mean(wave ** 2)), .015)
                self.assertEqual(wave[0], 0)
                self.assertEqual(wave[-1], 0)
        low = sound._sfx("clonk", 14400, .8, np.random.default_rng(72))
        high = sound._sfx("clonk", 14400, 1.4, np.random.default_rng(72))
        self.assertGreater(np.argmax(abs(np.fft.rfft(high))), np.argmax(abs(np.fft.rfft(low))))

    def test_invalid_cues_raise(self):
        _synthetic_narration(self.voice, 1)
        for cue in (
            {"t": 0, "sfx": "missing"},
            {"t": -.01, "sfx": "pop"},
            {"t": 1.6, "sfx": "pop"},
            {"t": float("nan"), "sfx": "pop"},
            {"t": .2, "sfx": "pop", "dur": 0},
            {"t": .2, "sfx": "pop", "pitch": -1},
        ):
            with self.subTest(cue=cue), self.assertRaises(ValueError):
                sound.build_mix(self.voice, [cue], self.output, {"sections": []})
        self.assertFalse(self.output.exists())

    def test_metrics_on_synthetic_narration(self):
        _synthetic_narration(self.voice, 48)
        cues = [{"t": .65 + i * 3.23, "sfx": name, "gain": .85}
                for i, name in enumerate(sound.SFX_LENGTH)]
        cues.append({"t": 48.51, "sfx": "shimmer", "dur": .33})
        music = {"bpm": 112, "gain": 1, "sections": [
            {"t": 0, "mood": "sneaky"}, {"t": 8.3, "mood": "walk"},
            {"t": 19.2, "mood": "danger"}, {"t": 29.4, "mood": "none"},
            {"t": 32.8, "mood": "warm"},
        ]}
        metrics = sound.build_mix(self.voice, cues, self.output, music)
        wav = self.output.read_bytes()
        audio, rate = sf.read(io.BytesIO(wav), always_2d=True)
        self.assertEqual(rate, 48000)
        self.assertEqual(audio.shape, (round(48.6 * rate), 2))
        self.assertAlmostEqual(metrics["duration"], 48.6)
        self.assertAlmostEqual(metrics["integrated_lufs"], -14, delta=.5)
        self.assertLessEqual(metrics["true_peak_dbtp"], -1)
        self.assertLessEqual(12, metrics["speech_to_bed_db"])
        self.assertLessEqual(metrics["speech_to_bed_db"], 18)
        self.assertEqual(metrics["clipped_samples"], 0)
        self.assertTrue(np.isfinite(audio).all())
        self.assertEqual(np.count_nonzero(np.abs(audio) >= 1), 0)
        self.assertEqual(np.count_nonzero(audio[[0, -1]]), 0)
        self.assertGreater(np.max(np.abs(audio[:, 0] - audio[:, 1])), .01)
        self.assertGreater(np.max(np.abs(audio[-round(.58 * rate):-round(.2 * rate)])), .001)
        if __name__ == "__main__":
            print(f"48 s fixture metrics: {metrics}", flush=True)

    def test_voice_only(self):
        _synthetic_narration(self.voice, 2)
        metrics = sound.build_mix(self.voice, [], self.output, {"gain": 0})
        audio, _ = sf.read(self.output)
        np.testing.assert_array_equal(audio[:, 0], audio[:, 1])
        self.assertIsNone(metrics["speech_to_bed_db"])


if __name__ == "__main__":
    unittest.main()
