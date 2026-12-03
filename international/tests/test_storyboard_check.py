import copy
import unittest
from storyboard_check import validate

BASE = {'fps': 30, 'duration_frames': 360, 'scenes': [
    {'id': 'a', 'in_frame': 0, 'out_frame': 90, 'caption': 'تعلم بخطوة', 'visual': 'Circle'},
    {'id': 'b', 'in_frame': 90, 'out_frame': 210, 'caption': 'فكرة تصبح إنجازًا', 'visual': 'Cards'},
    {'id': 'c', 'in_frame': 210, 'out_frame': 360, 'visual': 'Placeholder mark'}]}

class StoryboardTests(unittest.TestCase):
    def change(self, i, key, value):
        d=copy.deepcopy(BASE); d['scenes'][i][key]=value; return validate(d)
    def test_valid(self): self.assertTrue(validate(BASE)['ok'])
    def test_gap(self): self.assertFalse(self.change(1,'in_frame',91)['ok'])
    def test_overlap(self): self.assertFalse(self.change(1,'in_frame',89)['ok'])
    def test_duplicate_id(self): self.assertFalse(self.change(1,'id','a')['ok'])
    def test_wrong_end(self): self.assertFalse(self.change(2,'out_frame',359)['ok'])
    def test_invalid_range(self): self.assertFalse(self.change(0,'in_frame',-1)['ok'])
    def test_noninteger(self): self.assertFalse(self.change(1,'out_frame',210.5)['ok'])
    def test_boolean_fps(self): self.assertFalse(validate(dict(BASE,fps=True))['ok'])
    def test_caption_type(self): self.assertFalse(self.change(0,'caption',123)['ok'])
    def test_missing_visual_warning(self): self.assertTrue(self.change(0,'visual','')['warnings'])
    def test_invalid_top_level(self): self.assertFalse(validate([])['ok'])
    def test_short_caption_warning(self):
        d=copy.deepcopy(BASE); d['scenes'][0]['out_frame']=15;d['scenes'][1]['in_frame']=15
        r=validate(d); self.assertTrue(r['ok']); self.assertTrue(r['warnings'])

if __name__=='__main__': unittest.main()
