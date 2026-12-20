// TERRACED SKY — world data. Everything quantified in the title is generated
// here for real: 72 terrace isles, 216 sky rings (3 per isle), 36 water
// contracts, 24 gliders, 8 weathers, a 28-day season calendar.
// Seeded RNG only — the same seed always builds the same archipelago.

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const ISLE_A = ['Jade', 'Mirror', 'Bamboo', 'Lotus', 'Mist', 'Golden', 'Emerald', 'Amber', 'Pearl', 'Willow', 'Cedar', 'Rain', 'Sun', 'Moon', 'Cloud', 'River', 'Stone', 'Silk', 'Tea', 'Rice', 'Fern', 'Heron', 'Crane', 'Pine'];
const ISLE_B = ['Terrace', 'Steps', 'Mirror', 'Crown', 'Garden', 'Shelf', 'Stair', 'Bowl', 'Ring', 'Cradle', 'Ladder', 'Meadow'];
const CROPS = ['rice', 'tea', 'lotus root', 'taro', 'water chestnut', 'young bamboo', 'melon', 'herb beds', 'sweet potato', 'ginger', 'beans', 'flowers'];

export const WORLD = 6400; // archipelago spans WORLD x WORLD metres

export function buildWorld(seed = 20261220) {
  const rnd = makeRng(seed);
  const isles = [];
  // 72 isles on a jittered 9x8 lattice so the sky is evenly full of targets.
  let id = 0;
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = 0; gx < 9; gx++) {
      const x = -WORLD / 2 + (gx + 0.5) * (WORLD / 9) + (rnd() - 0.5) * 380;
      const z = -WORLD / 2 + (gy + 0.5) * (WORLD / 8) + (rnd() - 0.5) * 380;
      const levels = 4 + Math.floor(rnd() * 5);            // 4..8 terrace steps
      const radius = 150 + rnd() * 190;
      const moisture = Math.round(18 + rnd() * 74);        // % — the core system
      isles.push({
        id: id++,
        name: `${ISLE_A[Math.floor(rnd() * ISLE_A.length)]} ${ISLE_B[Math.floor(rnd() * ISLE_B.length)]}`,
        x, z, radius, levels,
        height: levels * 26 + rnd() * 30,
        moisture,
        crop: CROPS[Math.floor(rnd() * CROPS.length)],
        hue: 96 + rnd() * 46,                              // emerald..chartreuse
        pagoda: rnd() < 0.42,
        waterfall: rnd() < 0.5,
        bamboo: 5 + Math.floor(rnd() * 9),
        seed: Math.floor(rnd() * 1e9),
        greened: 0,
      });
    }
  }
  // 216 sky rings: three chained gates arcing over every isle.
  const rings = [];
  for (const isle of isles) {
    const base = rnd() * Math.PI * 2;
    for (let k = 0; k < 3; k++) {
      const a = base + k * 0.85;
      rings.push({
        id: rings.length, isle: isle.id,
        x: isle.x + Math.cos(a) * isle.radius * (0.55 + k * 0.34),
        z: isle.z + Math.sin(a) * isle.radius * (0.55 + k * 0.34),
        y: isle.height + 95 + k * 62 + rnd() * 26,
        r: 44 - k * 5, done: false,
      });
    }
  }
  // 36 water contracts: the driest half of the archipelago pays for rain.
  const dry = [...isles].sort((a, b) => a.moisture - b.moisture).slice(0, 36);
  const contracts = dry.map((isle, i) => ({
    id: i, isle: isle.id, crop: isle.crop,
    need: Math.max(24, 88 - isle.moisture),
    pay: 40 + Math.round((88 - isle.moisture) * 1.6) + (i % 5) * 7,
    best: i % 6 === 0, done: false, delivered: 0,
  }));
  return { isles, rings, contracts };
}

// 24 gliders: name, paint, and three honest stats that change the flying.
const GLIDER_NAMES = ['Paddy Skipper', 'Mirror Moth', 'Bamboo Dart', 'Lotus Floater', 'Mist Heron', 'Golden Crane', 'Tea Clipper', 'Rain Swallow', 'Jade Kite', 'Amber Albatross', 'Pearl Petrel', 'Willow Wren', 'Cedar Condor', 'Silk Sailer', 'River Racer', 'Stone Osprey', 'Cloud Carper', 'Sun Sparrow', 'Moon Manta', 'Fern Falcon', 'Heron Herald', 'Pine Pioneer', 'Terrace Titan', 'Sky Sovereign'];
export const GLIDERS = GLIDER_NAMES.map((name, i) => ({
  name,
  body: `hsl(${[36, 174, 96, 330, 205, 44, 128, 196, 152, 28, 280, 84, 18, 318, 188, 220, 258, 48, 240, 110, 168, 140, 8, 52][i]} 72% ${52 + (i % 4) * 5}%)`,
  wing: `hsl(${[16, 150, 70, 300, 228, 24, 96, 174, 120, 40, 250, 58, 36, 288, 160, 200, 232, 30, 216, 84, 140, 108, 348, 36][i]} 78% 46%)`,
  speed: 0.86 + (i % 8) * 0.045,          // top-speed multiplier
  agility: 0.85 + ((i * 3) % 8) * 0.05,   // turn / pitch response
  tank: 60 + (i % 6) * 16,                // water tank, litres-ish
  unlock: i * 140,                        // coins to unlock
}));

// 8 weathers: palette + physics flavour. Index cycles with N / calendar.
export const WEATHERS = [
  { name: 'Golden Hour', sky: ['#2e6fb7', '#7ec8e3', '#ffe3a3'], sun: '#fff3c4', fog: 'rgba(255,226,170,', sea: ['#1d7f8c', '#37b8a6'], wind: 0, rain: 0, dark: 0 },
  { name: 'Dawn Mist', sky: ['#5a7fb8', '#a8c8e0', '#ffd9c0'], sun: '#ffe8d0', fog: 'rgba(230,238,245,', sea: ['#2a7d94', '#4fa8b4'], wind: 0, rain: 0, dark: 0.05, mist: 1 },
  { name: 'Clear Noon', sky: ['#1f6fd0', '#5db9ec', '#cdeffd'], sun: '#ffffff', fog: 'rgba(210,240,255,', sea: ['#0f7fa8', '#2ec4b6'], wind: 0.2, rain: 0, dark: 0 },
  { name: 'Rain Shower', sky: ['#3c5a78', '#7d9db5', '#c3d4d8'], sun: '#e8f0f2', fog: 'rgba(190,208,216,', sea: ['#276b7d', '#3d93a0'], wind: 0.5, rain: 1, dark: 0.18 },
  { name: 'Monsoon Gust', sky: ['#2c4a66', '#5f83a0', '#a9bfc4'], sun: '#dfe9ea', fog: 'rgba(170,190,198,', sea: ['#1d5f73', '#33879b'], wind: 1.6, rain: 0.6, dark: 0.26 },
  { name: 'Rainbow Calm', sky: ['#3a7cc4', '#8fd0ea', '#ffe9b8'], sun: '#fff6d8', fog: 'rgba(255,238,200,', sea: ['#1c86a0', '#3fc1ae'], wind: 0, rain: 0, dark: 0, rainbow: 1 },
  { name: 'Festival Dusk', sky: ['#232a6e', '#6a4a9e', '#ff9e64'], sun: '#ffb37a', fog: 'rgba(150,130,200,', sea: ['#1d3568', '#2e4d8c'], wind: 0, rain: 0, dark: 0.34, lanterns: 1 },
  { name: 'Starlit Night', sky: ['#0a1430', '#1c2f5e', '#3a4a7d'], sun: '#f4f6ff', fog: 'rgba(90,110,160,', sea: ['#123a5e', '#1d5a7d'], wind: 0, rain: 0, dark: 0.45, stars: 1 },
];

// 28-day season: market days pay best, festivals light lanterns, storms gust.
export const CALENDAR = Array.from({ length: 28 }, (_, i) => {
  const day = i + 1;
  const kind = day % 7 === 0 ? 'Festival' : day % 7 === 3 ? 'Market' : day % 9 === 5 ? 'Storm' : day % 5 === 2 ? 'Rain' : 'Fair';
  return { day, kind, weather: kind === 'Festival' ? 6 : kind === 'Storm' ? 4 : kind === 'Rain' ? 3 : day % 3 };
});

export const MEDALS = [
  ['First Rain', 'Deliver water once'], ['Ring Runner', 'Thread 12 sky rings'],
  ['Terrace Friend', 'Green 6 dry terraces'], ['Contract Keeper', 'Finish 5 contracts'],
  ['Archipelago Ace', 'Thread 60 sky rings'], ['Monsoon Dancer', 'Fly a storm day'],
  ['Golden Fleet', 'Unlock 8 gliders'], ['Sky Sovereign', 'Finish 20 contracts'],
];
