import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// A dog's Yelp review of its owner: rating first, specific household
// complaints in dog logic, then the reason it stays — all in one line.
const LINE =
  "Three stars: he says 'last treat,' then pays a second one if I sigh loud enough, bans me from the grey sofa I own by smell, and cries into my neck on bad days. Renewing my lease for life.";

if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
