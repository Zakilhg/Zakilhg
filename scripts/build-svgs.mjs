// Generates the animated header and stack SVGs in light and dark variants.
// Edit the CONTENT block, then run: node scripts/build-svgs.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const CONTENT = {
  name: "Zakaria Lahgaz",
  typed: "full-stack developer · laravel · react · next.js",
  meta: "Washington, DC area  ·  Freelancing since 2022  ·  Intern, Jan 2027",
  status: "open to opportunities",
  stack: [
    ["Front end", ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML/CSS"]],
    ["Back end", ["PHP", "Laravel", "Node.js", "Express", "REST APIs"]],
    ["Data & tools", ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "Git", "Vercel"]],
  ],
};

// Colors match zaklab.dev (app/globals.css).
const THEMES = {
  light: { bg: "#fafaf7", surface: "#ffffff", fg: "#17181a", muted: "#4b4e55", subtle: "#63666e", border: "#e2e2dc", accent: "#047857", soft: "#e3f3ea" },
  dark: { bg: "#0b0f14", surface: "#121821", fg: "#e8eaed", muted: "#b0b7c2", subtle: "#8d96a3", border: "#222b36", accent: "#34d399", soft: "#0f2a22" },
};

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function header(t) {
  const W = 1200, H = 320;
  const tx = 300;                     // text column x
  const fs = 26, cw = fs * 0.6;       // monospace char width
  const n = [...CONTENT.typed].length;
  const typedW = Math.round(n * cw);  // textLength pins the width so caret steps line up
  const typedX = tx + 30;
  const typeStart = 0.9, typeDur = +(n * 0.045).toFixed(2);
  const after = +(typeStart + typeDur).toFixed(2);
  const pillTextW = Math.round([...CONTENT.status].length * 15 * 0.6);
  const pillW = pillTextW + 54, pillX = W - 40 - pillW, dotX = pillX + 22;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="title desc">
<title id="title">${esc(CONTENT.name)}</title>
<desc id="desc">${esc(CONTENT.typed)}. ${esc(CONTENT.meta)}</desc>
<style>
  .name { font: 700 58px ${SANS}; fill: ${t.fg}; letter-spacing: -1px; animation: rise .7s cubic-bezier(.2,.7,.2,1) .15s backwards; }
  .prompt { font: 500 ${fs}px ${MONO}; fill: ${t.subtle}; animation: fade .3s ease .7s backwards; }
  .typed { font: 500 ${fs}px ${MONO}; fill: ${t.accent}; animation: type ${typeDur}s steps(${n}) ${typeStart}s backwards; }
  .caret { fill: ${t.accent}; transform: translateX(${typedW}px); animation: move ${typeDur}s steps(${n}) ${typeStart}s backwards, blink 1.1s step-end ${after}s infinite; }
  .meta { font: 400 20px ${SANS}; fill: ${t.muted}; animation: rise .6s ease ${after + 0.15}s backwards; }
  .zcaret { animation: blink 1.1s step-end infinite; }
  .logo { animation: pop .6s cubic-bezier(.2,.7,.2,1) backwards; transform-origin: 152px 160px; }
  .pill { animation: fade .5s ease ${after + 0.4}s backwards; }
  .pulse { transform-origin: ${dotX}px 58px; animation: pulse 2s ease-out ${after + 0.4}s infinite; }
  .pill-text { font: 500 15px ${MONO}; fill: ${t.accent}; }
  @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  @keyframes fade { from { opacity: 0; } }
  @keyframes pop { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: none; } }
  @keyframes type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
  @keyframes move { from { transform: translateX(0); } to { transform: translateX(${typedW}px); } }
  @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes pulse { 0% { opacity: .55; transform: scale(1); } 80%, 100% { opacity: 0; transform: scale(2.6); } }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; }
  }
</style>
<defs>
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${t.border}"/></pattern>
  <linearGradient id="fadeR" x1="0" x2="1"><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
  <mask id="dotMask"><rect width="${W}" height="${H}" fill="url(#fadeR)"/></mask>
  <clipPath id="card"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18"/></clipPath>
</defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="${t.bg}" stroke="${t.border}" stroke-width="2"/>
<g clip-path="url(#card)"><rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#dotMask)"/></g>

<g class="logo">
  <g transform="translate(72 80) scale(0.625)">
    <path fill="${t.fg}" d="M39.25 28H216.75V68L96.75 188H156.75V228H39.25V188L159.25 68H39.25Z"/>
    <path class="zcaret" fill="${t.accent}" d="M176.75 128H216.75V228H176.75Z"/>
  </g>
</g>

<text class="name" x="${tx}" y="150">${esc(CONTENT.name)}</text>
<text class="prompt" x="${tx}" y="204">$</text>
<text class="typed" x="${typedX}" y="204" textLength="${typedW}" lengthAdjust="spacingAndGlyphs">${esc(CONTENT.typed)}</text>
<rect class="caret" x="${typedX + 3}" y="182" width="13" height="28" rx="1.5"/>
<text class="meta" x="${tx}" y="252">${esc(CONTENT.meta)}</text>

<g class="pill">
  <rect x="${pillX}" y="40" width="${pillW}" height="36" rx="18" fill="${t.soft}"/>
  <circle class="pulse" cx="${dotX}" cy="58" r="5" fill="${t.accent}"/>
  <circle cx="${dotX}" cy="58" r="5" fill="${t.accent}"/>
  <text class="pill-text" x="${dotX + 16}" y="63" textLength="${pillTextW}" lengthAdjust="spacingAndGlyphs">${esc(CONTENT.status)}</text>
</g>
</svg>
`;
}

function stack(t) {
  const W = 1200, padX = 40, rowH = 64, top = 28;
  const labelW = 170, chipH = 36, gap = 10, fs = 16, cw = fs * 0.6, chipPad = 16;
  let i = 0, rows = "";
  CONTENT.stack.forEach(([label, items], r) => {
    const y = top + r * rowH;
    rows += `<text class="label" x="${padX}" y="${y + 24}">${esc(label)}</text>\n`;
    let x = padX + labelW;
    for (const item of items) {
      const w = Math.round([...item].length * cw + chipPad * 2);
      const d = (0.08 * i++).toFixed(2);
      rows += `<g class="chip" style="animation-delay:${d}s"><rect x="${x}" y="${y}" width="${w}" height="${chipH}" rx="8"/><text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" textLength="${w - chipPad * 2}" lengthAdjust="spacingAndGlyphs">${esc(item)}</text></g>\n`;
      x += w + gap;
    }
  });
  const H = top * 2 + CONTENT.stack.length * rowH - (rowH - chipH);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="title">
<title id="title">Tech stack: ${esc(CONTENT.stack.map(([l, it]) => `${l}: ${it.join(", ")}`).join("; "))}</title>
<style>
  .label { font: 600 15px ${MONO}; fill: ${t.subtle}; text-transform: uppercase; letter-spacing: 1px; }
  .chip { animation: in .45s cubic-bezier(.2,.7,.2,1) backwards; }
  .chip rect { fill: ${t.surface}; stroke: ${t.border}; stroke-width: 1.5; }
  .chip text { font: 500 ${fs}px ${MONO}; fill: ${t.fg}; }
  @keyframes in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .chip { animation: none; } }
</style>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="${t.bg}" stroke="${t.border}" stroke-width="2"/>
${rows}</svg>
`;
}

mkdirSync(new URL("../assets/", import.meta.url), { recursive: true });
for (const [name, t] of Object.entries(THEMES)) {
  writeFileSync(new URL(`../assets/header-${name}.svg`, import.meta.url), header(t));
  writeFileSync(new URL(`../assets/stack-${name}.svg`, import.meta.url), stack(t));
}
console.log("Wrote assets/header-{light,dark}.svg and assets/stack-{light,dark}.svg");
