const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const fs = await import('fs');
const path = await import('path');

const HEADLINE = "Decentralized Currency Dies When AWS Bill Goes Unpaid; Blockchain Was in Virginia the Whole Time";

function validateHeadline(text) {
  if (text.includes('\n')) {
    throw new Error('Headline must be one line');
  }
  if (text.trim() !== text || text.length === 0) {
    throw new Error('Headline must not have leading/trailing whitespace or be empty');
  }
  if (text.length > 200) {
    throw new Error('Headline exceeds 200 character limit');
  }
}

validateHeadline(HEADLINE);

await fs.promises.mkdir(outputDir, { recursive: true });
const entryPath = path.join(outputDir, 'entry.txt');
await fs.promises.writeFile(entryPath, HEADLINE, 'utf8');

// Read-back verification: ensure written bytes match exactly
const writtenContent = await fs.promises.readFile(entryPath, 'utf8');
if (writtenContent !== HEADLINE) {
  throw new Error(`Read-back verification failed: written content does not match HEADLINE`);
}
