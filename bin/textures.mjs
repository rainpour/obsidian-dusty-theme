// Writes the grain and the browning's mottle into theme.css as SVG data URIs for light and dark.
import fs from 'node:fs';
import path from 'node:path';

const theme = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'theme.css');

const svg = (width, height, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>${body}</svg>`).replace(/'/g, '%27')}")`;

// Fine sand whose grains show only where the noise peaks.
function grain([r, g, b], strength) {
  const matrix = `0 0 0 0 ${r / 255} 0 0 0 0 ${g / 255} 0 0 0 0 ${b / 255} ${2 * strength} 0 0 0 ${-strength}`;
  return svg(180, 180, `<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='3' stitchTiles='stitch'/><feColorMatrix values='${matrix}'/></filter><rect width='100%' height='100%' filter='url(#n)'/>`);
}

// Blotches of browning to mask the window's edges with so they brown unevenly like old paper's.
function mottle() {
  return svg(420, 420, `<filter id='m' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.011' numOctaves='3' seed='5' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -0.45'/></filter><rect width='100%' height='100%' filter='url(#m)'/>`);
}

const modes = {
  light: { sand: grain([130, 98, 52], 0.5) },
  dark: { sand: grain([225, 190, 125], 0.22) }
};

let css = fs.readFileSync(theme, 'utf8');
for (const [mode, { sand }] of Object.entries(modes)) {
  css = css.replace(new RegExp(`(\\.theme-${mode} \\{[\\s\\S]*?)  --dusty-sand: .*\\n`), `$1  --dusty-sand: ${sand};\n`);
}
css = css.replace(/  --dusty-mottle: .*\n/, `  --dusty-mottle: ${mottle()};\n`);
fs.writeFileSync(theme, css);
console.log(`Wrote the grain and mottle into theme.css: ${(css.length / 1024).toFixed(1)} KB`);
