// Your Fridge Light Saw Everything at 3 A.M.
// Leftover named, excuse quoted, breakfast blame assigned,
// and the last clause turns: the dog has an alibi this time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3 a.m.: that's your brother's last cheesecake slice, you're " +
  "'just checking it's good,' and the dog gets blamed at " +
  "breakfast — shame he was asleep on camera.";

const length = [...entry].length;
if (length < 1 || length > 160 || entry.includes("\n")) {
  throw new Error(`gate: one line of at most 160 characters, got ${length}`);
}
for (const required of ["cheesecake", "just checking", "dog", "camera"]) {
  if (!entry.includes(required)) throw new Error(`missing: ${required}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
