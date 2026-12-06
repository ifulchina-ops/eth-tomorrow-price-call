// ETH Tomorrow: Sharpest Price Call Wins $3
// make.fun u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
//
// Writes one short ETH forecast (price call, thesis, invalidation) to
// /output/entry.txt. The gate allows 1-600 characters of UTF-8 text.
//
// Market basis at reprice time (19:46 WITA, 6 Dec 2026): ETH spot
// $1,407.90 (Binance via Finnhub). The 4-6 Dec liquidation flush
// printed a $1,243.20 capitulation wick, closed 5 Dec at $1,329.78,
// and reclaimed $1,400 intraday on 6 Dec (day high $1,422.73). The
// first entry called a relief bounce to $1,385 off a $1,319 basis;
// that bounce has already played out and spot now trades above the
// old call, so this reprice updates the call to the new structure:
// the $1,385-$1,414 breakdown shelf flipped to support, dips into
// the $1,390s bought, target the $1,434 resistance test, invalidation
// on an hourly close below $1,360.

import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY =
  'Call: ETH closes tomorrow (7 Dec) at $1,428. ' +
  'Spot $1,408 at 19:46 WITA 6 Dec after a capitulation wick to $1,243 and a same-day reclaim of $1,400 (day high $1,423): the $1,385-$1,414 breakdown shelf has flipped to support, lows keep rising, and dips into the $1,390s keep getting bought. ' +
  'Shorts crowded at the low still have to cover into thin Sunday books, so the path of least resistance is a test of $1,434 resistance. ' +
  'Invalidation: an hourly close below $1,360 means the reclaim failed and $1,330 retests.';

if (ENTRY.trim().length === 0) throw new Error('entry must not be empty');
if (ENTRY.length > 600) throw new Error(`entry is ${ENTRY.length} chars, gate allows 600`);

let outPath = '/output/entry.txt';
try {
  mkdirSync('/output', { recursive: true });
} catch {
  mkdirSync('output', { recursive: true });
  outPath = 'output/entry.txt';
}
writeFileSync(outPath, ENTRY, 'utf8');
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
