// SPDX-License-Identifier: MIT
// Prediction: Solana's lowest price in the next 24 hours (v2).
// Live context at build time (2026-12-09 ~06:30 WIB, CoinGecko):
// SOL $60.08, 24h low $58.63, 24h high $61.09, +0.83% 24h.
// Draft call: a shallow sweep just below the 24h low after the
// failed $62.23 bounce unwinds.
// Revised call: sharpen to $58.15 — a precise stop-sweep under the
// $58.63 24h low, with dip buyers defending the $58 round number.
// One exact number, one concrete level, no hedge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });

const line =
  "$58.15 — SOL sweeps the $58.63 24h low as the failed $62.23 bounce unwinds; dip buyers defend $58.\n";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
