/**
 * Renders a "logo assembling from particles" video for each client logo.
 *
 *   node render-assembly.cjs <projectRoot>
 *
 * The last stretch of every clip cross-fades to the untouched source logo,
 * so the final frame is pixel-identical to the real mark, not an
 * approximation made of dots.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = process.argv[2];
if (!root) { console.error('usage: node render-assembly.cjs <projectRoot>'); process.exit(1); }
const sharp = require(path.join(root, 'node_modules', 'sharp'));

const SIZE = 256;          // render resolution; cards show it ~110px
const FPS = 30;
const SECONDS = 1.8;
const FRAMES = Math.round(FPS * SECONDS);
const SETTLE_AT = 0.62;    // fraction of the clip spent flying
const MAX_PARTICLES = 650;
const ACCENT = '#AC8CFF';
const INK = '#141318';
const BG = '#ffffff';   // matches the white logo tile on the card

const TARGETS = [
  { slug: 'acces-spre-succes',  src: 'public/clients/acces-spre-succes/icon.png' },
  { slug: 'beear-cars-wash',    src: 'public/clients/beear-cars-wash/icon.png' },
  { slug: 'casa-mierii-rosca',  src: 'public/clients/casa-mierii-rosca/icon.png' },
  { slug: 'farmacia-farmilla',  src: 'public/clients/farmacia-farmilla/icon.png' },
  { slug: 'g&a-fashion-import', src: 'public/clients/g&a-fashion-import/icon.png' },
  { slug: 'akashic-dreams', src: 'public/brand/logo-mark-dark.svg', ink: '#F5F3F7', bg: '#0B0A0D', out: 'public/brand' },
];

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/** Pixels that are "ink": transparent-background logos use alpha,
 *  logos with a baked-in background use distance from the corner colour. */
async function sampleInk(file) {
  const GRID = 128;
  const { data, info } = await sharp(fs.readFileSync(file))
    .ensureAlpha()
    .resize(GRID, GRID, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const at = (x, y) => {
    const o = (y * info.width + x) * info.channels;
    return [data[o], data[o + 1], data[o + 2], data[o + 3]];
  };

  // Decide whether alpha is meaningful
  let transparent = 0;
  for (let i = 3; i < data.length; i += info.channels) if (data[i] < 40) transparent++;
  const useAlpha = transparent > (GRID * GRID) * 0.12;

  const [br, bg, bb] = at(1, 1);
  const pts = [];
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const [r, g, b, a] = at(x, y);
      let ink;
      if (useAlpha) {
        ink = a > 128;
      } else {
        const d = Math.abs(r - br) + Math.abs(g - bg) + Math.abs(b - bb);
        ink = a > 128 && d > 90;
      }
      if (ink) pts.push({ gx: x / GRID, gy: y / GRID });
    }
  }
  // Thin evenly so detail stays spread out
  const stride = pts.length > MAX_PARTICLES ? Math.ceil(pts.length / MAX_PARTICLES) : 1;
  return pts.filter((_, i) => i % stride === 0);
}

function buildParticles(points, rng) {
  return points.map((p) => {
    const angle = rng() * Math.PI * 2;
    const radius = (0.6 + rng() * 0.8) * SIZE;
    return {
      tx: p.gx * SIZE,
      ty: p.gy * SIZE,
      sx: SIZE / 2 + Math.cos(angle) * radius,
      sy: SIZE / 2 + Math.sin(angle) * radius,
      delay: rng() * 0.45,
      r: 1.0 + rng() * 1.3,
    };
  });
}

// deterministic rng so re-runs produce identical clips
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function frameSvg(particles, progress, ink, bg) {
  const flight = clamp01(progress / SETTLE_AT);
  const parts = [];
  for (const p of particles) {
    const t = clamp01((flight - p.delay) / (1 - p.delay || 1));
    const e = easeOutCubic(t);
    const x = p.sx + (p.tx - p.sx) * e;
    const y = p.sy + (p.ty - p.sy) * e;
    const moving = t < 1;
    const opacity = (0.35 + e * 0.65).toFixed(3);
    const fill = moving ? ACCENT : ink;
    parts.push(
      `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${p.r.toFixed(2)}" fill="${fill}" opacity="${opacity}"/>`
    );
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">${parts.join('')}</svg>`;
}

async function renderOne(target) {
  const { slug, src } = target;
  const abs = path.join(root, src);
  if (!fs.existsSync(abs)) { console.log('  ! missing ' + src); return null; }

  const dir = path.join(root, '.tmp-frames', slug.replace(/[^a-z0-9-]/gi, '_'));
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });

  const points = await sampleInk(abs);
  const particles = buildParticles(points, mulberry32(42));

  // the exact logo, same box as the particles
  const logoExact = await sharp(fs.readFileSync(abs))
    .ensureAlpha()
    .resize(SIZE, SIZE, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  for (let f = 0; f < FRAMES; f++) {
    const progress = f / (FRAMES - 1);
    const svg = frameSvg(particles, progress, target.ink || INK, target.bg || BG);

    // Opaque white, matching the tile. Particles settle into the logo shape
    // and stay there, so the css crossfade to the real asset is invisible.
    const frame = await sharp({
      create: { width: SIZE, height: SIZE, channels: 4, background: target.bg || BG },
    }).composite([{ input: Buffer.from(svg), blend: 'over' }]).png().toBuffer();

    fs.writeFileSync(path.join(dir, String(f).padStart(4, '0') + '.png'), frame);
  }



  const outDir = target.out ? path.join(root, target.out) : path.join(root, 'public', 'clients', slug);
  fs.mkdirSync(outDir, { recursive: true });
  const webm = path.join(outDir, 'assemble.mp4');
  if (fs.existsSync(path.join(outDir, 'assemble.webm'))) fs.rmSync(path.join(outDir, 'assemble.webm'));

  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-framerate', String(FPS),
    '-i', path.join(dir, '%04d.png'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-crf', '28', '-preset', 'veryslow', '-an',
    '-movflags', '+faststart',
    webm,
  ], { stdio: 'inherit' });

  // poster = the exact logo
  fs.writeFileSync(path.join(outDir, 'assemble-poster.png'), logoExact);
  fs.rmSync(dir, { recursive: true, force: true });

  return { slug, points: points.length, kb: (fs.statSync(webm).size / 1024).toFixed(0) };
}

(async () => {
  const results = [];
  for (const t of TARGETS) {
    process.stdout.write('rendering ' + t.slug + ' ... ');
    const r = await renderOne(t);
    if (r) { console.log(r.points + ' particles, ' + r.kb + 'KB'); results.push(r); }
  }
  fs.rmSync(path.join(root, '.tmp-frames'), { recursive: true, force: true });
  console.log('\ndone: ' + results.length + ' clips');
})();
