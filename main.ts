// Wi-Fi Password Punchline Sprint — one line of comedy about Wi-Fi passwords.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I asked Grandma for the Wi-Fi password and she whispered 'the cat is dead' — that wasn't the password, that was just the news.";

if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`entry must be a single line of 1-140 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} characters) to ${outDir}`);
