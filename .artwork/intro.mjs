// Render from the same SVG as the wallpaper. Both sequences come to rest
// before the final frame so the handoff to the still is invisible.
import { execFileSync } from "node:child_process"
import { once } from "node:events"
import { readFileSync } from "node:fs"

const source = readFileSync(process.argv[2], "utf8")
const isLaunch = source.includes('id="ascent"')

function ease(t) {
  t = Math.max(0, Math.min(1, t))
  return t * t * (3 - 2 * t)
}

function scaleAbout(x, y, sx, sy) {
  return `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`
}

function position(svg, id, transform) {
  const group = `<g id="${id}"`
  if (!svg.includes(group)) throw new Error(`Missing SVG group ${id}`)
  return svg.replace(group, `${group} transform="${transform}"`)
}

function launch(t) {
  // Keep the flame at the engine bells as they rise from the cloud.
  const lift = ease(t)
  const remaining = 1 - lift
  const bloom = ease(t / 0.8) + 0.028 * Math.sin(Math.PI * t)
  let frame = position(source, "ascent", `translate(0 ${112 * remaining})`)
  frame = position(frame, "exhaust", scaleAbout(0, 375, 1, 1 - remaining * 112 / 168))
  frame = position(frame, "cloud", scaleAbout(1064, 459, 0.56 + 0.44 * bloom, 0.52 + 0.48 * bloom))
  frame = position(frame, "reflection", scaleAbout(1064, 459, 0.78 + 0.22 * lift, 0.55 + 0.45 * lift))
  return frame.replace('id="reflection"', `id="reflection" opacity="${0.42 + 0.58 * lift}"`)
}

function raptor(t) {
  // The engine throats brighten while the cluster coasts into the light.
  const p = ease(t)
  const angle = -19 - 6 * (1 - p)
  const burn = ease(t / 0.7) + 0.05 * Math.sin(Math.PI * t)
  const scene = source.replace("rotate(-19)", `rotate(${angle})`)
  return position(scene, "throat", scaleAbout(0, 30, burn, burn))
    .replace('id="throat"', `id="throat" opacity="${ease(t / 0.6)}"`)
}

let held
for (let frame = 0; frame < 120; frame++) {
  const t = Math.min(1, frame / 108)
  const svg = t === 1 ? source : isLaunch ? launch(t) : raptor(t)
  const png = held ?? execFileSync("rsvg-convert", ["-w", "3456", "-h", "2160"], {
    input: svg,
    maxBuffer: 8 * 1024 * 1024,
  })
  if (t === 1) held = png
  if (!process.stdout.write(png)) await once(process.stdout, "drain")
}
