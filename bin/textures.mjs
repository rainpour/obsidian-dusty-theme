// Writes the grain and stain textures into theme.css as SVG data URIs for light and dark.
import fs from 'node:fs';
import path from 'node:path';

const theme = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'theme.css');

const svg = (width, height, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>${body}</svg>`).replace(/'/g, '%27')}")`;

// Rough edges for a stain by pushing its outline about with noise.
const rough = (id, scale, frequency, seed) => `<filter id='${id}' x='-20%' y='-20%' width='140%' height='140%'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='3' seed='${seed}'/><feDisplacementMap in='SourceGraphic' scale='${scale}'/><feGaussianBlur stdDeviation='0.6'/></filter>`;

// Fine sand whose grains show only where the noise peaks.
function grain([r, g, b], strength) {
  const matrix = `0 0 0 0 ${r / 255} 0 0 0 0 ${g / 255} 0 0 0 0 ${b / 255} ${2 * strength} 0 0 0 ${-strength}`;
  return svg(180, 180, `<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='3' stitchTiles='stitch'/><feColorMatrix values='${matrix}'/></filter><rect width='100%' height='100%' filter='url(#n)'/>`);
}

// A cup's ring left by coffee: a darker broken rim and a faint wash inside.
function coffee([r, g, b], alpha) {
  const color = `rgb(${r},${g},${b})`;
  return svg(260, 260, `<defs>${rough('c', 9, 0.035, 7)}</defs><g filter='url(#c)' fill='none' stroke='${color}'>
<circle cx='130' cy='130' r='88' fill='${color}' fill-opacity='${alpha * 0.18}' stroke-opacity='${alpha}' stroke-width='3.5' stroke-dasharray='420 26 60 40'/>
<circle cx='136' cy='126' r='84' stroke-opacity='${alpha * 0.45}' stroke-width='1.5' stroke-dasharray='120 60 200 90'/></g>`);
}

// An ink blot with a couple of drops flicked from it.
function ink([r, g, b], alpha) {
  const color = `rgb(${r},${g},${b})`;
  return svg(120, 90, `<defs>${rough('i', 12, 0.08, 11)}</defs><g filter='url(#i)' fill='${color}' fill-opacity='${alpha}'>
<ellipse cx='42' cy='46' rx='15' ry='12'/><circle cx='72' cy='34' r='3.5'/><circle cx='84' cy='56' r='2'/><circle cx='26' cy='68' r='2.5'/></g>`);
}

const modes = {
  light: { sand: grain([130, 98, 52], 0.5), stains: `${coffee([140, 95, 45], 0.2)}, ${ink([55, 42, 34], 0.13)}` },
  dark: { sand: grain([225, 190, 125], 0.22), stains: `${coffee([205, 155, 95], 0.1)}, ${ink([0, 0, 0], 0.4)}` }
};

let css = fs.readFileSync(theme, 'utf8');
for (const [mode, { sand, stains }] of Object.entries(modes)) {
  css = css.replace(new RegExp(`(\\.theme-${mode} \\{[\\s\\S]*?)  --dusty-sand: .*\\n(  --dusty-stains: .*\\n)?`), `$1  --dusty-sand: ${sand};\n  --dusty-stains: ${stains};\n`);
}
fs.writeFileSync(theme, css);
console.log(`Wrote the grain and stains into theme.css: ${(css.length / 1024).toFixed(1)} KB`);
