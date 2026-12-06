import { readdir, writeFile } from 'node:fs/promises';

// Read real files at dev/build time. Gaps and mixed extensions keep their real names.
const directory = new URL('../public/sequence/', import.meta.url);
const names = (await readdir(directory)).filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name));
names.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
if (!names.length) throw new Error('Place the original sequence images in public/sequence/.');
await writeFile(new URL('../src/frames.json', import.meta.url), JSON.stringify(names, null, 2) + '\n');
console.log(`Sequence: ${names.length} images, ${names[0]} → ${names.at(-1)}`);
