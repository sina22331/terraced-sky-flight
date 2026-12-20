# terraced-sky-flight

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/sina22331/terraced-sky-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/sina22331/terraced-sky-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

# TERRACED SKY — 72 Terrace Isles, 216 Sky Rings, 36 Water Contracts, 24 Gliders, 8 Weathers

A gentle chase-view flight game over an emerald rice-terrace archipelago at
golden hour. You fly a pontoon glider low over stepped mirror terraces,
waterfalls, bamboo groves and pagoda towers. Scoop water from the sea and
the mirror terraces, rain it onto thirsty islands and watch their moisture
% climb and their straw-dry steps green up. Thread sky rings, work the
order board, and fly a whole 28-day season of markets, storms and lantern
festivals. There is no crash and no fail state — the sea just bounces you
back into the sky.

## What's inside (all of it real, all of it playable)

- **72 terrace isles** on a seeded archipelago, each with 4–8 stepped
  terraces, a crop, a live moisture %, and (often) a pagoda, waterfall and
  bamboo grove. Dry terraces are straw-coloured; watered ones glow emerald.
- **216 sky rings** — three chained gates arcing over every isle.
- **36 water contracts** on an order board with best-price flags; deliver
  water until the isle reaches 88% moisture to get paid.
- **24 gliders** with distinct paint, speed, agility and tank size; unlock
  them with coins (G to cycle / buy).
- **8 weathers** — Golden Hour, Dawn Mist, Clear Noon, Rain Shower, Monsoon
  Gust, Rainbow Calm, Festival Dusk, Starlit Night (N to cycle).
- **28-day season calendar** — market, rain, storm and festival days change
  the weather and the pay (Enter for next day, B for the board).
- Atlas map of all 72 isles (M), 8 medals, procedural WebAudio pads, wind
  and chimes, endless free flight.

## How to play

- **← → / A D** bank · **↑ ↓ / W S** climb & dive (or hold mouse to steer)
- **Shift** boost · **Ctrl** slow
- **Space** — low over sea/mirror: scoop · over a dry isle: rain
- **B** contract board / calendar / hangar · **M** atlas map
- **N** weather · **G** glider · **Enter** next day · **P** pause · **R** reset

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in desktop Chrome. `node main.ts`
copies `game/` + `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`)
and writes `dossier.json`.
