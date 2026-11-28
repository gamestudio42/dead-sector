# Project status

Detailed record of what is implemented, how it was verified and what is known to be missing. The player-facing
overview is the [README](../README.md); open work is tracked in [TASKS.md](../TASKS.md) and design decisions in
[decisions/](decisions/).

## What works (by milestone and quality block)

- **A — Foundation**: pnpm monorepo, `@dead-sector/sim` pure TS (no DOM/Phaser, lint-enforced), fixed 100 ms tick,
  injected seeded RNG (state saved with the game), 96×96 map rendered with camera pan/zoom, 2 squads × 4 survivors with selection.
- **B — Movement**: tile passability, A* with terrain costs and no corner cutting, formation slots, sneak/move/sprint
  with speed, stamina and footstep noise; route preview; `ORDER_BLOCKED` (no path / stuck after replans / locked).
- **C — Perception & zombies**: supercover LOS (walls, bushes, closed doors opaque; windows transparent), 120° FOV +
  3 m peripheral, fog of war (unexplored/explored/visible), last-known contact markers; acoustic field by
  intensity-budgeted Dijkstra with wall/door absorption; walker/runner FSM idle → wander → investigate → pursue →
  attack → search, staggered 0.3–1 s; door bashing; debug overlay (LOS lines, acoustic heat map, FSM labels, spawners, FPS, tick ms, seed).
- **D — Combat & stress**: fire discipline, pistol/carbine/shotgun/melee from JSON, ammo/reload, hit chance formula,
  one round + one noise + one RNG draw per shot, no shooting through walls, deaths processed once, bites/infection
  stage, stress formula + impulses, panic hysteresis (enter ≥75, leave <55 after ≥4 s), flee/freeze by courage,
  shaken survivors refusing risky moves, leader succession; HUD for all of it and a PT-BR event log.
- **E — Mission**: interactions (doors, cabinet, civilian, radio), civilian follower, extraction hold with radio pulses
  that attract infected, noise-driven reinforcements from 4 auditable map entries (budget 30, cap 60), win/partial/fail,
  debriefing (duration, extracted, dead, wounded, ammo, total noise, supplies, outcome), menu, quicksave/load
  (IndexedDB, versioned + validated), replay/state hash, E2E.

- **Presentation pass (block 1 of the quality roadmap)**: procedurally painted terrain at 2× (asphalt cracks,
  curbs, sidewalk slabs, grass, rubble, checkered interiors, brick walls with height and soft drop shadows, cars,
  puddles, litter, per-pixel weathering and grain); original top-down character sprites generated at boot (per-template
  outfits and weapons, 8-frame walk cycle, attack and corpse frames) with facing smoothing, hit flash, fade-in/out and
  death fall with blood pool; soft fog of war (eased, upscaled and blurred); dusk lighting (survivor lanterns and
  flashlight cones, muzzle flashes, radio beacon, smouldering wrecks with smoke); particles (dust, sparks, ichor/blood,
  door debris), ground blood decals, camera shake, damage vignette, order markers; procedural WebAudio sound (weapon
  shots with reverb, groans/shrieks, footsteps per surface, doors, reloads, injuries, radio, stingers, wind bed and an
  adaptive tension drone), spatialized by camera and muffled outside the field of view; PT-BR survivor barks.
  Everything is presentation-only: cues and barks are derived from sim events and covered by tests that check they
  never change the state.

- **Interface pass (block 2)**: title screen over a live, decorative view of the map; briefing with map, objectives,
  intel, roster and seed choice; compact HUD with icon top bar, collapsible objectives/log/unit strip (remembered),
  tooltips that explain orders and each survivor's state; minimap (explored terrain, own units, visible and last-known
  contacts only, mission areas, camera frame, event pings; click to pan, right-click to move the squad); options
  (master/effects/ambience volume, mute, lighting, blood, HUD scale, sound captions with direction and distance, high
  contrast, camera shake/flash toggle, controls list); debriefing with S–F grade and reasons, stat tiles, timeline of
  key moments and a route map with each survivor's path and losses.

- **Controls pass (block 3)**: multi-squad selection (click, Shift, number keys, drag box); orders go to every
  selected squad, moves spread side by side; Shift-click waypoints (simulation-side queue, saved, replayable, cleared
  by a new order or a blocked leg, save schema v2 with migration from v1); Ctrl + right-click context menu with the
  consequence of each option; rebindable keyboard (physical keys, conflict swap, reset) shown live on the HUD buttons.

- **Tactical depth (block 4)**: windows are breakable barriers (transparent, glass noise when smashed); plank
  barricades on any door/window (kits per squad, loud hammering, planks absorb damage first, removable); only infected
  with a reason break through (wanderers walk around); bites progress exposed → infected → critical → **turned**, a
  squad medic nearby halves the pace; **Brutamontes** (260 HP, barely staggers, smashes doors) and **Gritador** (shriek
  that draws everything around, with cooldown); **Rastejante** (a crawler without legs: 45 HP, 0.5 m/s, bites often,
  and survivors only notice it within 5 m; in four missions, ADR 0026); a 4-level neighbourhood **alarm** (Calmo → Caçada) fed by loud noise,
  doubling runner reinforcements at Alerta; **hordes** of 7 (1 heavy) announced 20 s ahead, entering at the far edge and
  patrolling the avenues, on a timer or early at Caçada. Save schema v3 with migration.

- **Content pass (block 5)**: two new original maps (generated by `scripts/generate-campaign-maps.mjs`) and missions
  with their own texts (item, person, objectives, intel) in data; campaign with roster carry-over (the dead never return,
  wounds, infection stage and ammo persist; leaders are replaced), an interlude between missions (partial healing, ammo
  found, treatment doses from the mission item cure infections, untreated infections advance and critical survivors
  turn overnight), retries after a failure with whoever is left, progress saved locally; night missions with darker
  lighting; contextual tutorial (each hint once, when its situation first happens; can be turned off or replayed).
  Rescued civilians in panic now cling to a calm escort instead of freezing or following someone fleeing.

- **Finish pass (block 6)**: tick optimisation by pure memoisation (sound-absorption and opacity grids per barrier
  state, cached sound fields per origin/intensity, per-survivor field-of-view reuse) — final-state hashes of five full
  scripted missions are **bit-identical** before and after, average tick 7.1 → 3.0 ms; graphics quality option
  (Alta/Média/Baixa) and an FPS readout; multi-seed balance report; installable offline app (web manifest + service
  worker), loading screen, credits with the libraries and their licences, build id in the menu.

- **Controls from playtest**: WASD camera with arrows as secondary keys, Shift pans faster, Q/E/Z/X/C/V orders, second
  key per action, WASD and Setas presets, camera speed, migration of saved keys, live key names in texts (ADR 0013).

- **Desktop shell**: Electron app in `apps/desktop` serving the game offline from `app://game/`, packaged as a strict
  snap following the Vazante setup, with `--smoke` and `--bench` modes (ADR 0014).

- **Strategic campaign (Phase 6, complete)**: pure seeded campaign layer with connected sectors, stock,
  shelter population, one operation per day, nightly food, healing, rearming and infection, horde migration driven by
  density and mission noise, a deadline and an evacuation goal; save migration from the linear campaign; map and
  shelter screen. The campaign briefing assigns
  each living survivor to a squad or to the shelter and draws extra rounds from the stock, and the shelter recruits
  one person a day as a fighter (ADR 0022). Every sector has an operation: Avenida Norte and Mercadão Leste are
  scavenging runs where each supply cache searched comes home as stock, and a sector's state makes its mission quiet
  or overrun (ADR 0023). Parts buy four shelter upgrades, and the campaign starts on easy, normal or hard (ADR 0024).
  Stock and migration values are provisional: `pnpm economy` plays whole campaigns with two fixed policies (raids
  only, and with scavenging runs) and shows rounds as the binding resource ([`testing/economy.md`](testing/economy.md)).
  When the shelter's infestation reaches 35% at night it is besieged: the next day's only operation is Cerco na Dom
  Bosco, and losing or skipping it costs people of the shelter (ADR 0021).

- **Baked combat effects**: muzzle flash, impact sparks, blood, ichor, dust, door and barricade splinters, glass,
  the screamer's shriek and infected deaths, plus seamless loops of wreck fire, wreck smoke and the radio beacon,
  and interface animations for the horde warning, the night passing, convoys, fallen sectors, objectives,
  rescues, bites and panic,
  rendered with EffectCraft from recipes
  in `tools/vfx`, checked for alpha and recorded in a manifest; particles remain as the fallback (ADR 0016).

- **Defence missions** (ADR 0020). The mission Cerco na Dom Bosco is set on a new map, the shelter school.
  - The squads prepare the building before the siege: plank kits and ammunition from the storeroom, and
    barricades on 15 doors and windows with kits for only about half of them.
  - They then hold for 3 minutes against five timed waves. The timer pauses while nobody is inside, and the radio
    stays locked until the hold is done.
  - The HUD shows a countdown and a hold banner, and the defended area is drawn on the map. Save schema v4.
- **Adaptive score** (ADR 0019). The music is synthesized live, with a piece for the menu, one for the campaign
  map and one for missions. In a mission the layers build with the threat and the alarm: pad, heartbeat bass,
  pulse, then drums. The score stops for the victory or defeat sting. It has its own volume slider.
  `tools/music/render.mjs` renders it to WAV, including a 30 s cue for the trailer.
- **Character sheets baked in Blender** (ADR 0018). `tools/sprites/bake_characters.py` builds each survivor and
  infected type from primitives on a joint rig and renders it from straight above. Each sheet has 14 frames at
  128 px: the walk cycle, the attack, the corpse, a hit pose (a survivor flinches, an infected staggers for as long
  as the simulation staggers it; ADR 0026), two idle glances left and right, and a reload (ADR 0027). Arms reach the weapon by two-bone IK. Every sheet gets a dark
  outline, and the bake checks coverage and edge clipping. Colours and gear live in
  `apps/web/src/render/characterLooks.json`, which the bake and the code-drawn fallback both read. Heads have faces
  and hair styles, hands have fingers, and the clothes have folds, collars, belts and cuffs. Outfits (tee, tank,
  hoodie, office, vest, hospital gown) give eight walker looks (ADR 0025). The crawler drags itself face down on
  its hands and has two looks. Surfaces are procedural shaders: worn cloth, skin tones, and grime, blood and
  bruising on the infected (ADR 0028). Torsos, hips, vests and bags are rounded blocks, broader at the shoulders than
  at the waist (ADR 0029).
- **Playtest kit**: opt-in local playtest log (Opções → Playtest or `?playtest=1`) that records sessions,
  menu and briefing choices, mission starts, objectives, deaths, bites, panics, blocked orders, alarm and hordes,
  30-second samples (FPS, squad, ammo, stress), how each mission ended or was left (menu, restart, load, closed tab),
  interface counters and campaign days; nothing is sent, the tester exports a JSON file and
  `tools/playtest/report.mjs` merges them into a Markdown report. Protocol, hypotheses and questionnaire in
  [`testing/playtest.md`](testing/playtest.md) (ADR 0017). No human round has been run yet.
- **Touch and offline** (ADR 0030): tap, drag, pinch and long-press orders on phones and tablets, menus that scroll
  on a small screen, a rotate hint, and a service worker that precaches the whole build so an offline reload starts.
- **Page views**: the website counts page views with GoatCounter (no cookies). It loads only over https and never in
  the desktop app, whose Content-Security-Policy allows only the app's own scripts; `index.html` holds no inline or
  outside scripts, and a test keeps it that way.

## Verification evidence

- `pnpm check`: typecheck ✓, ESLint ✓, production build ✓, Vitest **229/229** ✓ (plus the opt-in balance and economy reports).
- `pnpm e2e`: **22/22** Playwright ✓ (in CI, which now gates publishing) — critical flow to a graded debriefing, stealth run, save/load, HUD + minimap fit
  at 1280×720 and 1920×1080, options, controls, every mission's map and texts, a scavenging run, the campaign flow with carry-over, the campaign siege, campaign deployment and recruits, campaign difficulty and upgrades, and the
  installable app (manifest, offline start after the first visit, credits with version); no console errors. The suite
  serves on a dedicated port (4317, `strictPort`, never reusing another server).
- **Determinism of the optimisation**: final-state hashes of five complete scripted missions (three maps, four routes)
  are bit-identical before and after block 6.
- **Tick performance** (Node, combat route, 8 survivors + up to 30 live infected), same machine, both measured with
  load average ≈ 10 from other apps: p95 **30 ms → 9.3–10.3 ms**, p50 3.3 → 2.2–2.4 ms; per-system average 7.1 → 3.0 ms.
  An idle machine was not available today; earlier idle runs were ~3× faster than loaded ones.
- **Balance** (scripted routes, 10 seeds each): [`testing/balance.md`](testing/balance.md) — 70–100 % wins;
  every loss is the escorted person dying, which a human protects better than a fixed script.
- **Frame rate**: headless Chromium only has software GL (SwiftShader, ≈ 5 FPS on Alta, ≈ 8 FPS on Baixa — not
  representative). The in-app browser could not open a WebGL context while hidden, so real-GPU FPS is unmeasured:
  use Opções → Vídeo → "Mostrar FPS" on the target machine.
- Screenshots: [`testing/screenshots/`](testing/screenshots/).
- Test ↔ requirement map: [`testing/README.md`](testing/README.md).

## Known issues and limitations

- Art and audio are **original**. Terrain is painted in code and sound is synthesized. Characters are 3D models
  rendered top-down in Blender (ADR 0018). They are built from primitives with modelled faces, hands and cloth folds
  (ADR 0025), procedural surfaces (ADR 0028) and rounded bodies (ADR 0029). There are no sculpted details (muscles,
  creases) and no hand-painted textures: at 128 px a frame those would barely show. The music is synthesized (ADR 0019), with simple timbres and a mix balanced by measurement only.
- Rendering performance was checked only in headless Chromium (software GL); no measured FPS budget on low-end GPUs yet.
- Route map and timeline are not saved: a mission continued from a quicksave shows only what happened after loading.
- Campaign balance is verified with scripted routes on canonical seeds; with heavy early losses the later missions get
  very hard by design, and scripted bots cannot adapt to a missing squad.
- The stealth acceptance is "no shot until the radio is on": the radio draws infected to the final hold by design,
  and on the canonical seed one walker reaches the zone, so the scripted run fires a few shots there.
- Survivors cannot climb through broken windows (only infected do). Infection is cured only between campaign missions,
  with treatment doses; there is no cure during a mission.
- Desktop snap: built, installed and smoke-tested in CI under software rendering, and published in the Snap Store
  (`snapcraft.io/dead-sector`) on `latest/edge` only: 0.1.0, revision 17, 2026-11-17. No stable, candidate or beta
  release yet, and not yet run on a real desktop. Saves are separate from the website's.
- Balance is tuned for the canonical seed (1337); other seeds are playable but scripted bots sometimes lose the civilian there.

## Repository layout

```
apps/web            Phaser + HTML HUD (scenes, render, input, ui, e2e)
packages/sim        deterministic simulation (engine, model, systems, spatial, save, testing)
packages/content    JSON content + Zod schemas (weapons, zombies, survivors, missions, maps, rules, difficulty)
docs/               architecture, decisions (ADRs), game design, testing
scripts/            generate-map.mjs (source of the map JSON)
```
