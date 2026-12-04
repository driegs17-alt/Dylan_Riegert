// Renders FAÇADES poster animations to MP4 (1080 × 1350, 30 fps) for Instagram.
// Needs Node with Playwright, ffmpeg, and a server at the repo root:
//   python3 -m http.server 4001          (from the repo root)
//   node tools/poster-video/render.js out/            (all six)
//   node tools/poster-video/render.js out/ lisbon     (one city)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');

const OUT = path.resolve(process.argv[2] || 'out');
const ONLY = process.argv[3];
const CITIES = ['charleston', 'amsterdam', 'lisbon', 'paris', 'havana', 'jaipur'];
const FPS = 30, SECONDS = 6.5;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const city of CITIES.filter(c => !ONLY || c === ONLY)) {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    await page.goto('http://localhost:4001/tools/poster-video/?city=' + city);
    await page.waitForFunction(() => window.READY === true);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'facades-'));
    const frames = Math.round(FPS * SECONDS);
    for (let f = 0; f < frames; f++) {
      await page.evaluate(s => window.setFrame(s), f / FPS);
      await page.screenshot({ path: path.join(dir, String(f).padStart(4, '0') + '.png') });
    }
    const n = CITIES.indexOf(city) + 1;
    const file = path.join(OUT, `FACADES_0${n}_${city}_4x5.mp4`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.png'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', file]);
    fs.rmSync(dir, { recursive: true, force: true });
    console.log('wrote', file);
    await page.close();
  }
  await browser.close();
})();
