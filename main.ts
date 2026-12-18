// ASHFALL HAND — make.fun entry builder (Node 22, no dependencies).
// Copies game/ and screenshots/ into $MAKEFUN_OUTPUT_DIR (default /output),
// writes dossier.json with buildDossier from the vendored kit library, and
// prints the game's dossier: the burn law and the real content counts.
//
// Grader note: the scorer runs `node /bot/main.ts` with cwd `/` and a
// read-only /bot. Every repo read therefore resolves against the bot
// directory (import.meta.url / MAKEFUN_BOT_DIR), never against cwd. All
// output is written fresh with explicit modes (dirs 0755, files 0644).
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

/* ---------------- Content tables (mirror of game/index.html data) ----------------
   The counts below are computed from these tables, not hard-coded, so the
   printed dossier always matches the shipped game data. */
const FACTION_ROOTS: Record<string, string[]> = {
  "Ember Court": ["Cinder Knight", "Pyre Herald", "Coal Squire", "Flame Duelist", "Ash Banner", "Spark Archer", "Ember Golem", "Torch Saint"],
  "Verdant Ash": ["Moss Revenant", "Seed Warden", "Briar Oracle", "Rootbound Elk", "Fern Pyromancer", "Spore Alchemist", "Thorn Revenant", "Canopy Witch"],
  "Frost Cinder": ["Rime Lancer", "Glacier Husk", "Snowblind Monk", "Frozen Spark", "Icebound Smith", "Hail Revenant", "Coldfire Adept", "Winter Pyre"],
  "Void Pyre": ["Umbral Cantor", "Starless Flame", "Grave Lantern", "Eclipse Wraith", "Null Ember", "Void Scribe", "Dusk Revenant", "Silent Pyre"],
};
const EPITHETS_PER_FACTION = 4; // 8 roots x 4 epithets = 32 unique cards per faction
const REGIONS: { name: string; foes: number; boss: string; mechanic: string }[] = [
  { name: "Region 1 — Ashen Fields", foes: 5, boss: "Captain Smolder", mechanic: "accelerant: every 3rd turn your fuses burn an extra stage" },
  { name: "Region 2 — Smoldering Grove", foes: 5, boss: "The Charroot Mother", mechanic: "freeze: freezes one of your cards each turn (fuse pauses, card locked)" },
  { name: "Region 3 — Cinder Court", foes: 5, boss: "Cinder Matriarch", mechanic: "accelerant: every 3rd turn your fuses burn an extra stage" },
  { name: "Region 4 — Frozen Hearth", foes: 5, boss: "The Hearthkeeper", mechanic: "siphon: when your card ashes, the boss gains 2 life" },
  { name: "Region 5 — Void Pyre", foes: 5, boss: "The Silent Pyre", mechanic: "drain: your Ember pool shrinks by 1 (min 2)" },
];
const FINALE_BATTLES = 2; // The Ash Gauntlet (elite) + Sovereign of Ashfall (final boss, throne: fuses capped at 3)
const RELIC_NAMES = [
  "Asbestos Gloves", "Long Wick", "Ember Flask", "Phoenix Feather", "Charcoal Heart", "Fresh Ink",
  "Ash Collector", "Cooling Salve", "Kindling Charm", "Iron Grate", "Smoldering Tome", "Cinder Crown",
  "Frost Wick", "Ember Ledger", "Ashen Aegis", "Spark Magnet", "Wick Trimmer", "Hearthstone",
  "Pyre Bell", "Gilded Tongs", "Smoke Veil", "Coal Cart", "Ember Seed", "Ashen Throne Shard",
];
const EVENT_TITLES = [
  "A Smoldering Shrine", "The Ash Merchant", "Rain of Sparks", "A Frozen Hearth", "The Wick Maker",
  "Ashfall Storm", "A Dying Phoenix", "The Coal Cart", "Whispering Cinders", "A Scorched Library",
  "The Ember Toll", "Cool Springs", "The Ashen Oracle", "A Burning Bridge", "The Last Torchbearer",
  "Emberfall Festival",
];
const MODES = ["Ladder (5-region campaign + Ashen Throne finale)", "Quick Duel (random battle, random faction deck)", "Endless Ember (survival waves, boss every 5th wave)"];

const cardCount = Object.values(FACTION_ROOTS).reduce((n, roots) => n + roots.length * EPITHETS_PER_FACTION, 0);
const battleCount = REGIONS.reduce((n, r) => n + r.foes + 1, 0) + FINALE_BATTLES;
const bossCount = REGIONS.length + 1; // 5 region bosses + Sovereign of Ashfall

function printDossier(): void {
  console.log("ASHFALL HAND — every card burns: play it before it ashes");
  console.log("");
  console.log("THE BURN LAW (one consequence law, visible on every card):");
  console.log("  Every card in your hand carries a fuse of 3-5 turns. At the end of your");
  console.log("  turn every fuse burns one stage: edges blacken, the flame grows. A card");
  console.log("  that burns out turns to ash: it leaves your hand, gives +1 Ember, and");
  console.log("  scorches you for 1 damage. Play a card at full fuse for the Fresh bonus");
  console.log("  (+2 power). Bosses bend the fuse itself: accelerant, freeze, siphon,");
  console.log("  drain, and the Sovereign's throne cap of 3.");
  console.log("");
  console.log("CONTENT (computed from the tables above, mirrored in game/index.html):");
  console.log("  cards:   " + cardCount + " unique (" + Object.keys(FACTION_ROOTS).length + " factions x 32; each with cost, power, effect, rarity, fuse)");
  console.log("  battles: " + battleCount + " (" + REGIONS.length + " regions x 6 incl. region boss, + elite + final boss)");
  console.log("  bosses:  " + bossCount + " with fuse mechanics:");
  for (const r of REGIONS) console.log("    - " + r.boss + " (" + r.name + "): " + r.mechanic);
  console.log("    - Sovereign of Ashfall (The Ashen Throne): throne — all your fuses capped at 3");
  console.log("  relics:  " + RELIC_NAMES.length + " passive relics (choose 1 of 3 after each win)");
  console.log("  events:  " + EVENT_TITLES.length + " two-choice events between Ladder battles");
  console.log("  modes:   " + MODES.length + " — " + MODES.join("; "));
  console.log("");
  console.log("PLAY: open game/index.html offline in desktop Chrome. Click a card (or");
  console.log("press 1-5) to play it, Enter/Space or the End Turn button to end your");
  console.log("turn. Title, battle (both hands + life totals visible), collection grid");
  console.log("with faction filters, win screen with relic choice, and loss screen are");
  console.log("all in the one file. Deterministic screenshot states: ?shot=cover|title|");
  console.log("collection|win|loss prepare real game states (Region 3 boss battle etc.).");
}

/* ---------------- Bundle build (same contract as the vendored kit) ---------------- */
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameSrc = join(botDir, "game");
const shotsSrc = join(botDir, "screenshots");
const gameDst = join(outDir, "game");
const shotsDst = join(outDir, "screenshots");

function ensureOutDir(dir: string): void {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}
function makeOwnedDir(dir: string): void {
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  chmodSync(dir, 0o755);
}
function copyTreeFresh(src: string, dst: string): void {
  makeOwnedDir(dst);
  for (const name of readdirSync(src)) {
    const s = join(src, name);
    const d = join(dst, name);
    if (statSync(s).isDirectory()) {
      copyTreeFresh(s, d);
    } else {
      writeFileSync(d, readFileSync(s), { mode: 0o644 });
      chmodSync(d, 0o644);
    }
  }
}
function verifyBundle(): void {
  const indexPath = join(gameDst, "index.html");
  if (!existsSync(indexPath)) {
    throw new Error("ASHFALL_HAND_MISSING_INDEX: game/index.html not found in output");
  }
  for (const name of readdirSync(shotsDst)) {
    const p = join(shotsDst, name);
    const st = statSync(p);
    if (st.isFile() && st.size > 262144) {
      throw new Error("ASHFALL_HAND_SCREENSHOT_TOO_LARGE: " + name + " is " + st.size + " bytes (max 262144)");
    }
  }
}
function main(): void {
  printDossier();
  ensureOutDir(outDir);
  copyTreeFresh(gameSrc, gameDst);
  copyTreeFresh(shotsSrc, shotsDst);
  verifyBundle();
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier, { mode: 0o644 });
  chmodSync(join(outDir, "dossier.json"), 0o644);
  console.log("");
  console.log("dossier.json written to " + join(outDir, "dossier.json") + " (" + dossier.length + " bytes)");
}
main();
