// Render five seconds of PNGs at 30 fps. Keep the last half-second identical
// to the wallpaper, including every edge, for a seamless handoff to Omarchy.
import { execFileSync } from "node:child_process"
import { once } from "node:events"
import { readFileSync } from "node:fs"

const source = readFileSync(process.argv[2], "utf8")
const isLaunch = source.includes('id="ascent"')
const fps = 30
const hold = 4.5 * fps

function ease(t, start, end) {
  const x = Math.max(0, Math.min(1, (t - start) / (end - start)))
  return x * x * (3 - 2 * x)
}

function scaleAbout(x, y, sx, sy = sx) {
  return `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`
}

// Only animate the named, untransformed groups. All positions are in the
// local SVG viewBox so the motion stays registered at any export resolution.
function pose(svg, id, transform, opacity = 1) {
  const group = `id="${id}"`
  if (!svg.includes(group)) throw new Error(`Missing SVG group ${id}`)
  return svg.replace(group, `${group} transform="${transform}" opacity="${opacity}"`)
}

function launch(t) {
  const lift = ease(t, .16, 4.42)
  const fire = ease(t, 0, .62)
  const settle = 1 - ease(t, 3.2, 4.48)
  const pulse = settle * (.55 * Math.sin(12 * t) + .45 * Math.sin(21 * t))
  const drop = 138 * (1 - lift)

  // The tail moves, the lower end of the plume stays in the steam.
  let frame = pose(source, "ascent", `translate(0 ${drop})`)
  frame = pose(frame, "exhaust", scaleAbout(0, 375, .52 + .48 * fire + .095 * pulse, 1 - drop / 168))
  frame = pose(frame, "hot-core", scaleAbout(0, 293, 1 + .38 * pulse, 1 + .12 * pulse), .92 + .08 * lift + .08 * pulse)

  // Low steam rolls outward first. The two banks catch the light later.
  const cloud = ease(t, .05, 3.58)
  const spread = ease(t, .3, 4.38)
  frame = pose(frame, "cloud", scaleAbout(1064, 459, .38 + .62 * cloud, .44 + .56 * cloud + .09 * fire * settle))
  frame = pose(frame, "drift", scaleAbout(1064, 459, .87 + .13 * spread, .59 + .41 * spread))

  // Short glints slip across the longer reflection as the lake lights up.
  const wash = ease(t, .1, 3.52)
  frame = pose(frame, "afterlight", scaleAbout(1064, 459, .72 + .28 * wash, .34 + .66 * wash), .29 + .71 * wash)
  frame = pose(frame, "reflection", scaleAbout(1064, 459, .76 + .24 * wash, .52 + .48 * wash), .31 + .69 * wash)
  const ripple = settle * Math.sin(5.1 * t)
  frame = pose(frame, "glitter", `translate(${6 * ripple} 0) ` + scaleAbout(1064, 459, 1, .34 + .66 * wash + .014 * ripple), .16 + .84 * wash)
  frame = pose(frame, "near-firs", scaleAbout(1064, 774, 1.055 - .055 * spread))

  // Follow the quadratic orbit in the drawing to its original gold marker.
  const u = .415 + .24 * ease(t, 0, 4.45)
  const dx = u - .655
  return pose(frame, "waypoint", `translate(${dx * (1206 - 246 * (u + .655))} ${dx * (-194 - 360 * (u + .655))})`)
}

function raptor(t) {
  const coast = 1 - ease(t, 0, 4.46)
  const turn = 1 - ease(t, .07, 4.31)
  let frame = pose(source, "approach", `translate(${139 * coast} ${41 * coast}) ` +
    `rotate(${-12 * turn} 1335 481) ` + scaleAbout(1335, 481, 1 - .10 * coast))
  frame = pose(frame, "limb", scaleAbout(0, 1000, 1 - .13 * coast))
  frame = pose(frame, "rim-light", `rotate(${-33 * coast})`, 1 - .78 * coast)

  // Stagger the three small bells, followed by the three vacuum bells.
  // Give each chamber a brief flare, then cool to its printed diameter.
  const ignition = [1.46, 1.09, 1.86, .64, .18, .4]
  for (const [i, start] of ignition.entries()) {
    const age = t - start
    const burn = ease(age, 0, .54)
    const flash = ease(age, .22, .54) * (1 - ease(age, .54, 1.25))
    const pulse = burn * (1 - ease(t, 2.95, 4.44)) * Math.sin(13 * age)
    const radius = .07 + .93 * burn + .23 * flash + .036 * pulse
    frame = pose(frame, `burn-${i}`, scaleAbout(0, 30, radius), ease(age, 0, .32))
  }
  return frame
}

let held
for (let frame = 0; frame < 5 * fps; frame++) {
  const t = frame / fps
  const svg = frame >= hold ? source : isLaunch ? launch(t) : raptor(t)
  const png = held ?? execFileSync("rsvg-convert", ["-w", "3840", "-h", "2400"], {
    input: svg,
    maxBuffer: 16 * 1024 * 1024,
  })
  if (frame === hold) held = png
  if (!process.stdout.write(png)) await once(process.stdout, "drain")
}
