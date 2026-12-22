/*
 * EVERYTHING YOU'LL WANT TO EDIT LIVES HERE: copy, links, prices, bios, images.
 *
 * Images: drop the file into  website/public/art/  and set the path, e.g. "art/cover.jpg".
 * Leave a path as "" to keep the styled placeholder frame.
 *
 * Checkout links: paste a full https:// Gumroad / Stripe / Lemon Squeezy URL.
 * Leave "" and the button says the link is coming soon (it never fakes a purchase).
 */

export const site = {
  title: 'Dragonic Reincarnation',
  romaji: 'Ryuu Tensei',
  kanji: '竜転生',
  author: 'Zedi Atsura',
  tagline: 'In this life, I will grow stronger, and protect those I love.',
}

export const nav = [
  { label: 'Story', href: '#story' },
  { label: 'World', href: '#world' },
  { label: 'Characters', href: '#characters' },
  { label: 'Vol. 1', href: '#volume-1' },
]

// Element toggle: glow colour of the wing veins, mana particles and dragon eye.
export const elements = [
  { id: 'fire', label: 'Fire', color: '#F28A33' },
  { id: 'water', label: 'Water', color: '#2795D9' },
  { id: 'wind', label: 'Wind', color: '#52CF86' },
  { id: 'earth', label: 'Earth', color: '#A9744A' },
  { id: 'lightning', label: 'Lightning', color: '#FFDD33' },
]

export const hero = {
  headline: ['Reborn in', 'Ash & Scale'],
  // Raynar winged silhouette, transparent PNG. "" = a soft halo behind the eye.
  image: '',
}

export const awakening = {
  seconds: 3031200,
  line: 'He counted every second in the dark. Then the world broke open.',
}

export const statement = {
  lines: ['No stats.', 'No shortcuts.', 'Just consequence.'],
  pitch:
    'Dragonic Reincarnation is a reincarnation fantasy with the game menus torn out. Power is earned, choices leave marks, and the world keeps moving whether you are ready or not.',
  points: [
    { title: 'Real training', text: 'Skill comes from repetition, bruises and teachers. Nothing is unlocked by a level-up.' },
    { title: 'Living cultures', text: 'Villagers, nobles and bloodlines with their own customs, manners and grudges.' },
    { title: 'Scarred characters', text: 'People who carry their pasts with them, including the one who has lived twice.' },
    { title: 'Vast landscapes', text: 'From the starter village of Aronas to Orbinus, the heart of the world.' },
  ],
}

export const lore = [
  { title: 'A Blind Journey', text: 'Waking in silence, counting the days until light floods in.', image: '' },
  { title: 'Magic', text: 'A world full of magic. It hangs in the very air, waiting for someone who knows how to reach for it.', image: '' },
  { title: 'A Whole World to Explore', text: 'From the waterfall cliffs of Aronas to places no villager has ever seen, there is always another horizon.', image: '' },
]

export const characters = [
  { id: 'ray', name: 'Raynar Leonas', tab: 'Ray', role: 'Reincarnated draco-human', text: 'Golden eyes, hidden horns, driven by past regret and a vow to protect his family.', image: '' },
  { id: 'parents', name: 'Xavier & Zephyra', tab: 'Xavier & Zephyra', role: 'Father and mother', text: 'A quiet, sword-trained father with secrets he shouldn’t have, and a fiercely energetic mother who refused to let Ray go.', image: '' },
  { id: 'teko', name: 'Teko Ednar', tab: 'Teko', role: 'Village boy', text: 'Unnatural strength, a wooden sword, and a sharp mind.', image: '' },
  { id: 'elina', name: 'Elina Aronas', tab: 'Elina', role: 'Noble’s daughter', text: 'A love for magic, food, and breaking etiquette.', image: '' },
  { id: 'yuna', name: 'Yuna Leonas', tab: 'Yuna', role: 'Younger sister', text: 'Raynar’s sharp-tongued, fiercely stubborn younger sister.', image: '' },
  { id: 'locked', name: '???', tab: '???', role: 'Sealed record', text: 'A royal presence from the demon side of the world.', image: '', locked: true },
]

// Five points of the star around Orbinus. x / y are positions inside a 600×600 map.
export const continents = [
  { id: 'orbinus', name: 'Orbinus', x: 300, y: 300, charted: true, note: 'The continent at the heart of the world.', mana: 'Details sealed for now.', beast: 'Unknown.' },
  // listed clockwise from the top (the star lines rely on this order)
  { id: 'c1', x: 300, y: 70 },
  { id: 'c2', x: 519, y: 229 },
  { id: 'c3', x: 435, y: 486 },
  { id: 'c4', x: 165, y: 486 },
  { id: 'dragon', name: 'Dragon Continent', x: 81, y: 229, charted: true, note: 'Its name is about all the maps agree on.', mana: 'Unrecorded.', beast: 'A mystery for later volumes.' },
]

export const volume = {
  label: 'Volume 1',
  blurb: 'A shell in the dark. A second life. A boy with horns he has to hide, in a world that has not decided what he is.',
  cover: '',
  editions: [
    { name: 'Digital', format: 'EPUB + PDF', price: '$X.XX', perks: ['Volume 1, full text', 'Read on any device'], link: '', cta: 'Buy' },
    { name: 'Deluxe Illustrated', format: 'Digital', price: '$XX.XX', perks: ['Everything in Digital', 'Illustrated edition', 'Bonus content (to be announced)'], link: '', cta: 'Buy', featured: true },
    { name: 'Print', format: 'Pre-order', price: '$XX.XX', perks: ['Physical paperback', 'Ship date to be announced'], link: '', cta: 'Pre-order' },
  ],
}

// Sample reader. Replace with your real prologue: one string per paragraph.
// Start a paragraph with "> " to show it as an italic inner thought, "***" for a scene break.
export const prologue = {
  title: 'Prologue',
  notice: 'Placeholder text. The real prologue goes here.',
  paragraphs: [
    'This is a sample page, set the way your chapter will read: short paragraphs, generous spacing, and a narrow measure that is easy on the eyes late at night.',
    'Dark.',
    'Not the dark of a room with the lights off. The kind with no edges.',
    '> One. Two. Three.',
    '“Can anyone hear me?”',
    'No answer came. There was only the slow count, and the patient work of not losing his place in it.',
    '***',
    'Replace these lines in config.js with your own prologue. Dialogue, inner thoughts and scene breaks are already styled for you.',
  ],
}

export const footer = {
  pitch: 'Be notified when Volume 1 launches and new chapters drop.',
  // A form endpoint that accepts a POSTed "email" field (Formspree, etc.). "" = not connected yet.
  signupEndpoint: '',
  socials: [
    { label: 'X / Twitter', link: '' },
    { label: 'Discord', link: '' },
    { label: 'Royal Road', link: '' },
    { label: 'Instagram', link: '' },
  ],
}
