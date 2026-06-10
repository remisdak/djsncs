"""random_color package

Provides functions to generate random colors and a CLI entrypoint `main()`.
"""

import random
import argparse

__all__ = ["random_hex", "random_rgb", "random_hsl", "random_color", "main"]


def random_hex():
    """Return a random color in 6-digit hex format (e.g. #1a2b3c)."""
    return '#{:06x}'.format(random.randint(0, 0xFFFFFF))


def random_rgb():
    """Return a random color in CSS rgb() format."""
    r = random.randint(0, 255)
    g = random.randint(0, 255)
    b = random.randint(0, 255)
    return f"rgb({r}, {g}, {b})"


def random_hsl():
    """Return a random color in CSS hsl() format."""
    h = random.randint(0, 359)
    s = random.randint(0, 100)
    l = random.randint(0, 100)
    return f"hsl({h}, {s}%, {l}%)"


def random_color(fmt='hex'):
    """Return a random color string in the requested format: 'hex', 'rgb', or 'hsl'."""
    fmt = (fmt or 'hex').lower()
    if fmt in ('hex', '#', 'hex6'):
        return random_hex()
    if fmt in ('rgb', 'rgb()'):
        return random_rgb()
    if fmt in ('hsl', 'hsl()'):
        return random_hsl()
    raise ValueError(f"Unknown format: {fmt}")


def main(argv=None):
    """CLI entry point. Prints one or more random colors based on args."""
    p = argparse.ArgumentParser(description='Random color generator')
    p.add_argument('--format', '-f', default='hex', choices=['hex', 'rgb', 'hsl'],
                   help='Output format (hex, rgb, hsl)')
    p.add_argument('--count', '-n', type=int, default=1, help='How many colors to print')
    args = p.parse_args(argv)

    for _ in range(max(1, args.count)):
        print(random_color(args.format))
