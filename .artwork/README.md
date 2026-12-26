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

## Vector artwork

The four SVGs have native 7680 × 4800 artboards. Flight 14 at Dawn and
Green Hour keep their original view boxes. Each desktop is a lossless
16∶10 WebP rendered directly from the paths and gradients.

Use librsvg and ImageMagick with WebP support to rebuild the stills.
[The exporter](render) compares the decoded WebPs with their renders
pixel by pixel. It adds the [numbered labels](labels/) only to the
600 × 718 gallery crops. It also rebuilds the [wide gallery](../screenshots/wallpapers.webp).

```sh
.artwork/render
./sample --render
```

## Rebuild the intros

Run [`.artwork/render-intros`](render-intros) with Node.js, librsvg and
FFmpeg with libx264. To rebuild both the stills and the clips at once,
the original [`bash .artwork/print.sh`](print.sh) command still works.

The [animation script](intro.mjs) moves named groups in the original
drawings. The reflection stretches below Flight 14 as it climbs. The
six Raptor bells light in sequence. Each MP4 contains 150 silent frames
at 3840 × 2400 and 30 fps. The last 15 frames hold the finished drawing.
Omarchy matches each intro to its 8K WebP by filename.

## Starship family

[Dawn](https://github.com/starbayhq/starship-dawn) and
[Afterglow](https://github.com/starbayhq/starship-afterglow) use Fraunces
for titles, Instrument Sans for labels and JetBrains Mono Nerd Font for
the terminal. Both use the same 14 × 14 sunrise, with each theme’s own
background. Dawn frames its scenes at 16∶9 and Afterglow at 16∶10.

Run [`python3 .artwork/check-artwork.py`](check-artwork.py) from the repo
root to check the terminal against the picker, the SVG references,
the numbered covers, the lossless 8K stills and the two five-second clips.
This needs Python 3.11 or newer, ImageMagick and FFmpeg’s ffprobe.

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
ImageMagick and FFmpeg’s ffprobe. They compare the terminal sunrise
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

An earlier edition was tested in an offline Omarchy 4.6.3 virtual
machine. Dawn stayed active during installation. The trial cycled through
all four wallpapers, returned to Dawn, checked that Afterglow remembered
Raptor, then removed Afterglow while Dawn was active.
