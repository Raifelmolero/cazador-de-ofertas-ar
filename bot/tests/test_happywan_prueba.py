import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import happywan_prueba as hw  # noqa: E402

FOTO = "https://http2.mlstatic.com/D_NQ_NP_ejemplo.jpg"


class TestHappyWan(unittest.TestCase):
    def test_sin_clave_no_hace_red(self):
        with mock.patch("urllib.request.urlopen") as u:
            rc = hw.main(["--foto", FOTO], env={})
        self.assertEqual(rc, 0)
        u.assert_not_called()

    def test_dry_run_no_hace_red_y_arma_peticion(self):
        with mock.patch("urllib.request.urlopen") as u:
            rc = hw.main(["--foto", FOTO, "--segundos", "12", "--dry-run"], env={})
        self.assertEqual(rc, 0)
        u.assert_not_called()
        c = hw.armar_peticion(FOTO, "x", 12)
        self.assertEqual((c["resolution"], c["aspect_ratio"], c["duration"]), ("720p", "9:16", 12))

    def test_tope_de_costo(self):
        self.assertLessEqual(hw.costo(15), hw.TOPE_USD)
        with mock.patch.object(hw, "PRECIO_USD_SEG", 0.5):
            with self.assertRaises(SystemExit):
                hw.main(["--foto", FOTO, "--segundos", "15", "--dry-run"], env={})


if __name__ == "__main__":
    unittest.main()
