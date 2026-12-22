// `npm run check` — catches the mistakes easiest to make while editing config.js
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { characters, continents, elements, footer, hero, lore, volume } from './src/config.js'
import { wingGeometry } from './src/wing.js'

const images = [hero.image, volume.cover, ...lore.map((l) => l.image), ...characters.map((c) => c.image)]
for (const path of images.filter(Boolean)) assert(existsSync(`public/${path}`), `missing image: public/${path}`)

const links = [...volume.editions.map((e) => e.link), ...footer.socials.map((s) => s.link), footer.signupEndpoint]
for (const link of links.filter(Boolean)) assert(link.startsWith('https://'), `link must start with https:// : ${link}`)

for (const list of [characters, continents, elements]) assert.equal(new Set(list.map((x) => x.id)).size, list.length, 'duplicate id')
assert.equal(continents.length, 6)
assert.equal(continents[0].id, 'orbinus', 'Orbinus must be first (map centre)')

for (const t of [0, 0.5, 1]) {
  const g = wingGeometry(t)
  assert.equal(g.membranes.length, 4)
  assert(!JSON.stringify(g).includes('NaN'))
  assert(!/L/.test([g.membranes, g.veins, g.glow, g.bones].join()), 'wing must be all curves')
}
const reach = (t) => Math.max(...wingGeometry(t).tips.map(([x]) => x))
assert(reach(1) > reach(0) * 2, 'wing should open wider than it folds')

console.log('config and wing geometry OK')
