"""Render Afterglow's VS Code theme without modifying the active desktop."""

import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import tomllib

root = Path(__file__).resolve().parents[1]
source = (root / "colors.toml").read_text()
palette = tomllib.loads(source)

# Use the stock templates, even when the author has personal overrides.
with TemporaryDirectory() as home:
    stage = Path(home) / ".local/state/omarchy/current/next-theme"
    stage.mkdir(parents=True)
    (stage / "colors.toml").write_text(source)
    subprocess.run(
        ["omarchy-theme-set-templates"],
        env={"HOME": home, "PATH": "/usr/share/omarchy/bin:/usr/bin", "OMARCHY_PATH": "/usr/share/omarchy"},
        check=True,
    )
    theme = json.loads((stage / "vscode-theme.json").read_text())

# Omarchy uses the comment color as a button fill too. Put light labels on
# pine, with a lighter jade on hover. Comments keep their own shade of sage.
colors = theme["colors"]
for name in (
    "button.secondaryBackground",
    "extensionButton.background",
    "commandCenter.activeBackground",
    "toolbar.activeBackground",
    "inputOption.hoverBackground",
    "statusBarItem.activeBackground",
    "statusBarItem.compactHoverBackground",
    "notebook.cellStatusBarItemHoverBackground",
    "welcomePage.progress.background",
):
    colors[name] = palette["selection"]

for name in ("button.secondaryForeground", "extensionButton.foreground"):
    colors[name] = palette["light_foreground"]

for name in ("button.secondaryHoverBackground", "extensionButton.hoverBackground",
             "terminal.selectionBackground", "editor.selectionBackground"):
    colors[name] = palette["selection_background"]

# Keep dark text on opaque highlights when the pointer crosses a bright control.
for name in ("button.hoverBackground", "extensionButton.prominentHoverBackground",
             "statusBarItem.prominentHoverBackground", "statusBarItem.remoteHoverBackground"):
    colors[name] = palette["bright_green"]
colors["statusBarItem.errorHoverBackground"] = palette["bright_red"]
colors["statusBarItem.warningHoverBackground"] = palette["bright_yellow"]

(root / "vscode-theme.json").write_text(json.dumps(theme, indent=2, ensure_ascii=False) + "\n")
