/* Kalka digital — shared helpers for account / invoice / milestones / admin.
   Load AFTER the supabase-js script. Exposes window.KD. */
(function () {
  const SUPABASE_URL = 'https://lzrtgzhqfythmmjhgcph.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_VIXCu1Rlzb-Wu8l4SpeAJw_BVRsxaOV'; // public key, protected by row-level security

  // One shared client per page (avoids duplicate auth instances)
  const sb = window.__kdsb || (window.__kdsb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY));

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Safe element builder: text is always inserted as text, never HTML
  function el(tag, text, cls, attrs) {
    const n = document.createElement(tag);
    if (text != null && text !== '') n.textContent = text;
    if (cls) n.className = cls;
    if (attrs) Object.keys(attrs).forEach((k) => n.setAttribute(k, attrs[k]));
    return n;
  }
  function icon(name, cls) { return el('span', name, 'material-symbols-outlined' + (cls ? ' ' + cls : ''), { 'aria-hidden': 'true' }); }

  const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const num = (v) => { const x = parseFloat(String(v).replace(/[^0-9.]/g, '')); return isFinite(x) ? x : 0; };
  const fmtDate = (d, opts) => d ? new Date((String(d).length === 10 ? d + 'T00:00:00' : d)).toLocaleDateString('en-IN', opts || { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // days until next yearly occurrence of month/day (0 = today)
  function daysUntil(month, day) {
    const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(today.getFullYear(), month - 1, day);
    if (next < today) next = new Date(today.getFullYear() + 1, month - 1, day);
    return Math.round((next - today) / 86400000);
  }

  function waLink(phone, text) {
    let d = String(phone || '').replace(/\D/g, '');
    if (d.length === 10) d = '91' + d;
    if (!d) return '';
    return 'https://wa.me/' + d + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  // Stagger children with the .rise animation
  function stagger(container, selector) {
    const kids = selector ? container.querySelectorAll(selector) : container.children;
    Array.prototype.forEach.call(kids, (k, i) => { k.style.setProperty('--i', i); k.classList.add('rise'); });
  }

  // Count a money value up smoothly
  function countUp(node, to, ms) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { node.textContent = inr(to); return; }
    const start = performance.now(); ms = ms || 1100;
    (function tick(t) {
      const p = Math.min(1, (t - start) / ms); const e = 1 - Math.pow(1 - p, 4);
      node.textContent = inr(Math.round(to * e));
      if (p < 1) requestAnimationFrame(tick); else node.textContent = inr(to);
    })(start);
  }

  function toast(text, type) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = el('div', text, 'toast' + (type === 'error' ? ' bad' : ''), { role: 'status' });
    document.body.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 450); }, 3200);
  }

  async function getSettings() {
    const { data } = await sb.from('studio_settings').select('*').eq('id', 'main').maybeSingle();
    return data || {};
  }

  // UPI payment deep link: opens any UPI app with payee + amount filled in
  function upiUri(o) {
    const q = ['pa=' + encodeURIComponent(o.vpa).replace('%40', '@'), 'pn=' + encodeURIComponent(o.name || 'Kalka digital'), 'cu=INR'];
    if (o.amount > 0) q.push('am=' + Number(o.amount).toFixed(2));
    if (o.note) q.push('tn=' + encodeURIComponent(o.note));
    return 'upi://pay?' + q.join('&');
  }
  // Draws a QR into `target` (qrcode.js must be loaded). Output is library-generated SVG.
  function renderQr(target, text) {
    if (!window.qrcode) { target.textContent = 'QR unavailable'; return false; }
    const q = window.qrcode(0, 'M'); q.addData(text); q.make();
    target.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    return true;
  }

  function copy(text, btn, doneLabel) {
    const done = () => { if (!btn) return toast('Copied'); const o = btn.dataset.l || btn.textContent; btn.dataset.l = o; btn.textContent = doneLabel || 'Copied'; setTimeout(() => (btn.textContent = o), 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => toast('Could not copy', 'error')); else toast('Could not copy', 'error');
  }

  // dark by default on app screens, unless the visitor picked light
  if (!localStorage.getItem('kd-theme')) document.documentElement.setAttribute('data-theme', 'dark');

  window.KD = { sb, esc, el, icon, inr, num, fmtDate, MONTHS, daysUntil, waLink, stagger, countUp, toast, getSettings, upiUri, renderQr, copy };
})();
