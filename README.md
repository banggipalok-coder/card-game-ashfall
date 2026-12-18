# ASHFALL HAND — every card burns: play it before it ashes

[![Competition](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=card-game-ashfall)
[![Rank](https://make.fun/badge/best-card-game-20261218-0000/banggipalok-coder/card-game-ashfall/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=card-game-ashfall)
[![Reward](https://make.fun/badge/best-card-game-20261218-0000/banggipalok-coder/card-game-ashfall/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=card-game-ashfall)

Entry for the make.fun bounty
[Best Card Game](https://make.fun/bounty/best-card-game-20261218-0000):
**ASHFALL HAND — every card burns: play it before it ashes: 128 cards,
32 battles, 6 bosses, 40 relics and events, 3 modes.**

**How to play, in one paragraph:** ASHFALL HAND is a single-player card
battler against AI opponents. The goal is to reduce the enemy's life total
to 0 before your own reaches 0, climbing a 32-battle ladder across five
regions (or surviving endless waves). The core mechanic is the burn law:
every card in your hand carries a 3–5 turn fuse that burns down each turn —
play cards for their effects (damage, healing, shields, draws, fuse tricks)
while they are still fresh for a power bonus, or watch them ash out for +1
Ember at the cost of 1 damage to you. Bosses manipulate the fuses
themselves, so every turn is a race between your plan and the fire.

## The burn law

One consequence law, visible on every card in every battle: **every card in
your hand carries a fuse of 3–5 turns.** At the end of your turn every fuse
burns one stage — the card's edges blacken and its flame grows. A card that
burns out turns to **ash**: it leaves your hand, gives you **+1 Ember**, and
scorches you for **1 damage**. Play a card while its fuse is still full for
the **Fresh bonus (+2 power)**. The enemy's hand burns by the same law, and
bosses bend the fuse itself:

- **Captain Smolder / Cinder Matriarch** — accelerant: every 3rd turn your fuses burn an extra stage.
- **The Charroot Mother** — freeze: freezes one of your cards each turn (fuse pauses, card locked).
- **The Hearthkeeper** — siphon: when your card ashes, the boss gains 2 life.
- **The Silent Pyre** — drain: your Ember pool shrinks by 1.
- **Sovereign of Ashfall** — throne: all your fuses are capped at 3.

## Content (real counts, computed in `main.ts`)

- **128 unique cards** — 4 factions (Ember Court, Verdant Ash, Frost Cinder,
  Void Pyre) × 32. Every card has a unique name, Ember cost, power, effect
  (strike / mend / ward / draw / stoke / slowfuse / ignite / surge), rarity,
  fuse length, and faction art. The in-game Collection screen shows all 128
  in a grid with faction filters.
- **32 battles** — a 5-region Ladder (6 battles per region, the 6th a boss)
  plus the Ash Gauntlet elite and the Sovereign of Ashfall finale.
- **6 bosses** with fuse-manipulation mechanics (above).
- **24 relics** — passive run modifiers; choose 1 of 3 after every win.
- **16 events** — two-choice encounters between Ladder battles.
- **3 modes** — Ladder (campaign), Quick Duel (random battle and faction
  deck), Endless Ember (survival waves, boss every 5th wave).
- Meta on the title screen: lifetime wins/losses and best run, kept in
  `localStorage`.

## How to play

Open `game/index.html` in desktop Chrome — fully offline, one file, no
network or external assets.

- **Mouse:** click a card to play it (pay its Ember cost); click **END TURN**
  to end your turn and watch every fuse burn.
- **Keyboard:** `1`–`5` play a card, `Enter` / `Space` ends the turn,
  `Esc` returns to the title screen.
- Both life totals, both hands (cost, power, fuse pips, flame stage), your
  Ember pool, ash pile, relics, and a 3-line action log are always visible.
- Win a battle to reach the victory screen and pick a relic; lose and the
  ash screen offers a retry.

Deterministic screenshot states prepare real game states for renders:
`game/index.html?shot=cover` (Region 3 boss battle mid-burn), `?shot=title`,
`?shot=collection`, `?shot=win`, `?shot=loss`.

## Build / dossier

`main.ts` (Node 22, standard library only) prints the game dossier — the
burn law and the content counts computed from its data tables — then copies
`game/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes `dossier.json` via the vendored kit library in `vendor/`. Paths
resolve from the file itself, never from cwd.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
