# HIGHWATER HAND — every card you play raises the tide: play it dry or watch it drown

[![Competition](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=card-game-ashfall)
[![Rank](https://make.fun/badge/best-card-game-20261218-0000/banggipalok-coder/card-game-ashfall/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=card-game-ashfall)
[![Reward](https://make.fun/badge/best-card-game-20261218-0000/banggipalok-coder/card-game-ashfall/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=card-game-ashfall)

Entry for the make.fun bounty
[Best Card Game](https://make.fun/bounty/best-card-game-20261218-0000):
**HIGHWATER HAND — every card you play raises the tide: play it dry or watch
it drown: 128 cards, 32 battles, 6 bosses, 40 relics and events, 3 modes.**

**How to play, in one paragraph:** HIGHWATER HAND is a single-player card
battler against AI opponents. The goal is to reduce the enemy's life total
to 0 before your own reaches 0, climbing a 32-battle ladder across five
regions (or surviving endless waves). The core mechanic is the tide law:
every card in your hand sinks one stage per turn under a rising waterline —
play cards for their effects (damage, healing, shields, draws, tide tricks)
while they are still dry for a power bonus, or watch them drown for +1 Tide
at the cost of 1 damage to you. Bosses raise and lower the water itself, so
every turn is a race between your plan and the tide.

## The tide law

One consequence law, visible on every card in every battle: **every card in
your hand carries 3–5 dry stages.** At the end of your turn every card sinks
one stage — the waterline climbs the card face. A card that sinks fully
**drowns**: it leaves your hand, gives you **+1 Tide**, and deals you **1
damage**. Play a card while it is still fully dry for the **Dry bonus (+2
power)**. The enemy's hand sinks by the same law, and bosses bend the water
itself:

- **Captain Undertow / Coral Matriarch** — surge: every 3rd turn your cards sink an extra stage.
- **The Netkeeper** — hold: nets one of your cards each turn (sinking pauses, card locked).
- **The Beacon Keeper** — siphon: when your card drowns, the boss gains 2 life.
- **The Drowned Bell** — drain: your Tide pool shrinks by 1.
- **Sovereign of the High Tide** — throne: all your cards are capped at 3 stages.

## Content (real counts, computed in `main.ts`)

- **128 unique cards** — 4 factions (Anchorhold, Breaker Court, Shellmere,
  Lantern Deep) × 32. Every card has a unique name, Tide cost, power, effect
  (strike / mend / ward / draw / tide / raise / sink / surge), rarity, dry
  stages, and a large faction glyph (anchor, wave, shell, lantern). The
  in-game Collection screen shows all 128 in a grid with faction filters.
- **32 battles** — a 5-region Ladder (6 battles per region, the 6th a boss)
  plus the Highwater Gauntlet elite and the Sovereign of the High Tide finale.
- **6 bosses** with tide-manipulation mechanics (above).
- **24 relics** — passive run modifiers; choose 1 of 3 after every win.
- **16 events** — two-choice encounters between Ladder battles.
- **3 modes** — Ladder (campaign), Quick Duel (random battle and faction
  deck), Endless Tide (survival waves, boss every 5th wave).
- Meta on the title screen: lifetime wins/losses and best run, kept in
  `localStorage`.

## How to play

Open `game/index.html` in desktop Chrome — fully offline, one file, no
network or external assets.

- **Mouse:** click a card to play it (pay its Tide cost); click **END TURN**
  to end your turn and watch every card sink.
- **Keyboard:** `1`–`5` play a card, `Enter` / `Space` ends the turn,
  `Esc` returns to the title screen.
- Both life totals, both hands (cost, power, dry-stage pips, waterline),
  your Tide pool, drowned count, relics, and a 2-line action log are always
  visible. A card about to drown carries a large **DROWNS NEXT TURN** band;
  a fully dry card carries **DRY +2**.
- Win a battle to reach the victory screen and pick a relic; lose and the
  drowned screen offers a retry.

Deterministic screenshot states prepare real game states for renders:
`game/index.html?shot=cover` (Region 3 boss battle, one card half-submerged),
`?shot=title`, `?shot=collection`, `?shot=win`, `?shot=loss`.

## Build / dossier

`main.ts` (Node 22, standard library only) prints the game dossier — the
tide law and the content counts computed from its data tables — then copies
`game/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes `dossier.json` via the vendored kit library in `vendor/`. Paths
resolve from the file itself, never from cwd.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
