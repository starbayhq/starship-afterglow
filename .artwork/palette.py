"""Draw the README swatches and the guide's selection samples from colors.toml."""

from pathlib import Path
import tomllib

root = Path(__file__).resolve().parents[1]
palette = tomllib.loads((root / "colors.toml").read_text())


def luminance(key):
    def linear(value):
        s = value / 255
        return s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4

    r, g, b = map(linear, bytes.fromhex(palette[key][1:]))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(first, second):
    dark, light = sorted(map(luminance, [first, second]))
    return (light + 0.05) / (dark + 0.05)


def draw(height, title, description, contents):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="{height}" viewBox="0 0 1200 {height}" role="img" aria-labelledby="title desc">
  <title id="title">{title} · Starship Afterglow</title>
  <desc id="desc">{description}</desc>
  <rect width="1200" height="{height}" fill="{palette['background']}"/>
  <g font-family="'JetBrains Mono', 'Liberation Mono', monospace">
{contents}
  </g>
</svg>
'''


def swatch(i, key):
    # The rings come from the six bells on the cover.
    color = palette[key]
    return f'''    <g transform="translate({115 + i * 194} 107)" fill="{color}" text-anchor="middle">
      <circle r="74" opacity=".14"/>
      <circle r="65" opacity=".4"/>
      <circle r="58" fill="{palette['background']}"/>
      <circle r="49"/>
      <path d="M-69 -4A69 69 0 0 1 15 -67A75 75 0 0 0 -69 -4Z"/>
      <text y="124" font-size="29">{color.upper()}</text>
    </g>'''


def sample(i, label, ink, paper):
    return f'''    <g transform="translate(52 {78 + i * 92})" font-size="31">
      <text fill="{palette['foreground']}">{label}</text>
      <path fill="{palette[paper]}" d="M314 -46H880V24H314Z"/>
      <text x="342" fill="{palette[ink]}">Light reaches the tower.</text>
      <text x="1096" text-anchor="end" fill="{palette['light_foreground']}">{contrast(ink, paper):.2f}∶1</text>
    </g>'''


def illustrations():
    keys = ["green", "accent", "bright_green", "bright_magenta", "orange", "selection_foreground"]
    rows = [
        ("Terminal", "foreground", "background"),
        ("Same letters", "foreground", "selection_background"),
        ("Selected text", "selection_foreground", "selection_background"),
        ("Selected row", "accent", "selection"),
    ]
    return {
        "palette.svg": draw(272, "Six colors from the launch",
                            "Moss, lichen, spring green, rose, apricot and cream in six engine bells.",
                            "\n".join(swatch(i, key) for i, key in enumerate(keys))),
        "selection.svg": draw(410, "How a selection changes contrast",
                              "The same sentence on pine and jade, then in cream on jade and lichen on deep green.",
                              "\n".join(sample(i, *row) for i, row in enumerate(rows))),
    }


if __name__ == "__main__":
    for filename, svg in illustrations().items():
        (root / "assets" / filename).write_text(svg)
