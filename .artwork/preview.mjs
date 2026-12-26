import { readFileSync, writeFileSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"

// Use the same TOML parser as the other artwork tools. A missing color should
// stop the render instead of becoming an invisible SVG fill.
process.chdir(fileURLToPath(new URL("..", import.meta.url)))
const colors = JSON.parse(
  execFileSync("python3", ["-c", "import json, sys, tomllib; json.dump(tomllib.load(sys.stdin.buffer), sys.stdout)"], {
    input: readFileSync("colors.toml"),
  }),
)
function get(key) {
  if (key === "url(#border)") return key
  if (!/^#[0-9a-f]{6}$/i.test(colors[key])) throw new Error("Check " + key + " in colors.toml")
  return colors[key]
}
const output = []
const rect = (x, y, w, h, fill) =>
  output.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${get(fill)}"/>`)
const label = (x, y, text, color = "foreground", size = 28) =>
  output.push(`<text x="${x}" y="${y}" font-size="${size}" fill="${get(color)}">${text}</text>`)

const logo = (x, y, size) => {
  const rows = readFileSync("/usr/share/omarchy/icon.txt", "utf8").trimEnd().split("\n")
  rows.forEach((r, i) => {
    if (i % 2 === 0)
      for (const m of r.matchAll(/█+/g))
        rect(
          (m.index * size) / 54 + x,
          y + ((i / 2) * size) / 13,
          (m[0].length * size) / 54,
          size / 13 + 0.25,
          "accent",
        )
  })
}
const prompt = (y, cmd) => {
  label(110, y, "~/afterglow", "cyan")
  label(318, y, "❯", "bright_green")
  if (cmd) label(356, y, cmd)
  else rect(356, y - 25, 15, 31, "bright_foreground")
}
const bg = execFileSync(
  "magick",
  ["backgrounds/01-flight-14-at-dawn.webp", "-resize", "1920x1200", "-depth", "8", "png:-"],
  { maxBuffer: 12000000 },
).toString("base64")
const border = colors.hyprland_active_border
const stops = [...border.matchAll(/rgba\((\w{6})/g)]
  .map(([, color], i, all) => `<stop offset="${i / (all.length - 1)}" stop-color="#${color}"/>`)
  .join("")
output.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="1920" height="1080" font-family="JetBrainsMono Nerd Font,monospace">
  <defs><linearGradient id="border" x2="0" y2="1">${stops}</linearGradient></defs>
  <image width="1920" height="1200" y="-80" xlink:href="data:image/png;base64,${bg}"/>`)

// Workspace bar
rect(0, 0, 1920, 48, "background")
logo(23, 12, 24)
rect(74, 10, 28, 28, "accent")
for (let i = 0; i < 5; i++)
  label(81 + 44 * i, 32, String(i + 1), i ? "foreground" : "background", 22)
label(875, 32, "Friday  05:42", "foreground", 22)
output.push(`<g fill="none" stroke="${colors.foreground}" stroke-width="3.2" stroke-linecap="round">
  <path d="M1671 19q16 -15 32 0M1677 25q10 -10 20 0M1684 31q3 -3 6 0M1734 20h6l9 -7v22l-9 -7h-6z M1756 19q4 5 0 10M1761 14q9 10 0 20"/>
  <rect x="1795" y="14" width="33" height="19" rx="3"/><path d="M1833 21v6"/>
</g>`)
rect(1799, 18, 21, 11, "foreground")
label(1850, 32, "84%", "foreground", 22)

// Terminal and launch log
rect(66, 210, 720, 630, "url(#border)")
rect(70, 214, 712, 622, "background")
prompt(275, "fastfetch")
logo(110, 315, 195)
;["OS", "Desktop", "Terminal", "Theme"].forEach((s, i) => {
  label(340, 334 + i * 37, s, "bright_green", 25)
  label(
    474,
    334 + i * 37,
    ["Omarchy", "Hyprland", "Ghostty", "Starship Afterglow"][i],
    "foreground",
    25,
  )
})
;["red", "green", "yellow", "blue", "magenta", "cyan", "foreground"].forEach((c, i) => {
  rect(341 + 54 * i, 469, 49, 18, c)
  rect(341 + 54 * i, 488, 49, 18, "bright_" + c)
})
prompt(581, "git diff -- flight.log")
label(110, 627, "@@ -1 +1 @@", "blue")
label(110, 672, "- T-00:10   Ready for ignition", "red")
label(110, 717, "+ T+00:01   Liftoff", "green")
prompt(791)
output.push("</svg>")
writeFileSync(
  "preview.png",
  execFileSync("rsvg-convert", [], { input: output.join("\n"), maxBuffer: 12000000 }),
)
