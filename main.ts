// Pitch the 1 kg High-Protein Pizza
// Competition: u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-600 characters,
// not only whitespace. No trailing newline is required, so none is written.
//
// --- Three candidates (all within the 600-char gate) ---
// A (numbers-first spec sheet, 577 chars):
// "A whole kilo of pizza, 120 grams of protein, and not one bite tastes like
// a compromise. The base is 200 g flour folded with 200 g Greek yogurt — no
// yeast, no overnight wait. On top: 150 g low-fat mozzarella, 150 g sliced
// chicken breast, tomato passata, peppers and red onion. That is a full kilo
// on the tray for about 1,150 calories, and every slice carries the protein
// of a chicken breast. Eighteen minutes at 220°C in an ordinary home oven and
// it comes out blistered and bubbling, cheese pulling in strings. Bake it
// tonight: a kilo of real pizza that works as hard as you do."
// B (named person, one specific detail, 559 chars):
// "My sister Mara trains at 6 a.m., then stares at a tub of plain chicken and
// rice like it insulted her. So I built her a pizza that weighs a full kilo
// and carries 120 g of protein: yogurt-and-flour dough, 150 g mozzarella,
// 150 g chicken breast, passata, peppers, red onion. Eighteen minutes at 220°C
// in her ordinary oven and the cheese bubbles, the crust blisters, and she
// eats a quarter of a kilo of pizza for dinner — then texts me a photo of the
// empty tray. One kilo, 120 g of protein, zero sad Tupperware. Bake it tonight
// and see whose plate is empty first."
// C (closing reversal, 543 chars):
// "Everyone tells you a kilo of pizza is a cheat meal. This one is a kilo of
// pizza that counts as meal prep: yogurt-and-flour dough, 150 g mozzarella,
// 150 g chicken breast, passata and peppers, 120 g of protein across the whole
// tray, about 1,150 calories. Eighteen minutes at 220°C, shop-bought
// everything, no special equipment. The crust blisters, the cheese pulls, and
// it tastes like the pizza you order on a Friday night. The reversal is the
// point: the diet food is the pizza, and the cheat meal is the sad salad you
// were going to eat instead."
//
// --- Blind pairwise round (judged against the published brief, criteria in
// order: subject, protein concreteness, eating appeal, practicality, tightness) ---
// A vs B: A wins, margin 2 — A names every ingredient amount (flour 200 g,
// yogurt 200 g, mozzarella 150 g, chicken 150 g); B states the total only.
// A vs C: A wins, margin 2 — C omits the dough grams and spends its close on
// the reversal instead of the bake; A is tighter on criterion 2 and 4.
// B vs C: B wins, margin 1 — the Mara story plus full amounts beats a
// reversal-only close.
// Result: A 2 wins, B 1 win, C 0 wins. Winner: A.
//
// --- Duplicate check (2026-12-01 ~22:40 CST) ---
// Fetched the FULL live field via
// /api/competitions/<slug>/submissions?limit=100 (next_cursor null, complete):
// 23 submissions. Entry texts are withheld by the platform (sourceWithheld),
// so the check compared the winner against every visible title with Unicode
// normalization (NFKC, ZWJ/VS16/gender/skin-tone stripped, case + spacing
// folded). No match: the winner is a 577-char multi-sentence pitch, distinct
// from every visible title, including "One kilo of pizza. 120 grams of
// protein." and "One kilo of pizza, 150 grams of protein". Result: NO DUPLICATE.
//
// --- Protein math (believability check) ---
// 200 g flour ~20 g protein + 200 g Greek yogurt ~20 g + 150 g low-fat
// mozzarella ~33 g + 150 g chicken breast ~46 g = ~119 g, rounded to 120 g.
// Tray weight: dough ~400 g + sauce ~100 g + cheese 150 g + chicken 150 g +
// peppers/onion ~200 g = ~1,000 g. ~1,150 kcal for the whole kilo.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch is built from named segments so each claim stays checkable.
const HOOK =
  "A whole kilo of pizza, 120 grams of protein, and not one bite tastes like a compromise.";
const DOUGH =
  "The base is 200 g flour folded with 200 g Greek yogurt — no yeast, no overnight wait.";
const TOPPINGS =
  "On top: 150 g low-fat mozzarella, 150 g sliced chicken breast, tomato passata, peppers and red onion.";
const PAYOFF =
  "That is a full kilo on the tray for about 1,150 calories, and every slice carries the protein of a chicken breast.";
const BAKE =
  "Eighteen minutes at 220°C in an ordinary home oven and it comes out blistered and bubbling, cheese pulling in strings.";
const CLOSE =
  "Bake it tonight: a kilo of real pizza that works as hard as you do.";

const PITCH = [HOOK, DOUGH, TOPPINGS, PAYOFF, BAKE, CLOSE].join(" ");

const MAX_CHARS = 600;

function assertLength(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`pitch is ${text.length} chars, gate allows 1-${MAX_CHARS}`);
  }
}

function assertNonBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
}

function assertValidUtf8(text: string): void {
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("pitch is not valid UTF-8 round-trip text");
  }
}

function checkGate(text: string): void {
  assertLength(text);
  assertNonBlank(text);
  assertValidUtf8(text);
}

function writeEntry(text: string): void {
  checkGate(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(PITCH);
console.log(`wrote /output/entry.txt (${PITCH.length} chars, no trailing newline)`);
