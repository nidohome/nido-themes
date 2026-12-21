// Packt einen Theme-Ordner in eine Datei, die man in Nido unter Aussehen, „Datei installieren“ einspielt.
//   node pack.mjs mein-theme   →   mein-theme.nido-theme
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('Aufruf: node pack.mjs <ordner>'); process.exit(1); }
const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
const files = Object.fromEntries(readdirSync(dir).filter((f) => f !== 'manifest.json' && !f.startsWith('.')).map((f) => [f, readFileSync(join(dir, f)).toString('base64')]));
writeFileSync(`${manifest.id}.nido-theme`, JSON.stringify({ nido: 1, kind: 'theme', manifest, files }));
console.log(`${manifest.id}.nido-theme ist fertig (${Object.keys(files).length} Dateien)`);
