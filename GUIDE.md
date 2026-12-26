# Making Starship Afterglow yours

[Install Afterglow](README.md#installation) · [Open the palette](colors.toml) · [Drawings and intros](.artwork/README.md)

Run [`./sample`](sample) from the checkout in a true-color terminal.
Look for the two streaks of light under the sun. You can count six
blocks in the first reflection and two in the second, just as in the
[picker illustration](preview.png). The sunrise keeps all six colors
from Dawn and Deck. The sky behind it turns pine black.

## Three greens for three jobs

The three green swatches beside the sunrise come from [Afterglow’s
palette](colors.toml), even if another theme is active. The commands
below ask your current terminal for colors by number. Try them in Dawn,
switch to Afterglow and run them again.

```sh
printf '\033[31m- T-00:10   Ready for ignition\033[0m\n'
printf '\033[32m+ T+00:01   Liftoff\033[0m\n\033[92m❯\033[0m\n'
```

The second command asks for ordinary green (`32`) and then bright green
(`92`). In Afterglow, the new line in the log is moss and the arrow is
spring green. The signs tell you which line changed even without color.

The third green is easier to spot outside the terminal. Open a project in
T3 Code and focus the input. That outline uses `accent`. In Dawn it’s
apricot. In Afterglow it’s lichen.

| Role in Omarchy | [Dawn](https://github.com/starbayhq/starship-dawn/blob/main/colors.toml) | [Afterglow](colors.toml) |
| --- | --- | --- |
| Terminal background | `#1E282B` | `#0D110E` |
| Body text | `#E2DAC1` | `#B5C3A8` |
| Green | `#A7C489` | `#8FB874` |
| Accent | `#FFAB73` | `#A4CC88` |
| Bright green | `#C0DF9E` | `#B5E294` |

## Two greens for a selection

Read the same line four times. The first two lines use the same letters
in the same color. The third shows what happens when you select the line
in Ghostty. The last uses the two colors btop gives a selected process.

![Sage on pine black has 10.27 to 1 contrast. On jade it has 4.75 to 1. Cream on jade reaches 7.88 to 1, and lichen on deep green reaches 6.48 to 1.](assets/selection.svg)

A contrast ratio compares the brightness of the letters with the surface
behind them. A larger number means a bigger difference. Omarchy gives
the theme two ways to set that surface.

- **Selected text** uses `selection_background`. Ghostty changes the letters
  to `selection_foreground` too. Some apps keep the original lettering, so
  it helps to check the second line as well as the third.
- **A selected row** in btop uses `selection` behind the accent. With this
  deeper green, you can follow one process as the numbers change.

A similar detail matters in VS Code. Omarchy’s template uses `muted` for
both comments and the fill of a secondary button. A color light enough
to read as a comment leaves little contrast under a light button label.
Afterglow’s [VS Code colors](vscode-theme.json) keep the comments legible
and put the button label on deep green. Its contrast is 8.03∶1 at rest and
6.00∶1 on hover.

## Your first edit

Try a small change in a disposable copy. The commands below work from
the repository root on Omarchy. They leave your installed themes alone.

```sh
trial=$(mktemp -d)
./install --archive > "$trial/theme.tar.gz" &&
  tar -xzf "$trial/theme.tar.gz" -C "$trial"
theme="$trial/starship-afterglow"
omarchy agent look theme "$theme" --out "$trial/before.png"
```

Open `"$theme/colors.toml"` and change just the accent from lichen to
the apricot in Dawn.

```toml
accent = "#ffab73"
```

```sh
omarchy agent look theme "$theme" --out "$trial/after.png"
```

Compare the two printed image paths. Look at the active workspace number
and the color beside *accent*. The green in the terminal’s added line
stayed put. It comes from `green`, a separate setting.

The preview command draws a sample desktop. On a running desktop,
Hyprland gets its own list of colors from `hyprland_active_border`.
Afterglow’s five stops run from spring green through lichen, moss and
rose to apricot. The last two digits of each `rgba` value control opacity.

## Keep an edit

For a version you can maintain, edit the palette in a working checkout.
From its root, rebuild the editor colors and illustrations, then check
the result. The [artwork notes](.artwork/README.md) list the tools.

```sh
python3 .artwork/vscode.py
python3 .artwork/palette.py
./sample --render
./check
```

The [installer](install) copies files. It leaves an existing installation
alone. To keep your version alongside the original, unpack it under a
fresh name. Run the following block once from your checkout. The final
command switches your desktop to **My Afterglow**.

```sh
(
  set -eu
  themes="$HOME/.config/omarchy/themes"
  mkdir -p "$themes"
  work=$(mktemp -d "${themes%/*}/.my-afterglow.XXXXXXXX")
  trap 'rm -rf -- "$work"' EXIT
  ./install --archive > "$work/theme.tar.gz"
  tar -xzf "$work/theme.tar.gz" -C "$work"
  mv -T --update=none-fail "$work/starship-afterglow" "$themes/my-afterglow"
  omarchy theme set my-afterglow
)
```

Return to **Starship Afterglow** with **Super+Ctrl+T**. If you no longer
want the second copy, `omarchy theme remove my-afterglow` deletes it.
Save any edits you made inside that folder first.

[Back to the theme](README.md) · [Make a wallpaper](.artwork/README.md)
