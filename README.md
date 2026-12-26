<h1 align="center">
  <img src="branding/cover.svg" width="100%" alt="Starship Afterglow for Deck. A dark theme for Omarchy. A crescent moon hangs beside six engine bells lit in rose and apricot.">
</h1>

<p align="center">
  <strong>An alternate theme for <a href="https://deck.starbayhq.com/">Starbay Deck</a></strong>
</p>

<p align="center">
  <a href="#installation">Install</a> &nbsp; ✦ &nbsp;
  <a href="#wallpapers">Wallpapers</a> &nbsp; ✦ &nbsp;
  <a href="#the-palette">Palette</a> &nbsp; ✦ &nbsp;
  <a href="GUIDE.md">Make it yours</a> &nbsp; ✦ &nbsp;
  <a href="#credits-and-license">Credits</a>
</p>

**Starship Afterglow for Deck** is a dark theme for [Omarchy](https://omarchy.org/).
Open a terminal on the left and you can still see the launch across the lake.
The sky is green, the clouds are turning pink and the engine light reaches
all the way to your side of the water.

[![A terminal shows a sunrise made of colored blocks, Afterglow’s palette and a flight log in coral and moss green. A rocket rises over the lake to the right.](preview.png)](preview.png)

<p align="center">
  <sub>Omarchy’s theme picker shows this illustration. The first wallpaper is <a href="backgrounds/01-flight-14-at-dawn.webp">Flight 14 at Dawn</a>.</sub>
</p>

Deck starts with [**Starship Dawn**](https://github.com/starbayhq/starship-dawn).
Afterglow keeps Dawn’s rose and apricot along the edge of the window.
The ink goes almost black, the lettering turns sage and the top edge
lights up green. Both themes can live in your picker.

## Installation

From a terminal on Omarchy, add Afterglow to the picker. You can use it
with or without Deck.

```sh
git clone https://github.com/starbayhq/starship-afterglow.git &&
  cd starship-afterglow &&
  ./install
```

The [installer](install) copies the colors, picker illustration, wallpapers
and notices into `~/.config/omarchy/themes/starship-afterglow`. It leaves your
current theme active and refuses to replace an existing folder or link.
From a checkout, `./install --preview` prints the path to the illustration
without installing anything.

To try the colors before switching, run [`./sample`](sample) from the
checkout in a true-color terminal. It prints the sunrise, swatches and
flight log shown above without changing your settings.

If your Deck checkout includes `./tools/sunrise.sh`, run it from Deck
to preview the same sunrise as an optional Bash greeting in Dawn’s colors.

Press **Super+Ctrl+T** and choose **Starship Afterglow**, or run

```sh
omarchy theme set starship-afterglow
```

To go back, pick your previous theme. If you use Deck’s default, run
`omarchy theme set starship-dawn`. Omarchy remembers the wallpaper you
last used in each theme.

<details>
<summary>Install and switch in one step with Omarchy</summary>

Use this shortcut only for a fresh installation. Omarchy’s installer
**replaces an existing Afterglow directory** and immediately switches
themes. Keep any local edits safe before using it.

```sh
omarchy theme install https://github.com/starbayhq/starship-afterglow
```

</details>

<details>
<summary>Add a Git checkout with Deck</summary>

For a Git-managed copy, clone Afterglow and skip `./install`. From your
Deck checkout, pass the absolute path of the Afterglow repository to [Deck’s theme helper](https://github.com/starbayhq/deck/blob/main/themes/add.sh).
For example, if the two checkouts are side by side, run

```sh
./themes/add.sh "$(realpath ../starship-afterglow)" --json
./themes/add.sh "$(realpath ../starship-afterglow)" --apply
```

The first command shows the plan. The second adds the committed files to
the picker. It keeps your current theme active. The local checkout is the
source for future updates, so keep it in place.

</details>

<details>
<summary>Update, switch back or remove Afterglow</summary>

If you installed a Git checkout, `omarchy theme update` updates all your
Git themes. A local clone gets changes from its local source. To load
new colors while Afterglow is active, run `omarchy theme refresh`.

The copy made by `./install` stands on its own. For a new version, first
switch to another theme and save any changes you made in the installed
folder. Run `omarchy theme remove starship-afterglow` to delete that
folder, then run `./install` from the new checkout. To remove Afterglow
for good, leave out the last step.

</details>

## The palette

Look at the change in the [terminal](preview.png). The word
*Liftoff* is moss green. The little arrow waiting for your next command
is brighter. Between those two greens sits lichen, the color of a
focused input in T3 Code.

![Six circles from the engine bells show moss #8FB874, lichen #A4CC88, spring green #B5E294, rose #E7A0AF, apricot #FFAB73 and cream #FFF1D8.](assets/palette.svg)

| Color | Hex | Where to see it |
| --- | --- | --- |
| Pine black | `#0D110E` | Behind the text in your terminal |
| Sage | `#B5C3A8` | The command you type |
| Moss | `#8FB874` | Added lines in Git and strings in VS Code |
| Lichen | `#A4CC88` | The selected process in btop |
| Spring green | `#B5E294` | The top edge of the focused window |
| Coral | `#ED8372` | Deleted lines in Git |
| Rose | `#E7A0AF` | Keywords in VS Code |
| Apricot | `#FFAB73` | Numbers in VS Code and the bottom edge of the window |
| Cream | `#FFF1D8` | Selected text in Ghostty |

[Open the palette](colors.toml) · [See why a selection needs two greens](GUIDE.md#two-greens-for-a-selection) · [Try a first edit](GUIDE.md#your-first-edit)

## Wallpapers

The launch appears three times. First you see it from across the lake,
then from the edge of a tidal channel. In the last picture, look in the
astronaut’s visor.

Open a print for the **8K lossless WebP** (7680 × 4800). The four
[editable SVGs](.artwork/README.md) keep the original 16∶10 framing.

<p align="center">
  <a href="backgrounds/01-flight-14-at-dawn.webp"><img src="assets/prints/01-flight-14-at-dawn.webp" width="24%" alt="01 · Flight 14 at Dawn. A rocket clears the firs above a lake at first light."></a>
  <a href="backgrounds/02-raptor.webp"><img src="assets/prints/02-raptor.webp" width="24%" alt="02 · Raptor. Six rose and apricot engine bells beside a crescent moon."></a>
  <a href="backgrounds/03-green-hour.webp"><img src="assets/prints/03-green-hour.webp" width="24%" alt="03 · Green Hour. Steam curls around the tower above a tidal channel."></a>
  <a href="backgrounds/04-afterimage.webp"><img src="assets/prints/04-afterimage.webp" width="24%" alt="04 · Afterimage. An astronaut’s visor reflects the launch."></a>
</p>

Watch [Flight 14 at Dawn](backgrounds/intros/01-flight-14-at-dawn.mp4)
lift off above the pines or see the six engines of
[Raptor](backgrounds/intros/02-raptor.mp4) ignite in sequence. Each
silent intro plays once for five seconds at 3840 × 2400. Omarchy then
shows the original 8K still. Green Hour and Afterimage stay still.

Press **Super+Ctrl+Space** to choose a wallpaper or run
`omarchy theme bg next` to cycle through them. To skip intros across
Omarchy, use `omarchy theme bg intro disable`. Turn them back on with
`omarchy theme bg intro enable`.

[See all four landscapes together](screenshots/wallpapers.webp)

## Part of Starbay

[**Starbay Deck**](https://deck.starbayhq.com/) is a personal Linux
workstation built on Omarchy. Starship Dawn is its default theme.
Starship Afterglow is an option you can add separately.

[Starbay](https://www.starbayhq.com/) is also home to
[**Outpost**](https://outpost.starbayhq.com/), your always-on server,
[**Pilot**](https://pilot.starbayhq.com/), your AI agent, and
[**Logbook**](https://logbook.starbayhq.com/), your notebook.

## Credits and license

Starship Afterglow by [Arpit Jalan](https://github.com/arpitjalan).
Built for [Omarchy](https://github.com/omacom/omarchy), with colors inspired
by [Starship](https://github.com/omacom/omarchy/tree/v4.6.3/themes/starship),
[Starship Dawn](https://github.com/starbayhq/starship-dawn) and Daniel Kunk’s
[Black Moss](https://github.com/dankunk/omarchy-black-moss-theme).

**Only the colors and wallpapers are available under the [MIT License](LICENSE).**
The wallpaper grant includes the four SVG sources, their WebP images and both
intros. Branding, names, logos, the cover, previews, documentation, scripts
and tests are outside that license. [Credits and third-party notices](NOTICE.md)

[Back to installation ↑](#installation) · [Explore the theme →](GUIDE.md)
