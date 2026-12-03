"""Write local 48 kHz / 16-bit stereo PCM samples without overwriting files.

This helper encodes caller-supplied samples; it is not a complete SFX composer.
"""
import math
import numbers
import os
import struct
import wave
from pathlib import Path

SAMPLE_RATE = 48000
CHUNK = 8192


def _pcm(sample):
    if isinstance(sample, bool) or not isinstance(sample, numbers.Real) or not math.isfinite(sample):
        raise ValueError('Expected a finite numeric audio sample')
    return int(max(-1.0, min(1.0, sample)) * 32767)


def write_stereo_wav(filepath, left_samples, right_samples):
    """Write equal nonempty sequences, clipping to [-1, 1]. Refuse overwrite."""
    count = len(left_samples)
    if count != len(right_samples) or count == 0:
        raise ValueError('Stereo channels must have the same nonzero sample count')
    if count > (0xFFFFFFFF - 36) // 4:
        raise ValueError('Audio exceeds RIFF/WAV size limit')
    path = Path(filepath)
    if path.suffix.lower() != '.wav':
        raise ValueError('Output must have a .wav extension')
    # Validate before creating the output; do not silently truncate or replace files.
    for i in range(count):
        _pcm(left_samples[i]); _pcm(right_samples[i])
    with path.open('xb') as stream:
        identity = os.fstat(stream.fileno())
        try:
            with wave.open(stream, 'wb') as wf:
                wf.setnchannels(2)
                wf.setsampwidth(2)
                wf.setframerate(SAMPLE_RATE)
                wf.setnframes(count)
                for start in range(0, count, CHUNK):
                    block = bytearray()
                    for i in range(start, min(start + CHUNK, count)):
                        block.extend(struct.pack('<hh', _pcm(left_samples[i]), _pcm(right_samples[i])))
                    wf.writeframesraw(block)
        except BaseException:
            # Close before cleanup (Windows). Never delete a replaced path.
            stream.close()
            try:
                current = path.lstat()
                if os.path.samestat(identity, current):
                    path.unlink()
            except OSError:
                pass
            raise
