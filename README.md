# Random Color Generator (Python)

Simple utility that prints random colors in different formats.

Package files:
- `random_color/` — package module and CLI entrypoint.
- `pyproject.toml` — package metadata and console script.
- `website/` — static website demo.

Usage:

```bash
python -m random_color --format hex --count 3
python -m random_color -f rgb -n 5
```

Installation as package:

```bash
pip install .
# then run
random-color -f hex -n 3
```

Website demo:

```bash
cd /Users/komis/codes
python3 -m http.server 8000 --directory website
```

Open `http://localhost:8000` in your browser.

Functions:
- `random_hex()` — returns `#rrggbb`
- `random_rgb()` — returns `rgb(r, g, b)`
- `random_hsl()` — returns `hsl(h, s%, l%)`
# djsncs
