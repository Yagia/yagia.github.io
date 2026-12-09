#!/usr/bin/env python3
"""English narration for the TikTok versions, with Kokoro-82M (open-weights TTS, runs on the CPU in GitHub Actions).

    python3 tts_en.py <segments.json> <out.wav>      # segments.json = ["segment text", ...]; a short pause between segments
    python3 tts_en.py --text "<one line>" <out.wav>  # e.g. the shared outro clip

Voice/speed come from EN_VOICE / EN_SPEED (default am_michael, 0.94).
"""
import json
import os
import sys

import numpy as np
import soundfile as sf
from kokoro import KPipeline

VOICE = os.environ.get("EN_VOICE", "am_michael")
SPEED = float(os.environ.get("EN_SPEED", "0.94"))
RATE = 24000
GAP = 0.45  # seconds of silence between segments


def say(pipe, text):
    parts = []
    for r in pipe(text, voice=VOICE, speed=SPEED, split_pattern=r"\n+"):
        a = getattr(r, "audio", None)
        if a is None:
            a = r[2]
        parts.append(a.detach().cpu().numpy() if hasattr(a, "detach") else np.asarray(a))
    return np.concatenate(parts) if parts else np.zeros(0, dtype=np.float32)


def main():
    pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")
    if sys.argv[1] == "--text":
        texts, out = [sys.argv[2]], sys.argv[3]
    else:
        texts, out = json.load(open(sys.argv[1], encoding="utf-8")), sys.argv[2]
    gap = np.zeros(int(GAP * RATE), dtype=np.float32)
    chunks = [np.zeros(int(0.15 * RATE), dtype=np.float32)]
    for t in texts:
        chunks += [say(pipe, t).astype(np.float32), gap]
    audio = np.concatenate(chunks)
    sf.write(out, audio, RATE)
    print(f"{out}: {len(audio) / RATE:.1f}s, voice {VOICE}", file=sys.stderr)


if __name__ == "__main__":
    main()
