# Drawing Starship Afterglow

Each wallpaper starts as one self-contained SVG. Open the source to
change the scene, or the still to see it at desktop size.

| Source | Still | Detail |
| --- | --- | --- |
| [Flight 14 at Dawn](01-flight-14-at-dawn.svg) | [WebP](../backgrounds/01-flight-14-at-dawn.webp) | The light on the water follows the plume. |
| [Raptor](02-raptor.svg) | [WebP](../backgrounds/02-raptor.webp) | Six bells share one drawing. |
| [Green Hour](03-green-hour.svg) | [WebP](../backgrounds/03-green-hour.webp) | Steam parts around the launch tower. |
| [Afterimage](04-afterimage.svg) | [WebP](../backgrounds/04-afterimage.webp) | The first scene appears again in the visor. |

Run the commands on this page from the repository root.

## Render one image

For a larger 16∶10 display, use librsvg to make a PNG. Change the
dimensions to match your screen.

```sh
rsvg-convert -w 6144 -h 3840 .artwork/01-flight-14-at-dawn.svg -o flight-14.png
```

## Rebuild the collection

You need librsvg, ImageMagick with WebP support, Node.js and FFmpeg
with libx264. The [print script](print.sh) replaces all four 3840 × 2400
lossless WebPs, the [gallery](../screenshots/wallpapers.webp) and both
3456 × 2160 intros.

```sh
bash .artwork/print.sh
```

The [animation script](intro.mjs) moves groups in the original drawings.
Keep the IDs `ascent`, `exhaust`, `cloud` and `reflection` in Flight 14,
and `throat` in Raptor. Omarchy pairs each clip in `backgrounds/intros/`
with a still of the same name. The clip runs at 30 frames per second
for four seconds. The last 12 frames hold the finished drawing.

## Rebuild the colors and picker

On Omarchy, use Python 3.11 or newer, ImageMagick, librsvg
and JetBrainsMono Nerd Font. After changing [the palette](../colors.toml),
run all three commands. If you changed only the first wallpaper, run
the last one.

```sh
python3 .artwork/vscode.py
python3 .artwork/palette.py
./sample --render
```

- [vscode.py](vscode.py) renders Omarchy’s installed templates in a temporary
  home, then gives secondary buttons and comments separate colors.
- [palette.py](palette.py) draws the six swatches and calculates the
  contrast ratios in the [guide](../GUIDE.md).
- [`./sample`](../sample) prints the sunrise and flight log in a true-color
  terminal. With `--render`, it places the same drawing and text in the
  [desktop illustration](desktop.svg.tpl) over Flight 14 at Dawn. Each
  `▀` holds two pixels, one above the other. The six colors of the sunrise
  match Dawn and Deck. The paper, swatches and border come from Afterglow.

The [cover](../branding/cover.svg) is a separate composition from Raptor
with the name set in Fraunces and the description in Instrument Sans.
Both lines are outlines. The [project logo](../assets/logo.svg) and
[icon](../assets/icon.svg) belong to Deck. See the [license](../LICENSE)
before reusing anything.

## Check a release

Run [the checks](../check) as a regular user on Omarchy with Python 3.11+,
ImageMagick, jq and FFmpeg’s ffprobe. They compare the terminal sunrise
with the one in the picker and check the generated colors, four stills,
two intros and archive. They use a temporary home to test the installer
without changing your desktop.

```sh
./check
mkdir -p dist
./install --archive > dist/starship-afterglow.tar.gz
(cd dist && sha256sum starship-afterglow.tar.gz > SHA256SUMS)
```

The archive contains the files the installer copies, under
`starship-afterglow/`. It contains no installer, Git history or build
tools. Identical release files produce identical archives. Rebuilding the
illustrations or encoding the clips with different tools can change their
bytes.

An AI agent tested the installer in an offline Omarchy 4.6.3 virtual
machine. Dawn stayed active during installation. The trial cycled through
all four wallpapers, returned to Dawn, checked that Afterglow remembered
Raptor, then removed Afterglow while Dawn was active.
