// One Pack, One Seriously Upgraded Bowl
// Writes a single witty one-liner about turning one pack of instant
// noodles into a full-blown feast bowl, to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry =
  "One pack of instant noodles, one egg, and a sprig of spring onion — suddenly my 3am snack is wearing a tablecloth and demanding a Michelin star.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(entry);
