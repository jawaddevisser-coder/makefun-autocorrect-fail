import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I texted my boss 'I'll be there in a sec' and autocorrect sent 'I'll be there in a sock.' He replied: 'Dress code noted.'";

// Self-check: the sealed gate wants 1-199 chars, one line, not only whitespace.
if (LINE.length === 0 || LINE.length > 199 || LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(`line must be 1-199 chars, single line (got ${LINE.length})`);
}

// Thematic guard: an autocorrect fail needs both the intended word and the
// mangled one, or there is no joke.
if (!LINE.includes("sec") || !LINE.includes("sock")) {
  throw new Error("fail must show the intended word and the autocorrected word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
