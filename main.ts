// ETH Tomorrow: Sharpest Price Call Wins $3
// make.fun u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
//
// Writes one short ETH forecast (price call, thesis, invalidation) to
// /output/entry.txt. The gate allows 1-600 characters of UTF-8 text.
//
// Market basis at build time (03:35 WITA, 6 Dec 2026): ETH spot
// $1,318.80 (CoinGecko), -15.19% over 24h. Daily closes ran $1,647
// (2 Dec) -> $1,614 (3 Dec) -> $1,414 (4 Dec), with a $1,243 intraday
// low and roughly $42.8B of 24h volume: a three-day liquidation flush.
// The call is a relief bounce toward the $1,385-$1,414 breakdown shelf
// as forced sellers exhaust and crowded shorts cover; an hourly close
// below $1,240 invalidates it.

import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY =
  'Call: ETH rises to $1,385 tomorrow (7 Dec). ' +
  'Spot is $1,319 at 03:35 WITA 6 Dec, down 15.2% in 24h after closes of $1,647, $1,614, $1,414 — a three-day liquidation flush that printed a $1,243 intraday low on $42.8B volume. ' +
  'A flush this size exhausts forced sellers: leveraged longs are out, shorts are crowded at the low, funding has flattened — tomorrow\'s marginal flow is short covering, not fresh selling. ' +
  'Reclaiming $1,330 forces covers toward the $1,385–$1,414 breakdown shelf. ' +
  'Invalidation: an hourly close below $1,240 means the flush is unfinished and this call is wrong.';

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
