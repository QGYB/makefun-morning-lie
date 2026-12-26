import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's 6:40 and my bus isn't till 7:22, so I can lie here till the radiator clicks and still be early.";

const MAX_CODE_POINTS = 240;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("Invalid entry: the sentence is empty or only whitespace.");
  }
  const chars = Array.from(text);
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Invalid entry: ${chars.length} code points exceeds the limit of ${MAX_CODE_POINTS}.`,
    );
  }
  for (const ch of chars) {
    if (LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0) as number)) {
      throw new Error("Invalid entry: the sentence contains a line-break character.");
    }
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
