import hashlib
import json
import tempfile
import unittest
import zipfile
from pathlib import Path
from build_international import build, validate, safe_path

SKILL = b'---\nname: salman-motion-free\ndescription: Synthetic test.\n---\n# Test\n[Guide](references/guide.md)\n'
GUIDE = b'# Synthetic guide\n'

class ReleaseTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(validate({'SKILL.md':SKILL,'references/guide.md':GUIDE}),'salman-motion-free')
    def test_missing_reference(self):
        with self.assertRaises(ValueError): validate({'SKILL.md':SKILL})
    def test_bad_paths(self):
        for p in ('../secret','C:/secret','/root','a\\b','a/../b','CON.txt','.git/config'):
            with self.subTest(p=p),self.assertRaises(ValueError): safe_path(p)
    def test_duplicate_case(self):
        with self.assertRaises(ValueError): validate({'SKILL.md':SKILL,'references/guide.md':GUIDE,'References/GUIDE.md':GUIDE})
    def test_large_script(self):
        with self.assertRaises(ValueError): validate({'SKILL.md':SKILL,'references/guide.md':GUIDE,'script.py':b'x'*20001})
    def test_secret(self):
        with self.assertRaises(ValueError): validate({'SKILL.md':SKILL,'references/guide.md':b'ghp_'+b'x'*36})
    def test_description(self):
        with self.assertRaises(ValueError): validate({'SKILL.md':SKILL.replace(b'Synthetic test.',b'x'*1025),'references/guide.md':GUIDE})
    def test_build_gates(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d); (root/'international').mkdir()
            out=root/'dist'; manifest=root/'international/manifest.json'
            def set_manifest(entries): manifest.write_text(json.dumps({'free':entries,'pro':[]}))
            set_manifest([])
            with self.assertRaises(ValueError): build('free',out,root)
            entries=[]
            for n,data,dest in [('a.md',SKILL,'SKILL.md'),('b.md',GUIDE,'references/guide.md')]:
                (root/n).write_bytes(data)
                entries.append({'source':n,'destination':dest,'sha256':hashlib.sha256(data).hexdigest(),'rights_reviewed':True,'privacy_reviewed':True})
            entries[0]['rights_reviewed']=False;set_manifest(entries)
            with self.assertRaises(ValueError): build('free',out,root)
            entries[0]['rights_reviewed']=True;set_manifest(entries)
            (root/'a.md').write_bytes(SKILL+b'changed')
            with self.assertRaises(ValueError): build('free',out,root)
            (root/'a.md').write_bytes(SKILL)
            target=build('free',out,root)
            with zipfile.ZipFile(target) as z:
                self.assertEqual(z.read('SKILL.md'),SKILL);self.assertIsNone(z.testzip())
            with self.assertRaises(FileExistsError): build('free',out,root)

if __name__=='__main__': unittest.main()
