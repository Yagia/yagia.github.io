#!/usr/bin/env python3
"""Word timings for a narration that came without them (Google/Gemini TTS fallback).

    python3 align.py <audio> <script.txt> <words.txt> [lang=tr]

Runs faster-whisper with word timestamps, then maps the recognised words back onto the exact script
words (difflib on normalised spellings). Script words the recogniser missed get times interpolated
from their neighbours, so the output always has one entry per script word, in the same
"word|start|end word|start|end ..." format that words.sql produces from ElevenLabs alignment.
"""
import difflib
import re
import subprocess
import sys
import unicodedata

import numpy as np
from faster_whisper import WhisperModel


def norm(w: str) -> str:
    w = w.replace("İ", "i").replace("I", "ı").lower().replace("ı", "i")
    w = "".join(c for c in unicodedata.normalize("NFKD", w) if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]", "", w)


def main(audio: str, script_path: str, out_path: str, lang: str = "tr") -> None:
    script = open(script_path, encoding="utf-8").read().split()
    # decode with ffmpeg ourselves (faster-whisper's PyAV path breaks with newer PyAV releases)
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         check=True, capture_output=True).stdout
    wav = np.frombuffer(pcm, dtype=np.float32).copy()
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segs, info = model.transcribe(wav, language=lang, word_timestamps=True,
                                  initial_prompt=" ".join(script)[:600], vad_filter=False, beam_size=5)
    hyp = [(w.word.strip(), float(w.start), float(w.end)) for s in segs for w in (s.words or []) if w.word.strip()]
    total = len(wav) / 16000.0
    if not hyp:
        raise SystemExit("recogniser returned no words")

    a = [norm(w) for w in script]
    b = [norm(h[0]) for h in hyp]
    times = [None] * len(script)
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                times[i1 + k] = [hyp[j1 + k][1], hyp[j1 + k][2]]
        elif tag == "replace":
            # same stretch of speech spelled differently: spread its time span over the script words by length
            t0, t1 = hyp[j1][1], hyp[j2 - 1][2]
            lens = [max(1, len(x)) for x in a[i1:i2]]
            tot, acc = sum(lens), 0
            for k, L in enumerate(lens):
                s = t0 + (t1 - t0) * acc / tot
                acc += L
                times[i1 + k] = [s, t0 + (t1 - t0) * acc / tot]
        # "delete" (script words not heard) is filled below; "insert" (extra recognised words) is ignored

    # fill gaps between known neighbours, proportional to word length
    i = 0
    n = len(script)
    while i < n:
        if times[i] is not None:
            i += 1
            continue
        j = i
        while j < n and times[j] is None:
            j += 1
        left = times[i - 1][1] if i > 0 else 0.0
        right = times[j][0] if j < n else total
        lens = [max(1, len(a[k])) for k in range(i, j)]
        tot, acc = sum(lens), 0
        for k, L in zip(range(i, j), lens):
            s = left + (right - left) * acc / tot
            acc += L
            times[k] = [s, left + (right - left) * acc / tot]
        i = j

    # monotonic, non-overlapping
    prev = 0.0
    for t in times:
        t[0] = max(t[0], prev)
        t[1] = max(t[1], t[0] + 0.04)
        prev = t[1]
    matched = sum(1 for tag, i1, i2, *_ in sm.get_opcodes() if tag == "equal" for _ in range(i2 - i1))
    print(f"aligned {len(script)} words, {matched} matched exactly ({100 * matched // len(script)}%), audio {total:.1f}s", file=sys.stderr)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(" ".join(f"{w}|{t[0]:.2f}|{t[1]:.2f}" for w, t in zip(script, times)))


if __name__ == "__main__":
    main(*sys.argv[1:5])
