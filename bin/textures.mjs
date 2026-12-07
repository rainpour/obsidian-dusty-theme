// Writes the grain into theme.css as SVG data URIs for light and dark.
import fs from 'node:fs';
import path from 'node:path';

const theme = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'theme.css');

const svg = (width, height, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>${body}</svg>`).replace(/'/g, '%27')}")`;

// Sparse specks of dust that show only where the noise peaks above the threshold.
function grain([r, g, b], strength, threshold = 0.68) {
  const lift = strength / (1 - threshold) * 2;
  const matrix = `0 0 0 0 ${r / 255} 0 0 0 0 ${g / 255} 0 0 0 0 ${b / 255} ${lift} 0 0 0 ${-lift * threshold}`;
  return svg(180, 180, `<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' seed='3' stitchTiles='stitch'/><feColorMatrix values='${matrix}'/></filter><rect width='100%' height='100%' filter='url(#n)'/>`);
}

const modes = {
  light: { specks: grain([120, 88, 45], 0.55) },
  dark: { specks: grain([225, 190, 125], 0.3) }
};

let css = fs.readFileSync(theme, 'utf8');
for (const [mode, { specks }] of Object.entries(modes)) {
  css = css.replace(new RegExp(`(\\.theme-${mode} \\{[\\s\\S]*?)  --dusty-specks: .*\\n`), `$1  --dusty-specks: ${specks};\n`);
}
fs.writeFileSync(theme, css);
console.log(`Wrote the grain into theme.css: ${(css.length / 1024).toFixed(1)} KB`);
