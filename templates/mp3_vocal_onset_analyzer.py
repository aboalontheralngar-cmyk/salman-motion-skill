"""Local band-limited RMS envelope; not vocal separation or word alignment."""
import math
import shutil
import struct
import subprocess
import tempfile
import wave
from pathlib import Path


def extract_vocal_envelope(audio_path, sr=16000, hop_sec=0.02):
    """Return (seconds, normalized RMS) pairs, including a final partial hop."""
    source = Path(audio_path).expanduser().resolve(strict=True)
    if not source.is_file():
        raise ValueError('Expected a local audio file')
    if type(sr) is not int or not 8000 <= sr <= 96000:
        raise ValueError('Sample rate must be an integer from 8000 to 96000')
    if not isinstance(hop_sec, (int, float)) or isinstance(hop_sec, bool) or not math.isfinite(hop_sec) or not 0.001 <= hop_sec <= 10:
        raise ValueError('Hop duration must be between 0.001 and 10 seconds')
    hop = max(1, round(sr * hop_sec))
    ffmpeg = shutil.which('ffmpeg')
    if not ffmpeg:
        raise RuntimeError('FFmpeg is required on PATH')
    with tempfile.TemporaryDirectory(prefix='salman-rms-') as tmp:
        output = Path(tmp) / 'bandpass.wav'
        try:
            subprocess.run([
                ffmpeg, '-nostdin', '-v', 'error', '-protocol_whitelist', 'file,pipe',
                '-i', str(source), '-map', '0:a:0', '-vn', '-sn', '-dn',
                '-af', 'highpass=f=250,lowpass=f=3400', '-ac', '1', '-ar', str(sr),
                '-c:a', 'pcm_s16le', '-n', str(output)
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, timeout=180)
        except subprocess.TimeoutExpired as exc:
            raise RuntimeError('FFmpeg audio conversion exceeded 180 seconds') from exc
        except subprocess.CalledProcessError as exc:
            raise RuntimeError('FFmpeg could not decode the selected local audio') from exc
        envelope, offset = [], 0
        with wave.open(str(output), 'rb') as wf:
            if wf.getnchannels() != 1 or wf.getsampwidth() != 2 or wf.getframerate() != sr:
                raise ValueError('Unexpected decoded PCM format')
            while True:
                raw = wf.readframes(hop)
                if not raw:
                    break
                count = len(raw) // 2
                samples = struct.unpack(f'<{count}h', raw)
                rms = math.sqrt(sum(s*s for s in samples)/count)/32768.0
                envelope.append((round(offset/sr, 3), rms))
                offset += count
        return envelope
