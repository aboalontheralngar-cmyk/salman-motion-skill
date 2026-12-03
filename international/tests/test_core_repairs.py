import concurrent.futures
import math
import shutil
import struct
import tempfile
import unittest
import wave
from pathlib import Path
from svg_to_ae_bezier_parser import parse_svg_path_to_ae_subpaths as parse
from mp3_vocal_onset_analyzer import extract_vocal_envelope

class SVGTests(unittest.TestCase):
    def test_square(self):
        a=parse('M0 0 10 0 10 10 0 10Z')[0]
        self.assertTrue(a['closed']); self.assertEqual(a['v'],[[0,0],[10,0],[10,10],[0,10]])
    def test_relative(self): self.assertEqual(parse('m1 2 h5 v3 l-2 -1')[0]['v'],[[1,2],[6,2],[6,5],[4,4]])
    def test_cubic(self):
        a=parse('M0 0 C3 4 7 8 10 10')[0]
        self.assertEqual(a['o'][0],[3,4]);self.assertEqual(a['i'][1],[-3,-2])
    def test_smooth_cubic(self): self.assertEqual(parse('M0 0 C3 4 7 8 10 10 S20 20 30 30')[0]['o'][1],[3,2])
    def test_quadratic(self):
        a=parse('M0 0 Q3 6 9 0')[0];self.assertEqual(a['o'][0],[2,4]);self.assertEqual(a['i'][1],[-4,4])
    def test_smooth_quadratic(self): self.assertEqual(parse('M0 0 Q3 6 9 0 T18 0')[0]['o'][1],[4,-4])
    def test_close_cubic(self):
        a=parse('M0 0 L10 0 C10 10 0 10 0 0 Z')[0]
        self.assertEqual(len(a['v']),2);self.assertEqual(a['i'][0],[0,10])
    def test_after_close(self): self.assertEqual(parse('M0 0 L10 0 Z l2 3')[1]['v'],[[0,0],[2,3]])
    def test_center(self): self.assertEqual(parse('M2 3 L4 5',2,3,2)[0]['v'],[[0,0],[4,4]])
    def test_scientific(self): self.assertEqual(parse('M1e-2-.5 L1.2e2 3')[0]['v'],[[.01,-.5],[120,3]])
    def test_unsupported(self):
        with self.assertRaises(ValueError): parse('M0 0 A3 3 0 0 1 4 4')
    def test_malformed(self):
        for text in ('L0 0','M0','M0 0 L','M0 0 @','M0 0 L1e999 0','M0 0 Z 1 2'):
            with self.subTest(text=text),self.assertRaises(ValueError): parse(text)
    def test_multiple(self): self.assertEqual(len(parse('M0 0L1 1M2 2L3 3')),2)

@unittest.skipUnless(shutil.which('ffmpeg'),'FFmpeg unavailable')
class AudioTests(unittest.TestCase):
    def test_concurrent_local_input(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'synthetic.wav'; sr=16000
            with wave.open(str(p),'wb') as w:
                w.setparams((1,2,sr,0,'NONE','not compressed'))
                w.writeframes(b''.join(struct.pack('<h',int(12000*math.sin(2*math.pi*440*i/sr))) for i in range(1601)))
            original=p.read_bytes()
            with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
                a,b=pool.map(extract_vocal_envelope,[p,p])
            self.assertEqual(a,b); self.assertEqual(len(a),6)
            self.assertTrue(all(0 <= x[1] <= 1 for x in a)); self.assertEqual(p.read_bytes(),original)
            self.assertEqual(list(Path(d).iterdir()),[p])
    def test_invalid_options(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'input.wav';p.touch()
            with self.assertRaises(ValueError): extract_vocal_envelope(p,hop_sec=0)
            with self.assertRaises(ValueError): extract_vocal_envelope(p,sr=2)

if __name__=='__main__': unittest.main()
