// One-Star Reviews of Planet Earth
// make.fun competition: u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b
//
// A one-star review of Earth, written like an app-store complaint.
// Praise the graphics first, so the one star lands harder, then the
// grievance: one quiet Tuesday, ruined by an unasked-for update
// called Monday. The joke is that the planet ships updates you
// cannot decline, and nobody ever reads the release notes.

const ENTRY =
  "Great graphics, terrible customer service — I asked for one quiet Tuesday and got a software update called 'Monday.'";

// The gate for this bounty is 1 to 159 characters of UTF-8 text, not
// only whitespace, and the entry must stay one line. Refuse to write
// an entry that cannot pass it.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-159 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
