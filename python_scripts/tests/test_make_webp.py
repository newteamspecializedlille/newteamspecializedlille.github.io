import os
import sys
import tempfile
import time
import unittest

from PIL import Image

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import make_webp  # noqa: E402


class MakeWebpTest(unittest.TestCase):
    def _png(self, path, size):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        Image.new("RGBA", size, (20, 120, 200, 255)).save(path)

    def test_converts_missing_and_resizes(self):
        with tempfile.TemporaryDirectory() as tmp:
            self._png(os.path.join(tmp, "nobg", "a.png"), (687, 1600))
            self._png(os.path.join(tmp, "head", "a.png"), (300, 300))
            done = make_webp.run(tmp)
            self.assertEqual(len(done), 2)
            with Image.open(os.path.join(tmp, "nobg", "a.webp")) as im:
                self.assertEqual(im.height, 800)
            with Image.open(os.path.join(tmp, "head", "a.webp")) as im:
                self.assertEqual(im.size, (200, 200))

    def test_skips_up_to_date_and_redoes_changed(self):
        with tempfile.TemporaryDirectory() as tmp:
            png = os.path.join(tmp, "fun", "b.png")
            self._png(png, (100, 100))
            self.assertEqual(len(make_webp.run(tmp)), 1)
            self.assertEqual(len(make_webp.run(tmp)), 0)
            future = time.time() + 10
            os.utime(png, (future, future))
            self.assertEqual(len(make_webp.run(tmp)), 1)


if __name__ == "__main__":
    unittest.main()
