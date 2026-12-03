import struct
import tempfile
import unittest
import wave
from pathlib import Path
from stereo_wav_sfx_generator import write_stereo_wav


class WavTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.path = Path(self.temp.name) / 'demo.wav'

    def tearDown(self):
        self.temp.cleanup()

    def test_pcm(self):
        write_stereo_wav(self.path, [0, .5, 2], [0, -.5, -2])
        with wave.open(str(self.path), 'rb') as f:
            self.assertEqual((f.getnchannels(), f.getsampwidth(), f.getframerate(), f.getnframes()), (2, 2, 48000, 3))
            self.assertEqual(struct.unpack('<6h', f.readframes(3)), (0, 0, 16383, -16383, 32767, -32767))

    def test_mismatch(self):
        with self.assertRaises(ValueError): write_stereo_wav(self.path, [1], [0, 1])
        self.assertFalse(self.path.exists())

    def test_empty(self):
        with self.assertRaises(ValueError): write_stereo_wav(self.path, [], [])
        self.assertFalse(self.path.exists())

    def test_invalid_sample(self):
        for sample in (float('nan'), float('inf'), True, '1'):
            with self.subTest(sample=sample), self.assertRaises(ValueError): write_stereo_wav(self.path, [0, sample], [0, 0])
        self.assertFalse(self.path.exists())

    def test_existing(self):
        self.path.write_bytes(b'original')
        with self.assertRaises(FileExistsError): write_stereo_wav(self.path, [0], [0])
        self.assertEqual(self.path.read_bytes(), b'original')

    def test_chunks(self):
        write_stereo_wav(self.path, [0] * 9000, [0] * 9000)
        with wave.open(str(self.path), 'rb') as f:
            self.assertEqual(f.getnframes(), 9000)
            self.assertEqual(len(f.readframes(10000)), 36000)

    def test_wrong_suffix(self):
        with self.assertRaises(ValueError): write_stereo_wav(self.path.with_suffix('.txt'), [0], [0])


if __name__ == '__main__': unittest.main()
