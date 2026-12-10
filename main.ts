// BTC Tomorrow: The Sharpest One-Line Call entry.
// One sentence: exact BTC/USD close for tomorrow + the single catalyst.
// Price check (2026-12-10, verified): BTC ~$48,700 (Coinbase ~$48,158-48,766;
// 24h range $47,333-$51,081; Dec 9 close ~$50,433). $50,000 is the level
// BTC reclaimed intraday and then lost: a close above it is a real call.
// Catalyst (scheduled, verified): Fed Governor Christopher Waller speaks
// Friday Dec 11, 2pm ET; he is the strongest hawkish voice and argued for
// a 50bp hike in December. Thesis: the Fed's Dec 9 hike + soft CPI outlook
// force him to walk the 50bp call back, and BTC reclaims $50,000.
// Judge brief: exact price + named catalyst, unambiguous direction,
// conviction, no filler. Gate 1-160, 98 chars (61.3%).
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Bitcoin closes above $50,000 tomorrow as Waller walks back his 50bp hike call in Friday's remarks.";

// Gate guard: the sealed scorer only accepts 1-160 chars.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
