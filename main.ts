import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I need is-odd because my 4,812 transitive dependencies all agree checking one number myself would be an unmaintainable act of independence — plus its 37 friends.";
const maxChars = 200;
if (text.length < 1 || text.length > maxChars) throw new Error(`entry length ${text.length} outside 1-${maxChars}`);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);
