(() => {
  const root = document.documentElement;
  if (!root.classList.contains('ki')) return;
  // x, y, width, height of each layer inside the 1864 x 778 logo
  const parts = { top: [629, 0, 719, 94], name: [0, 435, 1864, 309], est: [838, 744, 187, 34], lion: [625, 76, 619, 423] };
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const mix = (a, b, t) => a + (b - a) * t;
  const rect = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
  const place = (el, r) => Object.assign(el.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
  let overlay, frame, done = false;

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(frame);
    root.classList.add('ki-done');
    root.classList.remove('ki', 'ki-run');
    if (overlay) overlay.remove();
    removeEventListener('resize', finish);
  }

  async function start() {
    const nav = document.querySelector('.navbar');
    const mark = nav && nav.querySelector('.navbar-brand img');
    if (!mark) return finish();

    overlay = document.createElement('div');
    overlay.id = 'ki';
    overlay.setAttribute('aria-hidden', 'true');
    // Directional blur: the two numbers are the horizontal and vertical blur radius
    overlay.innerHTML = '<svg width="0" height="0"><defs>' + ['box', 'lion'].map(n =>
      `<filter id="ki-${n}" x="-30%" y="-100%" width="160%" height="300%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0"/></filter>`
    ).join('') + '</defs></svg><div class="box"></div>' +
      Object.keys(parts).map(n => `<img class="${n}" src="assests%201/${n}.png" alt="">`).join('');
    overlay.addEventListener('click', finish);

    const wait = ms => new Promise(r => setTimeout(r, ms));
    await Promise.race([Promise.all([...overlay.querySelectorAll('img'), mark].map(i => i.decode()).concat(document.fonts.ready)), wait(3000)]).catch(() => {});
    if (done) return;
    document.body.appendChild(overlay);
    root.classList.add('ki-run');
    addEventListener('resize', finish);

    const $ = s => overlay.querySelector(s);
    const box = $('.box'), lion = $('img.lion');
    const blurs = { box: $('#ki-box feGaussianBlur'), lion: $('#ki-lion feGaussianBlur') };

    const vw = overlay.clientWidth, vh = overlay.clientHeight;
    const s = Math.min(vw * .9 / 1864, vh * .7 / 778, .55);
    const ox = (vw - 1864 * s) / 2, oy = (vh - 778 * s) / 2;
    const at = n => ({ x: ox + parts[n][0] * s, y: oy + parts[n][1] * s, w: parts[n][2] * s, h: parts[n][3] * s });
    ['top', 'name', 'est'].forEach(n => place($('img.' + n), at(n)));

    const toRect = el => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
    const navR = toRect(nav), markR = toRect(mark);
    const midNav = { ...navR, y: (vh - navR.h) / 2 };
    const midMark = { ...markR, y: midNav.y + (markR.y - navR.y) };
    const full = { x: -2, y: -2, w: vw + 4, h: vh + 4 };
    const style = getComputedStyle(nav);
    const radius = parseFloat(style.borderTopLeftRadius);

    const prev = {};
    function blur(name, el, r, dt) {
      const p = prev[name] || r;
      const k = .55 * 16.7 / Math.max(dt, 8);
      const max = Math.min(14, r.h * .18);
      const bx = Math.min(max, Math.abs(r.x + r.w / 2 - p.x - p.w / 2) * k);
      const by = Math.min(max, Math.abs(r.y + r.h / 2 - p.y - p.h / 2) * k);
      prev[name] = r;
      blurs[name].setAttribute('stdDeviation', `${bx.toFixed(1)} ${by.toFixed(1)}`);
      el.style.filter = bx + by > .6 ? `url(#ki-${name})` : 'none';
    }

    let t0, last, morphing = false;
    function tick(now) {
      t0 = t0 || now;
      const t = now - t0, dt = now - (last || now);
      last = now;

      // 0.9s hold, then the lettering sweeps away from the lion
      [['top', 0, -1], ['name', 0, 1], ['est', 0, 1.6]].forEach(([n, dx, dy], i) => {
        const q = clamp((t - 900 - i * 60) / 550), e = q * q * q, img = $('img.' + n);
        img.style.transform = `translate(${dx}px, ${dy * e * 70}px) scaleY(${1 + e * .15})`;
        img.style.opacity = 1 - q;
        img.style.filter = q ? `blur(${e * 9}px)` : 'none';
      });

      // 1.45s: close into the navbar shape. 2.55s: fly to the top
      const a = ease(clamp((t - 1450) / 900)), b = ease(clamp((t - 2550) / 750));
      const boxR = b ? rect(midNav, navR, b) : rect(full, midNav, a);
      const lionR = b ? rect(midMark, markR, b) : rect(at('lion'), midMark, a);
      place(box, boxR);
      box.style.borderRadius = radius * a + 'px';
      place(lion, lionR);
      if (b) blur('box', box, boxR, dt); else prev.box = boxR;
      blur('lion', lion, lionR, dt);
      overlay.classList.toggle('open', a > .2);

      // 3.3s: take on the navbar's own colour, then hand over
      if (t > 3300 && !morphing) {
        morphing = true;
        box.style.filter = lion.style.filter = 'none';
        box.style.transition = 'background-color .4s, border-color .4s, box-shadow .4s';
        box.style.backgroundColor = style.backgroundColor;
        box.style.borderColor = style.borderTopColor;
        box.style.boxShadow = style.boxShadow;
      }
      if (t < 3750) frame = requestAnimationFrame(tick); else finish();
    }
    frame = requestAnimationFrame(tick);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
