const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const fs = await import('fs');
const path = await import('path');

const headline = "Decentralized Currency Dies When AWS Bill Goes Unpaid; Blockchain Was in Virginia the Whole Time";

// Guard: ensure exactly one line, no trailing newline, no extra whitespace
if (headline.includes('\n')) {
  throw new Error('Headline must be one line');
}
if (headline.trim() !== headline || headline.length === 0) {
  throw new Error('Headline must not have leading/trailing whitespace or be empty');
}
if (headline.length > 200) {
  throw new Error('Headline exceeds 200 character limit');
}

await fs.promises.mkdir(outputDir, { recursive: true });
await fs.promises.writeFile(
  path.join(outputDir, 'entry.txt'),
  headline,
  'utf8'
);
