// Geometry of the RIGHT wing as a function of spread (0 = folded, 1 = fully open).
// The left wing is the same drawing mirrored. Curves only: no straight "L" segments.

const lerp = (a, b, t) => a + (b - a) * t
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]
const add = (a, b) => [a[0] + b[0], a[1] + b[1]]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
const polar = (from, deg, len) => add(from, [Math.cos((deg * Math.PI) / 180) * len, Math.sin((deg * Math.PI) / 180) * len])
const p = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`
// vector of length `len` pointing from a to b, and the same turned 90°
const along = (a, b, len) => {
  const [dx, dy] = sub(b, a)
  const d = Math.hypot(dx, dy) || 1
  return [(dx / d) * len, (dy / d) * len]
}
const normal = (a, b, len) => {
  const [x, y] = along(a, b, len)
  return [-y, x]
}

// A curve with real thickness, `wa` wide at the start and `wb` at the end (SVG strokes can't taper).
function taperQ(a, c, b, wa, wb) {
  const na = normal(a, c, wa / 2)
  const nc = normal(a, b, (wa + wb) / 4)
  const nb = normal(c, b, wb / 2)
  return `M${p(add(a, na))}Q${p(add(c, nc))} ${p(add(b, nb))}Q${p(add(b, along(c, b, wb)))} ${p(sub(b, nb))}Q${p(sub(c, nc))} ${p(sub(a, na))}Q${p(sub(a, along(a, c, wa * 0.7)))} ${p(add(a, na))}Z`
}
function taperC(a, c1, c2, b, wa, wb) {
  const na = normal(a, c1, wa / 2)
  const n1 = normal(a, c2, (2 * wa + wb) / 6)
  const n2 = normal(c1, b, (wa + 2 * wb) / 6)
  const nb = normal(c2, b, wb / 2)
  return `M${p(add(a, na))}C${p(add(c1, n1))} ${p(add(c2, n2))} ${p(add(b, nb))}Q${p(add(b, along(c2, b, wb)))} ${p(sub(b, nb))}C${p(sub(c2, n2))} ${p(sub(c1, n1))} ${p(sub(a, na))}Q${p(sub(a, along(a, c1, wa * 0.7)))} ${p(add(a, na))}Z`
}

// points on a curve at position u (0..1)
const quad = (a, c, b, u) => mix(mix(a, c, u), mix(c, b, u), u)
const cubic = (a, c1, c2, b, u) => quad(mix(a, c1, u), mix(c1, c2, u), mix(c2, b, u), u)
// round joint, wound the same way as the tapered curves so overlaps don't punch holes
const disc = ([x, y], r) => `M${p([x - r, y])}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const ROOT = [24, 40]
const HIP = [44, 190]
// [folded, spread]
const ELBOW = [[120, -110], [188, -150]]
const WRIST = [[150, -255], [335, -262]]
const FINGERS = [
  { angle: [78, -22], len: [430, 430] },
  { angle: [88, 14], len: [405, 430] },
  { angle: [99, 49], len: [370, 440] },
  { angle: [110, 86], len: [320, 420] },
]

export function wingGeometry(t) {
  const e = mix(...ELBOW, t)
  const w = mix(...WRIST, t)
  const fingers = FINGERS.map((f) => {
    const angle = lerp(...f.angle, t)
    const len = lerp(...f.len, t)
    const tip = polar(w, angle, len)
    return { tip, bend: polar(mix(w, tip, 0.5), angle - 90, len * 0.11) }
  })

  // leading edge: shoulder → elbow → wrist, sharing one tangent at the elbow
  const tangent = (len) => along(ROOT, w, len)
  const upper = [add(mix(ROOT, e, 0.3), [-6, -30]), sub(e, tangent(88))]
  const fore = [add(e, tangent(64)), add(mix(e, w, 0.65), [0, -20])]
  const arm = `M${p(ROOT)}C${p(upper[0])} ${p(upper[1])} ${p(e)}C${p(fore[0])} ${p(fore[1])} ${p(w)}`

  const membranes = []
  const veins = []
  const glow = []
  const vein = (a, c, b, width) => {
    veins.push(taperQ(a, c, b, width, 0.2))
    glow.push(taperQ(a, c, b, width * 3.2, 0.4))
  }

  // scalloped panel between each pair of neighbouring fingers
  for (let i = 0; i < fingers.length - 1; i++) {
    const a = fingers[i]
    const b = fingers[i + 1]
    const c = mix(mix(a.tip, b.tip, 0.5), w, 0.3)
    membranes.push(`M${p(w)}Q${p(a.bend)} ${p(a.tip)}Q${p(c)} ${p(b.tip)}Q${p(b.bend)} ${p(w)}Z`)
    // veins sprout from the finger bones, not from the wrist, so the joint stays clean
    const edge = mix(w, quad(a.tip, c, b.tip, 0.5), 0.97)
    const from = quad(w, a.bend, a.tip, 0.2)
    const bend = mix(quad(w, a.bend, a.tip, 0.55), edge, 0.3)
    vein(from, bend, edge, 3.6)
    const fork = quad(from, bend, edge, 0.45)
    vein(fork, mix(fork, b.tip, 0.4), mix(w, quad(a.tip, c, b.tip, 0.78), 0.96), 2)
  }

  // Inner sail: last finger back to the hip. Its inner edge IS the shoulder bone (ROOT→HIP),
  // carrying straight on from the arm, so no membrane ever shows outside the bone.
  const last = fingers.at(-1)
  const sag = mix(mix(last.tip, HIP, 0.5), w, 0.22)
  const turn = add(ROOT, along(upper[0], ROOT, 48))
  const down = [HIP[0] - 14, 135]
  membranes.push(`${arm}Q${p(last.bend)} ${p(last.tip)}Q${p(sag)} ${p(HIP)}C${p(down)} ${p(turn)} ${p(ROOT)}Z`)

  // one vein branching off the upper arm, bowed the same way as the fingers
  const branch = quad(ROOT, upper[1], e, 0.8)
  const low = mix(branch, quad(last.tip, sag, HIP, 0.3), 0.93)
  vein(branch, add(mix(branch, low, 0.5), [22, -16]), low, 4.5)
  veins.push(taperC(ROOT, turn, down, HIP, 7, 0.2))
  glow.push(taperC(ROOT, turn, down, HIP, 21, 0.4))

  // glowing spine: widest at the shoulder, a hair at the finger tips
  for (const [scale, out] of [[1, veins], [3, glow]]) {
    out.push(taperC(ROOT, ...upper, e, 7 * scale, 5 * scale))
    out.push(taperC(e, ...fore, w, 5 * scale, 3.8 * scale))
    for (const f of fingers) out.push(taperQ(w, f.bend, f.tip, 3.8 * scale, 0.3))
  }

  const bones = [
    taperC(ROOT, ...upper, e, 22, 22),
    taperC(ROOT, turn, down, HIP, 22, 4), // lower edge of the wing
    taperC(e, ...fore, w, 22, 17),
    ...fingers.map((f) => taperQ(w, f.bend, f.tip, 15, 0.5)),
    taperQ(w, add(w, [2, -50]), add(w, [38, -62]), 17, 0.5), // thumb claw
    taperQ(e, add(e, [-6, -30]), add(e, [-34, -38]), 13, 0.5), // elbow spur
  ]

  // faint round knuckles behind the claws; no solid dot where the veins meet
  const knuckles = disc(w, 9) + disc(e, 8)

  return { membranes, veins: veins.join(''), glow: glow.join('') + disc(w, 11) + disc(e, 9), bones: bones.join(''), knuckles, tips: fingers.map((f) => f.tip) }
}
