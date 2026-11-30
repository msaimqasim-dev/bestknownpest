import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';

const stage = process.argv[2] || 'after';
const out = join(tmpdir(), 'bk-visual-review', stage);
await mkdir(out, { recursive: true });
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  try {
    const file = req.url === '/' ? 'index.html' : '.' + req.url;
    const data = await readFile(file);
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Math.min(Number(range[2] || data.length - 1), data.length - 1);
      res.writeHead(206, { 'Content-Type': mime[extname(file)], 'Content-Range': `bytes ${start}-${end}/${data.length}`, 'Accept-Ranges': 'bytes' });
      res.end(data.subarray(start, end + 1));
    } else {
      res.writeHead(200, { 'Content-Type': mime[extname(file)] });
      res.end(data);
    }
  } catch {
    res.writeHead(req.url === '/favicon.ico' ? 204 : 404).end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const profile = await mkdtemp(join(tmpdir(), 'bk-qa-profile-'));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--remote-debugging-port=0', '--no-first-run', '--disable-background-networking',
  '--disable-gpu', '--hide-scrollbars', '--mute-audio', '--user-data-dir=' + profile, 'about:blank'
], { windowsHide: true, stdio: 'ignore' });
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  let port;
  for (let i = 0; i < 60 && !port; i++) {
    await pause(250);
    port = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').then(value => value.split('\n')[0], () => '');
  }
  assert(port, 'Chrome debugging port unavailable');
  const pages = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(5000) }).then(res => res.json());
  const ws = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let serial = 0, loaded;
  const pending = new Map();
  const issues = [];
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.method === 'Page.loadEventFired') loaded?.();
    if (msg.method === 'Runtime.exceptionThrown') issues.push(msg.params.exceptionDetails.text);
    if (msg.method === 'Network.responseReceived' && msg.params.response.status >= 400) issues.push(msg.params.response.url);
    if (msg.id) {
      const { resolve, reject, timer } = pending.get(msg.id);
      clearTimeout(timer);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  };
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++serial;
    const timer = setTimeout(() => reject(new Error(method + ' timed out')), 8000);
    pending.set(id, { resolve, reject, timer });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async fn => {
    const r = await call('Runtime.evaluate', { expression: '(' + fn + ')()', awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Network.enable');
  const navigate = async (width, motion = 'reduce') => {
    await call('Emulation.setDeviceMetricsOverride', { width, height: width < 600 ? 800 : 900, deviceScaleFactor: 1, mobile: width < 600 });
    await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: motion }] });
    const wait = new Promise(resolve => { loaded = resolve; });
    await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
    await Promise.race([wait, pause(1800)]);
  };
  const screenshot = async (name, clip) => {
    const r = await call('Page.captureScreenshot', { format: 'jpeg', quality: 88, ...(clip ? { captureBeyondViewport: true, clip } : {}) });
    await writeFile(join(out, name + '.jpg'), Buffer.from(r.data, 'base64'));
  };
  for (const width of [1440, 1280, 1024, 768, 390, 320]) {
    await navigate(width);
    const report = await evaluate(async () => {
      const visible = el => !!el?.getClientRects().length;
      const images = [...document.images].filter(visible);
      images.forEach(img => { img.loading = 'eager'; });
      await Promise.race([Promise.all(images.map(img => img.decode().catch(() => {}))), new Promise(r => setTimeout(r, 1500))]);
      const overflowing = [...document.querySelectorAll('body *')].filter(el => {
        if (!visible(el) || el.matches('option, svg, svg *')) return false;
        const r = el.getBoundingClientRect();
        return r.width && (r.left < -1 || r.right > document.documentElement.clientWidth + 1);
      }).map(el => el.id || el.className || el.tagName);
      const header = [...document.querySelectorAll('.site-header > *')].filter(visible).map(el => el.getBoundingClientRect());
      const overlap = header.some((a, i) => header.slice(i + 1).some(b => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
      const options = [...document.querySelector('#pest').options].map(option => option.value);
      return { width: innerWidth, content: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight, overflowing, overlap,
        brokenImages: images.filter(img => !img.naturalWidth).map(img => img.src),
        brokenAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(a => visible(a) && !visible(document.querySelector(a.hash))).map(a => a.hash),
        hiddenContent: ['#videos', '#reviews', '.newsletter', '.hero-rating'].every(s => !visible(document.querySelector(s))),
        formFields: ['Bats', 'Skunks', 'Raccoons or squirrels'].every(value => options.includes(value)) && !!document.querySelector('#inspection-date') };
    });
    console.log(JSON.stringify(report));
    assert.equal(report.width, width);
    assert.equal(report.scrollWidth, report.content);
    assert.deepEqual([report.overflowing, report.brokenImages, report.brokenAnchors], [[], [], []]);
    assert(!report.overlap && report.hiddenContent && report.formFields);
    await screenshot(width + '-hero');
    const sections = await evaluate(() => {
      const selectors = ['.social-proof', '#services', '#about', '#how-it-works', '#service-area', '#resources', '#faq', '#contact', '.site-footer'];
      return selectors.map(s => {
        const r = document.querySelector(s).getBoundingClientRect();
        return { name: s.slice(1), y: Math.floor(r.top), height: Math.ceil(r.height) + 1 };
      });
    });
    const whole = { x: 0, y: 0, width: report.content, height: report.height, scale: width <= 390 ? .7 : .46 };
    await screenshot(width + '-page', whole);
    if ([1440, 768, 390, 320].includes(width)) {
      for (const { name, y, height } of sections) {
        await screenshot(width + '-' + name, { x: 0, y, width: report.content, height, scale: width === 1440 ? .8 : 1 });
      }
    }
  }
  if (stage !== 'before') {
    await navigate(1345);
    const breakpoint = await evaluate(() => {
      const header = document.querySelector('.site-header');
      const nav = header.querySelector('#primary-nav');
      const brand = header.querySelector('.brand').getBoundingClientRect();
      const menu = nav.getBoundingClientRect();
      const request = header.querySelector('.header-request').getBoundingClientRect();
      return !nav.hidden && brand.right <= menu.left && menu.right <= request.left
        && document.documentElement.scrollWidth === document.documentElement.clientWidth;
    });
    assert(breakpoint, 'Desktop header fit above the mobile breakpoint');
    await navigate(390);
    await evaluate(() => {
      document.querySelector('.menu-toggle').click();
      document.querySelectorAll('.nav-group')[0].querySelector('summary').click();
    });
    await screenshot('390-menu');
    await navigate(1440);
    await evaluate(() => document.querySelectorAll('.nav-group')[4].querySelector('summary').click());
    await screenshot('1440-menu');
    await navigate(390, 'no-preference');
    await pause(650);
    const motion = await evaluate(async () => {
      const video = document.querySelector('.hero-video');
      const toggle = document.querySelector('.hero-video-toggle');
      const playing = !video.paused && video.currentTime > 0;
      toggle.click();
      const paused = video.paused;
      toggle.click();
      await new Promise(resolve => setTimeout(resolve, 200));
      return playing && paused && !video.paused;
    });
    const mobile = await evaluate(async () => {
      const toggle = document.querySelector('.menu-toggle');
      const nav = document.querySelector('#primary-nav');
      toggle.focus();
      toggle.click();
      const group = nav.querySelectorAll('details')[2];
      group.querySelector('summary').click();
      const shortcut = group.querySelector('[data-pest]');
      shortcut.focus();
      const fits = nav.getBoundingClientRect().bottom < document.querySelector('.mobile-actions').getBoundingClientRect().top;
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      const disclosure = !group.open && document.activeElement === group.querySelector('summary');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      const closes = nav.hidden && document.activeElement === toggle;
      toggle.click();
      group.querySelector('summary').click();
      shortcut.click();
      await new Promise(resolve => setTimeout(resolve, 450));
      const pest = document.querySelector('#pest');
      const prefill = pest.value === 'Wildlife' && nav.hidden && document.activeElement.id === 'contact';
      pest.value = 'Bats';
      pest.dispatchEvent(new Event('change'));
      shortcut.click();
      const manualSelection = pest.value === 'Bats';
      const faq = [...document.querySelectorAll('.faq details:not([hidden])')];
      faq[1].querySelector('summary').click();
      const accordion = faq.length === 5 && faq[1].open && !faq[0].open;
      const form = document.querySelector('.contact-form');
      const required = !form.checkValidity();
      for (const [id, value] of Object.entries({ 'first-name': 'Preview', 'last-name': 'Check', phone: '7815550100', email: 'preview@example.com', city: 'Tewksbury', 'inspection-date': '2026-12-04' })) {
        document.getElementById(id).value = value;
      }
      form.requestSubmit();
      const service = !form.querySelector('.form-status').hidden && form.querySelector('.form-status').textContent.includes('unavailable');
      const newsletter = document.querySelector('.newsletter');
      newsletter.querySelector('[name=email]').value = 'preview@example.com';
      newsletter.requestSubmit();
      const mail = newsletter.hidden && !newsletter.querySelector('.form-status').hidden;
      scrollTo(0, document.documentElement.scrollHeight);
      await new Promise(resolve => setTimeout(resolve, 200));
      const footerFits = document.querySelector('.site-footer').getBoundingClientRect().bottom <= document.querySelector('.mobile-actions').getBoundingClientRect().top + 1;
      return { fits, disclosure, closes, prefill, manualSelection, accordion, required, service, mail, footerFits };
    });
    await navigate(1440);
    const desktop = await evaluate(async () => {
      const groups = [...document.querySelectorAll('.nav-group')];
      const fits = groups.every(group => {
        group.querySelector('summary').click();
        const rect = group.querySelector('.nav-submenu').getBoundingClientRect();
        return group.open && rect.left >= 0 && rect.right <= document.documentElement.clientWidth;
      });
      groups.at(-1).querySelector('a[href="#blog"]').click();
      await new Promise(resolve => setTimeout(resolve, 450));
      const header = document.querySelector('.site-header');
      const anchor = location.hash === '#blog' && header.classList.contains('is-sticky') && document.activeElement.id === 'blog';
      return { fits, anchor, reducedMotion: document.querySelector('.hero-video-toggle').hidden };
    });
    console.log({ motion, mobile, desktop, issues });
    assert(motion && Object.values(mobile).every(Boolean) && Object.values(desktop).every(Boolean));
  }
  assert.deepEqual(issues, []);
  ws.close();
} finally {
  chrome.kill();
  server.close();
  await pause(400);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
