<p align="center">
  <img src="apps/web/public/icon.svg" width="88" alt="Dead Sector emblem: a green sight over a dark sector">
</p>

<h1 align="center">Dead Sector</h1>

<p align="center"><strong>Every shot is heard. Every order has a price.</strong></p>

<p align="center">
  <a href="https://gamestudio42.github.io/dead-sector/"><img src="https://img.shields.io/badge/Play_in_browser-8fb05a?style=for-the-badge&labelColor=0e0f11&color=8fb05a" alt="Play Dead Sector"></a>
  <a href="https://github.com/gamestudio42/dead-sector/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/gamestudio42/dead-sector/pages.yml?branch=main&style=for-the-badge&labelColor=0e0f11&label=Pages" alt="GitHub Pages deployment status"></a>
  <a href="https://github.com/gamestudio42/dead-sector/stargazers"><img src="https://img.shields.io/github/stars/gamestudio42/dead-sector?style=for-the-badge&labelColor=0e0f11&color=c9a74a" alt="GitHub stars"></a>
  <a href="https://github.com/gamestudio42"><img src="https://img.shields.io/badge/Game_Studio_42-0e0f11?style=for-the-badge&labelColor=0e0f11&color=6fb6db" alt="Game Studio 42"></a>
</p>

<p align="center">
  A pausable real-time squad tactics game in a zombie outbreak, in the browser. You command two
  squads, not soldiers: survivors act on their own under threat, panic and refuse risky orders,
  and the infected react only to what they see and hear. Sound travels through streets, walls and
  doors, so every gunshot can bring the neighbourhood down on you. No installation is needed to play.
</p>

<p align="center">
  <a href="https://gamestudio42.github.io/dead-sector/">
    <img src="docs/screenshots/play.svg" alt="Play Dead Sector in the browser" height="56">
  </a>
</p>

<p align="center">
  <a href="https://gamestudio42.github.io/dead-sector/">
    <img src="docs/screenshots/menu.jpg" alt="Dead Sector title screen over the Bairro da Ferrugem at dusk" width="920">
  </a>
</p>

## Get them out alive

1. **Read the briefing.** Each operation shows the known areas, the entries where infected arrive,
   the objectives and what your squads know about the threat. Pick the route before you move.
2. **Move like you mean it.** Sneak, walk or sprint (`Z`, `X`, `C`): speed costs noise and stamina. Close doors to
   muffle sound, hide in bushes, and watch the rings on the ground to see how far each sound carries.
3. **Choose when to fight.** Fire discipline decides who shoots and when. Every shot raises the
   neighbourhood's alarm, brings runners and, at the top, a roaming horde through the avenues.
4. **Keep the squad together.** Stress, wounds and lost leaders break people. A panicking survivor
   stops following orders; a bitten one will turn in minutes unless a medic buys time.
5. **Carry the losses.** In the campaign you choose each day's operation on a map of the sector.
   The dead never come back, food and ammo run out, and the noise you make draws the hordes.

The simulation is deterministic: the same seed and orders always play out the same way, so saves,
replays and the scripted acceptance runs are exact.

## See the sector

<p align="center">
  <img src="docs/screenshots/battle.jpg" alt="Two squads on an avenue at dusk while the alarm reaches its highest level and a horde is announced" width="920">
</p>

<table>
<tr>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/night.jpg" alt="Night mission in the Centro Velho, lit only by the squad's lanterns" width="460"><br>
Plantão Noturno: the Centro Velho at night, lit by lanterns and gunfire.
</td>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/orders.jpg" alt="Two squads with numbered Shift-click waypoints and the order context menu" width="460"><br>
Plan ahead: queued waypoints for both squads and the order menu.
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/briefing.jpg" alt="Briefing of the Sinal Fraco mission with map, objectives and intel" width="460"><br>
Every operation starts with a map, objectives and intel.
</td>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/debrief.jpg" alt="Debriefing with grade, stats, timeline and the squads' route map" width="460"><br>
The debriefing grades the run and maps every route and loss.
</td>
</tr>
</table>

<p align="center">
  <img src="docs/screenshots/campaign.png" alt="The Setor Ferrugem campaign map on day one: the shelter, two known sectors and the evacuation goal" width="920">
</p>

## Status

The campaign is playable. Each day you choose an operation on the map of Setor Ferrugem, the dead
stay dead, and the goal is to evacuate the shelter before day 12. Still open: choosing who
deploys, recruits, shelter upgrades, operations beyond the three missions, and campaign
difficulties. See the [project status](docs/STATUS.md).

Want to help test? Open the game with
[`?playtest=1`](https://gamestudio42.github.io/dead-sector/?playtest=1), play, then export the log in
Opções → Playtest and send it with your answers to the [questionnaire](docs/testing/playtest.md#questionnaire-player-facing-portuguese).
The log never leaves your browser unless you export it.

## Play

Open **[gamestudio42.github.io/dead-sector](https://gamestudio42.github.io/dead-sector/)**. Choose
**Campanha** to evacuate a shelter from Setor Ferrugem against a deadline (losses are permanent), or
**Missão avulsa** to play any of them on its own. The interface is in Portuguese; contextual hints
explain each mechanic the first time it matters.

| Action                          | Shortcut                                                 |
| ------------------------------- | -------------------------------------------------------- |
| Select squads                   | left click, drag a box, `1` `2` (`Shift` adds)           |
| Move / attack / interact        | right click on the ground, an infected, a door or object |
| Queue a waypoint / order menu   | `Shift` + right click / `Ctrl` + right click             |
| Sneak / walk / sprint           | `Z` / `X` / `C`                                          |
| Hold / hide / retreat / regroup | `V` / `E` / `Q` / `G`                                    |
| Fire discipline                 | `F` (return fire → weapons free → hold fire)             |
| Barricade the door under cursor | `B`                                                      |
| Pause / speed                   | `Space` / `Tab`                                          |
| Quick save / load               | `F5` / `F9`                                              |
| Camera                          | `W` `A` `S` `D` or arrows (`Shift` fast), wheel, minimap |
| Menu / sound                    | `Esc` / `M`                                              |

On a touch screen the same orders use the finger: tap a squad, tap the ground to move,
drag to pan, pinch to zoom, and long-press for the order menu (Barricade is the first
entry on a door or window). A phone held upright asks you to rotate; the installed app
prefers landscape. Mouse and keyboard are unchanged.

Every key can be rebound in Opções → Controles, with a second key per action and a choice
between the **WASD** layout (default) and the **Setas** classic layout (camera on the arrows,
`Q`/`W`/`E` modes). Games and the campaign save in the browser. In
Chrome or Edge the game can be installed as an app that runs full screen and offline.
On Linux the desktop build is in the [Snap Store](https://snapcraft.io/dead-sector), for now on the `edge` channel
only:

```sh
sudo snap install dead-sector --edge
```

The store banner is `snap/store/banner.jpg`: upload that file, still named `banner.jpg`. It is not inside the
snap.

## Develop

Requires Node.js 22+ and pnpm 10.

```sh
pnpm install
pnpm dev        # http://localhost:5173  (?debug=1 shows sight, sound and AI state)
```

| Command        | Purpose                                                                   |
| -------------- | ------------------------------------------------------------------------- |
| `pnpm check`   | Type check, lint, unit, simulation and acceptance tests, production build |
| `pnpm e2e`     | Playwright browser tests (serves the build on port 4317)                  |
| `pnpm balance` | Plays every scripted route on ten seeds and writes the balance report     |
| `pnpm build`   | Static build in `apps/web/dist`, relative paths, runs from any folder     |
| `pnpm desktop` | Build and open the Electron desktop app                                   |

First Playwright run: `pnpm --filter @dead-sector/game exec playwright install chromium`.

Screenshots, the cover and the trailer are captured from the real game: `pnpm --filter @dead-sector/game exec playwright
test -c promo/playwright.config.ts`, then `node tools/promo/cover.mjs <plate>` and `node tools/promo/trailer.mjs`
(EffectCraft and ffmpeg needed).

The simulation is a pure TypeScript package with fixed 100 ms ticks and a seeded RNG; it never
touches Phaser, the DOM or the clock. The Phaser view and the HTML interface only send commands and
read state. See the [project status](docs/STATUS.md), [architecture](docs/architecture/overview.md),
[mission design](docs/game-design/a-ultima-farmacia.md), [specification](docs/SPECIFICATION.md),
[decisions](docs/decisions/), [balance report](docs/testing/balance.md), [asset register](ASSETS.md),
[tasks](TASKS.md) and the [rules for agents](AGENTS.md).

## Privacy

The website at gamestudio42.github.io counts page views with [GoatCounter](https://www.goatcounter.com/): no
cookies and no personal data. The desktop app, local builds and the tests do not load it. The playtest log
(`?playtest=1`) never leaves the browser unless a tester exports it.

## Licence

Dead Sector is free software under the GNU Affero General Public License, version 3 or any later
version ([`AGPL-3.0-or-later`](LICENSE)). Copyright (c) 2026 Marcel Savegnago. If you run a
modified version for other people, including as a website or over a network, you must offer
them its source under the same licence.

Code, maps, missions, rules, procedural art and synthesized sound are original. Every asset is
listed in the [asset register](ASSETS.md).
