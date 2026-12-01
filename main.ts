// Funniest Robot Vacuum Dating Bio — "I eat crumbs, dodge commitment, and always come crawling back to my dock at 2%." (79 characters)
const entry = "I eat crumbs, dodge commitment, and always come crawling back to my dock at 2%.";

const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 160 || entry.trim().length === 0) {
  throw new Error(
    `Entry must be 1 to 160 characters and include at least one non-whitespace character (got ${characterCount}).`,
  );
}

const fs = require("node:fs/promises");
const path = require("node:path");

async function writeEntry() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(path.resolve(outputDir, "entry.txt"), entry, "utf8");
}

writeEntry().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
