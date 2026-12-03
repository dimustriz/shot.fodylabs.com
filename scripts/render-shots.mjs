import { execSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = 'public/shots';
mkdirSync(OUT, { recursive: true });

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{font:16px/1.5 -apple-system,'Segoe UI',Roboto,sans-serif}
.shot{position:relative;width:1280px;height:800px;overflow:hidden;background:#f4f4f5}
.content{position:absolute;inset:0;padding:56px}
.toolbar{position:absolute;top:18px;left:50%;transform:translateX(-50%);background:rgba(28,28,30,.96);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:7px 10px;display:flex;flex-direction:column;gap:6px;box-shadow:0 12px 32px rgba(0,0,0,.28);z-index:10;color:#fff}
.trow{display:flex;align-items:center;gap:2px}
.tool{width:30px;height:26px;display:flex;align-items:center;justify-content:center;border-radius:6px;color:#d7d7dc;font-size:13px}
.tool.on{background:#D63B1F;color:#fff}
.sep{width:1px;height:18px;background:rgba(255,255,255,.18);margin:0 4px}
.sw{width:14px;height:14px;border-radius:50%;border:2px solid transparent}
.sw.on{border-color:#fff}
.size{font:12px ui-monospace,monospace;color:#b9b9c0;padding:2px 6px;border:1px solid rgba(255,255,255,.15);border-radius:5px}
.sel{position:absolute;border:2px solid #007AFF;border-radius:2px;z-index:5;background:rgba(0,122,255,.06)}
.sel .h{position:absolute;width:8px;height:8px;background:#fff;border:1.5px solid #007AFF;border-radius:2px}
.arr{position:absolute;z-index:6;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}
.cap{position:absolute;z-index:6;background:rgba(28,28,30,.96);color:#fff;font-size:14px;font-weight:600;padding:5px 10px;border-radius:6px;border:1px solid rgba(255,255,255,.14);box-shadow:0 6px 18px rgba(0,0,0,.3)}
.step{position:absolute;z-index:6;width:28px;height:28px;border-radius:50%;background:#D63B1F;color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(214,59,31,.5);border:2px solid #fff}
.beautify{position:absolute;z-index:4;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.pin{position:absolute;z-index:6;background:#fff;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.35);overflow:hidden}
.pin .bar{height:34px;background:#f1f1f3;display:flex;align-items:center;padding:0 12px;font-size:12px;color:#8e8e93;border-bottom:1px solid #e5e5ea}
.pix{display:inline-block;background:#dbeafe;color:#dbeafe;border-radius:3px}
`;

const TOOLS = `
<div class="trow">
  <span class="tool on">▣</span><span class="tool">➜</span><span class="tool">↗</span>
  <span class="tool">╱</span><span class="tool">◯</span><span class="tool">▭</span>
  <span class="tool">🖍</span><span class="tool">◐</span><span class="tool">T</span>
  <span class="sep"></span><span class="tool">↺</span><span class="tool">↻</span>
</div>
<div class="trow">
  <span class="size">840×420 px</span>
  <span class="sep"></span>
  <span class="sw on" style="background:#FF3B30"></span>
  <span class="sw" style="background:#FF9500"></span>
  <span class="sw" style="background:#FFCC00"></span>
  <span class="sw" style="background:#34C759"></span>
  <span class="sw" style="background:#007AFF"></span>
  <span class="sw" style="background:#AF52DE"></span>
</div>`;

const sel = (l, t, w, h) => `<div class="sel" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"><span class="h" style="left:-5px;top:-5px"></span><span class="h" style="right:-5px;top:-5px"></span><span class="h" style="left:-5px;bottom:-5px"></span><span class="h" style="right:-5px;bottom:-5px"></span></div>`;

const arrow = (x1, y1, x2, y2, color = '#FF2D55', thickness = 5) => {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return '';
  const ux = dx / len, uy = dy / len;       // направление
  const nx = -uy, ny = ux;                   // нормаль
  const sw = thickness * 0.15;               // тонкий хвост (tapered)
  const ew = thickness;                      // толстое основание
  const hl = thickness * 4.5;                // длина наконечника
  const hw = thickness * 3.5;                // ширина наконечника

  const bx = x2 - ux * hl, by = y2 - uy * hl; // основание наконечника
  const P = [
    [x1 - nx * sw / 2, y1 - ny * sw / 2],
    [x1 + nx * sw / 2, y1 + ny * sw / 2],
    [bx + nx * ew / 2, by + ny * ew / 2],
    [x2 + nx * hw / 2, y2 + ny * hw / 2],
    [x2 + ux * hl, y2 + uy * hl],
    [x2 - nx * hw / 2, y2 - ny * hw / 2],
    [bx - nx * ew / 2, by - ny * ew / 2],
  ];
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const l = Math.min(...xs) - 6, t = Math.min(...ys) - 6;
  const w = Math.max(...xs) - Math.min(...xs) + 12;
  const h = Math.max(...ys) - Math.min(...ys) + 12;
  const d = P.map((p, i) => (i === 0 ? 'M' : 'L') + (p[0] - l).toFixed(1) + ',' + (p[1] - t).toFixed(1)).join(' ') + 'Z';
  return `<svg class="arr" style="left:${l}px;top:${t}px" width="${w}" height="${h}"><path d="${d}" fill="${color}"/></svg>`;
};

const caption = (l, t, text) => `<div class="cap" style="left:${l}px;top:${t}px">${text}</div>`;
const step = (l, t, n) => `<div class="step" style="left:${l}px;top:${t}px">${n}</div>`;

// --- Фоновые «снимки» контента ---
const codeEditor = `
<div class="content" style="background:#1e1e2e;color:#cdd6f4;font:14px/1.7 ui-monospace,monospace;padding:64px 56px 48px">
  <div style="color:#89b4fa">const <span style="color:#f9e2af">captureRegion</span> <span style="color:#94e2d5">=</span> <span style="color:#89b4fa">async</span> (rect) <span style="color:#94e2d5">=&gt;</span> {</div>
  <div style="padding-left:20px">await <span style="color:#f9e2af">warpCursor</span>(rect.center);</div>
  <div style="padding-left:20px"><span style="color:#89b4fa">const</span> shot <span style="color:#94e2d5">=</span> await <span style="color:#f9e2af">screenshot</span>(rect);</div>
  <div style="padding-left:20px"><span style="color:#89b4fa">return</span> <span style="color:#f9e2af">annotate</span>(shot);</div>
  <div style="color:#89b4fa">};</div>
  <div style="height:16px"></div>
  <div style="color:#6c7086">// drag to select · draw pixel-perfect arrows</div>
  <div style="color:#6c7086">// ⌘C copy · ⌘S save</div>
  <div style="height:28px"></div>
  <div style="color:#f38ba8">→ ship the onboarding screenshots today</div>
  <div style="color:#a6e3a1">✓ local-first · no cloud · no account</div>
</div>`;

const dashboard = `
<div class="content" style="background:#f8fafc;padding:64px 56px 48px;color:#0f172a">
  <div style="font-size:26px;font-weight:800">Weekly overview</div>
  <div style="color:#64748b;margin-bottom:28px">Screenshots · annotations · exports</div>
  <div style="display:flex;gap:18px">${['Captures','Annotations','Exports'].map((t, i) => `<div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:22px;flex:1"><div style="color:#94a3b8;font-size:13px">${t}</div><div style="font-size:32px;font-weight:800">${[1284, 932, 401][i]}</div><div style="color:#34c759;font-size:13px">▲ ${[12, 8, 21][i]}%</div></div>`).join('')}</div>
  <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:24px;margin-top:18px">
    <div style="color:#94a3b8;font-size:13px;margin-bottom:14px">Captures by day</div>
    <svg width="100%" height="150" viewBox="0 0 600 150"><polyline points="0,110 60,90 120,95 180,60 240,70 300,40 360,50 420,25 480,35 540,15 600,20" fill="none" stroke="#D63B1F" stroke-width="3"/></svg>
  </div>
</div>`;

const settingsPage = `
<div class="content" style="background:#f6f7f9;padding:64px 56px 48px;color:#0f172a">
  <div style="font-size:22px;font-weight:800;margin-bottom:22px">API credentials</div>
  <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px;max-width:640px">
    <div style="color:#94a3b8;font-size:13px;margin-bottom:6px">Paddle API key</div>
    <div style="font:14px ui-monospace,monospace;background:#f1f5f9;border-radius:8px;padding:10px 12px">live_8f3a91c7d0e24b6a<span class="pix">9c1f42e7a6</span></div>
  </div>
  <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px;max-width:640px;margin-top:14px">
    <div style="color:#94a3b8;font-size:13px;margin-bottom:6px">Webhook secret</div>
    <div style="font:14px ui-monospace,monospace;background:#f1f5f9;border-radius:8px;padding:10px 12px">whsec_<span class="pix">d4e7a2f10b</span></div>
  </div>
  <div style="margin-top:18px;color:#64748b;font-size:14px">🔒 Privacy Shield blurs secrets in one tap</div>
</div>`;

const browser = `
<div class="content" style="background:#e9ecef;padding:60px 56px 48px">
  <div style="background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.12);overflow:hidden">
    <div style="height:44px;background:#fafafa;border-bottom:1px solid #e5e5ea;display:flex;align-items:center;padding:0 14px;gap:8px">
      <span style="width:11px;height:11px;border-radius:50%;background:#ff5f57"></span>
      <span style="width:11px;height:11px;border-radius:50%;background:#febc2e"></span>
      <span style="width:11px;height:11px;border-radius:50%;background:#28c840"></span>
      <span style="flex:1;background:#f1f1f3;border-radius:6px;height:26px;line-height:26px;padding:0 10px;color:#8e8e93;font-size:12px;margin-left:6px">docs.fodylabs.com</span>
    </div>
    <div style="padding:40px 44px;color:#0f172a">
      <div style="font-size:24px;font-weight:800">Getting started</div>
      <div style="color:#64748b;margin:10px 0 22px">Capture a region, annotate, and share in seconds.</div>
      <div style="background:#f8fafc;border-radius:10px;padding:16px;font:13px/1.7 ui-monospace,monospace">⌘⇧S — capture region<br>⌘C — copy · ⌘S — save</div>
    </div>
  </div>
</div>`;

const shots = {
  'hero': `<div class="shot">${codeEditor}${sel(120, 250, 360, 250)}${arrow(520, 310, 640, 440)}${caption(660, 440, 'Fix this query')}<div class="toolbar">${TOOLS}</div></div>`,
  'beautify': `<div class="shot" style="background:linear-gradient(135deg,#fdecea,#eef2ff)">${browser}<div class="beautify" style="left:140px;top:150px;width:1000px;height:540px;background:linear-gradient(135deg,#fff,#f6f7f9);border:1px solid #e5e7eb"></div><div class="toolbar">${TOOLS}</div></div>`,
  'privacy-shield': `<div class="shot">${settingsPage}<div class="toolbar">${TOOLS}</div></div>`,
  'pin': `<div class="shot">${browser}<div class="pin" style="left:760px;top:90px;width:420px"><div class="bar">📌 FodyShot</div><div style="padding:16px;font:13px/1.6 ui-monospace,monospace">⌘⇧S — capture<br>⌘C — copy</div></div><div class="toolbar">${TOOLS}</div></div>`,
  'steps': `<div class="shot">${dashboard}${step(190, 320, '1')}${step(430, 320, '2')}${step(670, 320, '3')}<div class="toolbar">${TOOLS}</div></div>`,
};

function render(name, body) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
  const htmlPath = `/tmp/fodyshot-${name}.html`;
  const pngPath = `/tmp/fodyshot-${name}.png`;
  writeFileSync(htmlPath, html);
  execSync(`"${CHROME}" --headless --disable-gpu --screenshot="${pngPath}" --window-size=1280,800 --hide-scrollbars "${htmlPath}"`, { stdio: 'ignore' });
  sharp(pngPath).webp({ quality: 90 }).toFile(`${OUT}/${name}.webp`);
  console.log('✓', name);
}

for (const [name, body] of Object.entries(shots)) render(name, body);
console.log('done →', OUT);

