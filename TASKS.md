# TASKS

## NOW

- Playtest round 1 with 5–8 people (at least half new to the game), following
  [docs/testing/playtest.md](docs/testing/playtest.md): send `?playtest=1`, collect the exported logs and the
  questionnaire, merge with `node tools/playtest/report.mjs`, and write `docs/testing/playtest-round-1.md` with a
  keep / change / cut decision per hypothesis (H1–H7). This also covers the strategic campaign (stages 6.1 and 6.2)
  before stage 6.3 (ADR 0015).

## NEXT

- Economy tuning from `docs/testing/economy.md` (ADR 0024): rounds are the binding resource (the Sinal Fraco route
  fires ~210 rounds, the starting stock is 140, and the Comboio Parado scavenging run fires ~310 to bring back ~35),
  food is loose, and difficulty barely moves the policy's win rate. Check against playtest round 1 before changing
  values.
- Publish the trailer (`node tools/promo/trailer.mjs`, ~30 s, 1080p, silent) on the studio's video channel and in the
  Snap Store listing, with the 30 s score cue from `node tools/music/render.mjs` (`dead-sector-trailer-30s.wav`) as
  its soundtrack.
- Measure frame rate on real GPUs (low-end laptop, integrated graphics) with the in-game FPS readout; tune "Média"
  and "Baixa" accordingly.
- Snap release: `dead-sector` is in the Snap Store on `latest/edge` only (0.1.0, revision 17). Run it on a real
  desktop, then promote a revision to `stable`.

## BLOCKED

- Real-GPU FPS: the dev machine resets by itself (20 of its last 24 boots since 2026-10-20 have no shutdown record, on AC and on
  battery, before and after this work), so measure on another machine until that is solved.

## DONE

- Snap CI fixed: since PRs #33 and #34 the desktop smoke test failed on the CSP (an inline boot script and the
  GoatCounter script in `index.html`). The offline boot message is now `public/boot-offline.js`, the page counter
  loads from the bundle only over https and outside the desktop, and a test forbids inline or outside scripts.
- Touch and offline play on phones and tablets (ADR 0030), and a GoatCounter page-view counter on the website.

- Snap Store: `dead-sector` is published by Game Studio 42 at `snapcraft.io/dead-sector`, on `latest/edge`.

- Rounder bodies: torsos, hips, vests and bags are subdivided blocks, and torsos narrow from the shoulders to the waist
  (a hospital gown hangs straight). The gown's open back follows the body (ADR 0029).

- Procedural surfaces on the characters: worn cloth, skin tones, hair strands, and grime, blood and bruising on the
  infected, sized for 1.5 cm pixels (ADR 0028).

- Promo refreshed with the current characters and screens: every README screenshot (battle, menu, night, orders,
  briefing, debrief, campaign), the store and studio-site cover, and the trailer
  (`~/assets/_staging/dead-sector/trailer/dead-sector-trailer.mp4`, 30.5 s, 1080p). All seven screenshots are now
  captured by `apps/web/promo/shots.promo.ts`.

- Idle look-around and a reload pose: sheets grow to 14 frames. Actors that stand still for 2 s glance left and right
  (not infected closing in), and a survivor changing magazines shows the reload pose. A second crawler look (ADR
  0027).

- Crawler infected (Rastejante): drags itself face down on its hands, 45 HP, 0.5 m/s, bites often, and survivors
  only notice it within 5 m; it appears in Plantão Noturno, Comboio Parado, Feira Fantasma and Sinal Fraco. Every
  character sheet gains a hit frame: survivors flinch when hurt and infected stagger while the simulation staggers
  them (ADR 0026).

- Character detail: heads with faces and hair styles, hands with fingers, cloth folds, collars, belts and cuffs;
  outfits give eight walker looks instead of four; the bake copies template meshes and stays at about 75 s (ADR 0025).

- Economy report plays a scavenging policy next to the raids-only one: the Comboio Parado run costs ~350 rounds and
  leaves the squads dry on day 1 (ADR 0024, update).

- Phase 6.5: shelter upgrades bought with parts (garden, infirmary, plank workshop, reinforced wall), three campaign
  difficulties chosen in the menu (stock, deadline, growth, reinforcements), campaign save version 6, and the economy
  report `pnpm economy` (ADR 0024). Phase 6 is complete.

- Phase 6.4: scavenging objective (supply caches with their own loot, three open the radio, everything searched comes
  home), the operations Comboio Parado on Avenida Norte and Feira Fantasma on Mercadão Leste on two new maps built by
  `tools/maps/build.mjs`, and quiet / overrun variants by sector state; save schema v5 (ADR 0023).

- Defence objective (siege waves on a timetable, hold timer that pauses when the building is empty, radio locked
  until the hold is done, resupply cabinet) and the mission Cerco na Dom Bosco on the new map Escola Dom Bosco;
  save schema v4 (ADR 0020).

- Adaptive score synthesized at runtime: menu, campaign and tactical pieces in A minor, tactical layers driven by
  threat, alarm and extraction, Música volume slider, and an offline WAV renderer for trailers (ADR 0019).

- Character sheets rendered in Blender: 9 survivors and 7 infected looks, top-down 3D with an IK rig, outlined,
  checked for coverage and clipping, with the code-drawn sheets kept as fallback (ADR 0018). Two hardcoded
  Portuguese toasts (move mode, mute) now come from the locale files.

- Playtest kit: opt-in local playtest log (Opções → Playtest or `?playtest=1`; missions, deaths, abandons,
  interface use, FPS, campaign days) exported as JSON by the tester, a report script that merges the files, and a
  protocol with hypotheses and a questionnaire (ADR 0017).

- Promo: screenshots captured by hand-stepped frames, a gameplay cover for the studio site and the store, and a
  30-second trailer cut from real gameplay with EffectCraft title cards and captions.

- Combat readability: brighter blood, olive ichor and infected deaths measured against the street colour; wreck
  smoke drawn above the darkness so it shows at night (ADR 0016).

- Combat effects baked with EffectCraft (flash, sparks, blood, ichor, dust, splinters, glass, shriek, infected
  death) and ambient loops (wreck fire and smoke, radio beacon) and interface animations (horde, night, convoy, fallen sector, objective, rescue, bite, panic), with alpha and loop-seam checks, manifest and
  particle fallback (ADR 0016).

- Phase 6.3: the campaign roster is known by id; the campaign briefing chooses who goes in each squad (or stays at
  the shelter) and the extra rounds each squad draws from the stock; the shelter recruits one person a day into
  the roster (ADR 0022).

- Campaign siege: when the shelter's infestation reaches 35% at night, the next day's only operation is Cerco na
  Dom Bosco; holding it pushes the horde back, losing or skipping it costs 3 people (ADR 0021).

- Phase 6, stages 6.1 and 6.2: strategic layer with sector map, shelter, stock, daily turn, horde migration,
  evacuation goal and deadline; browser tests run in CI before publishing (ADR 0015).

- Desktop shell: Electron app in `apps/desktop` with `--smoke` and `--bench`, strict snap, Snap CI workflow (ADR 0014).

- Controls from playtest feedback: WASD camera by default (arrows as secondary), Shift pans faster, Q retreat,
  E hide, Z/X/C modes, V hold; second key per action, WASD/Setas presets, camera speed, migration of saved keys,
  live key names in tips and tooltips (ADR 0013).

- Block 6 — finish: tick memoisation (identical results, ~2.3× faster), graphics quality + FPS readout, balance report
  on 10 seeds, installable offline app, loading screen, credits, build id.

- Block 5 — content: maps Pátio da Ferrovia and Centro Velho, missions Sinal Fraco and Plantão Noturno (night), mission
  texts in data, campaign Setor Ferrugem with roster carry-over, interlude, retries and local persistence, contextual
  tutorial; rescued civilians follow a calm escort.

- Block 4 — tactical depth: breakable windows, plank barricades (kits, hammer noise, removal), infection that turns
  survivors (medic slows it), heavy and screamer infected, escalating alarm (4 levels, hysteresis) and announced roaming
  hordes; save schema v3 + migration; stealth acceptance redefined as "no shot until the radio".

- Block 3 — controls: multi-squad selection (Shift, drag box), Shift-click waypoint queue in the simulation (save v2
  - migration), Ctrl + right-click order menu, rebindable physical keys with conflict swap.

- Block 2 — premium interface: title screen with live backdrop, briefing (map, objectives, intel, roster, seed),
  compact collapsible HUD with tooltips, minimap, options (audio buses, captions, high contrast, reduced motion,
  lighting, blood, HUD scale), graded debriefing with timeline and route map; F5/F9 quicksave/load.

- Block 1 — presentation and game feel: procedural terrain, animated character sprites, soft fog, dusk lighting,
  particles/decals/camera shake/damage vignette, order markers, procedural spatial audio + adaptive drone, survivor
  barks, menu settings (volume, mute, blood, lighting); tests for cue/bark determinism and state immutability.
- Git repository initialized (`main`); vertical slice (milestones A–E) committed as the first commit.
- Milestone A: monorepo, pure sim package, fixed tick, seeded RNG, map/camera, squads + selection, tick/pause/seed tests.
- Milestone B: passability, A*, formations, sneak/move/sprint (speed, stamina, noise), route preview, ORDER_BLOCKED.
- Milestone C: LOS, fog of war, contact memory, acoustic field with doors/walls, walker/runner FSM, debug overlay.
- Milestone D: fire discipline, weapons/ammo/reload/melee, hit/damage/death-once, stress + panic hysteresis, leadership, HUD + log.
- Milestone E: pharmacy mission, civilian follower, extraction, win/partial/fail, debriefing, menu, save/load, E2E.
