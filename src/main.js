import '@fontsource-variable/archivo/wdth.css';
import './styles/main.css';
import { vehicles, vehicleBySlug, fullName, peso, seatsLabel } from './data/vehicles.js';
import { site } from './data/site.js';
import { widthsFor } from './data/gallery.js';

document.documentElement.classList.add('js');

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const icon = (name) => `<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
const credit = (p) =>
  p?.credit
    ? `<p class="photo-credit">Model photo for reference: <a href="${p.credit.source}" target="_blank" rel="noopener">${String(p.credit.author).replace(/</g, '&lt;')}</a>, ${p.credit.license}, via Wikimedia Commons</p>`
    : '';
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function picture(img, sizes = '100vw') {
  const widths = widthsFor(img.src);
  const set = (ext) => widths.map((w) => `/images/${img.src}-${w}.${ext} ${w}w`).join(', ');
  return `<picture><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/images/${img.src}-${widths.at(-1)}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${img.w}" height="${img.h}" alt="${escapeHtml(img.alt)}" decoding="async"></picture>`;
}

/* ---------------------------------------------------------------- header */

const header = $('[data-header]');
const toggle = $('[data-nav-toggle]');
const mobileNav = $('[data-mobile-nav]');

function setMenu(open) {
  if (!toggle) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileNav.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobileNav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

let ticking = false;
function onScroll() {
  header?.classList.toggle('is-scrolled', header.getBoundingClientRect().top <= 0 && window.scrollY > 40);
  if (document.body.dataset.page === 'home') spy();
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

// Scroll spy for the one-page home layout.
const spyTargets = ['home', 'vehicles', 'services', 'about', 'contact'].map((id) => [id, document.getElementById(id)]).filter(([, el]) => el);
let currentSpy = '';
function spy() {
  const line = window.innerHeight * 0.35;
  let current = 'home';
  for (const [id, el] of spyTargets) if (el.getBoundingClientRect().top <= line) current = id;
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact';
  if (current === currentSpy) return;
  currentSpy = current;
  $$('[data-nav]').forEach((a) => {
    const on = a.dataset.nav === current;
    a.classList.toggle('is-current', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}
onScroll();

/* ---------------------------------------------------------------- fleet */

const chips = $$('[data-filter]');
const stage = $('[data-stage]');
const desktop = window.matchMedia('(min-width: 1081px)');

function selectVehicle(slug, { scroll = false } = {}) {
  $$('.vehicle', stage).forEach((el) => el.classList.toggle('is-active', el.dataset.vehicle === slug));
  $$('[data-select]').forEach((b) => {
    const on = b.dataset.select === slug;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  if (scroll && desktop.matches) {
    const top = stage.getBoundingClientRect().top;
    if (top < 0) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

$$('[data-select]').forEach((b) => b.addEventListener('click', () => selectVehicle(b.dataset.select, { scroll: true })));

chips.forEach((chip) =>
  chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    $$('.vehicle', stage).forEach((el) => (el.hidden = f !== 'all' && el.dataset.category !== f));
    $$('.showroom-selector li').forEach((li) => (li.hidden = f !== 'all' && li.dataset.category !== f));
    const active = $('.vehicle.is-active', stage);
    if (!active || active.hidden) {
      const first = $$('.vehicle', stage).find((el) => !el.hidden);
      if (first) selectVehicle(first.dataset.vehicle);
    }
  })
);

/* ---------------------------------------------------------------- vehicle dialog */

const vdialog = $('[data-vdialog]');
const vbody = $('[data-vdialog-body]');
let lastTrigger = null;

function openVehicle(slug, trigger) {
  const v = vehicleBySlug(slug);
  if (!v || !vdialog) return;
  lastTrigger = trigger || null;
  const list = (items) => `<ul class="ticks">${items.map((t) => `<li>${icon('check')}<span>${escapeHtml(t)}</span></li>`).join('')}</ul>`;
  const main = v.photos.length
    ? picture(v.photos[0], '(min-width: 820px) 540px, 100vw')
    : `<div class="vphoto-placeholder" role="img" aria-label="Photo of the ${escapeHtml(fullName(v))} not yet published"><img class="placeholder-logo" src="/images/logo-cj-car-rentals-192.png" alt="" width="96" height="96"><p><strong>${escapeHtml(v.name)}</strong><br>Photos available on request</p></div>`;
  const thumbs =
    v.photos.length > 1
      ? `<div class="vd-thumbs">${v.photos
          .map((p, i) => `<button type="button" data-thumb="${i}" aria-pressed="${i === 0}" aria-label="Show photo ${i + 1}"><img src="/images/${p.src}-${widthsFor(p.src)[0]}.jpg" alt="" width="84" height="63"></button>`)
          .join('')}</div>`
      : '';
  vbody.innerHTML = `
    <button class="vd-close" type="button" data-vd-close aria-label="Close vehicle details">${icon('x')}</button>
    <div class="vd-top">
      <div class="vd-media">
        <div class="vd-main" data-vd-main>${main}</div>${thumbs}${credit(v.photos[0])}
      </div>
      <div class="vd-intro">
        <p class="eyebrow">${v.type}</p>
        <h2 id="vdialog-title">${escapeHtml(fullName(v))}</h2>
        <p class="vd-summary-text">${escapeHtml(v.summary)}</p>
        <ul class="vspecs">
          <li>${icon('users')}<span>${seatsLabel(v)}</span></li>
          ${v.transmission ? `<li>${icon('gearbox')}<span>${v.transmission}</span></li>` : ''}
          ${v.color ? `<li>${icon('car')}<span>${escapeHtml(v.color)}</span></li>` : ''}
          <li>${icon('key')}<span>Self-drive or with driver</span></li>
        </ul>
        ${v.rate ? `<p class="vrate"><span class="vrate-from">From</span> <strong>${peso(v.rate)}</strong><span class="vrate-unit">/day</span></p>` : `<p class="vrate vrate-contact"><strong>Contact for Rates</strong></p>`}
        <p class="vd-note">${v.rate ? 'Published starting rate. Fuel not included. CJ Car Rentals confirms your final rate.' : 'Send an inquiry for this vehicle\'s current rate. Fuel not included.'}</p>
        <div class="vd-actions">
          <a class="btn btn-yellow" href="#book" data-inquire="${v.slug}">Book This Vehicle ${icon('arrow')}</a>
          <a class="btn btn-outline" href="/vehicles/${v.slug}/">Full vehicle page</a>
        </div>
      </div>
    </div>
    <div class="vd-lists">
      ${v.why.length ? `<div><h3>Why rent this vehicle</h3>${list(v.why)}</div>` : ''}
      ${v.features.length ? `<div><h3>Features</h3>${list(v.features)}</div>` : ''}
      ${v.idealFor.length ? `<div><h3>Ideal for</h3>${list(v.idealFor)}</div>` : ''}
    </div>`;
  $$('[data-thumb]', vbody).forEach((b) =>
    b.addEventListener('click', () => {
      $('[data-vd-main]', vbody).innerHTML = picture(v.photos[+b.dataset.thumb], '(min-width: 820px) 540px, 100vw');
      $$('[data-thumb]', vbody).forEach((t) => t.setAttribute('aria-pressed', String(t === b)));
    })
  );
  vdialog.showModal();
  $('[data-vd-close]', vbody).focus();
}

function closeVehicle() {
  if (vdialog?.open) vdialog.close();
}
vdialog?.addEventListener('click', (e) => {
  if (e.target === vdialog || e.target.closest('[data-vd-close]')) closeVehicle();
});
vdialog?.addEventListener('close', () => lastTrigger?.focus({ preventScroll: true }));

document.addEventListener('click', (e) => {
  const d = e.target.closest('[data-details]');
  if (d) { e.preventDefault(); openVehicle(d.dataset.details, d); return; }
  const inq = e.target.closest('[data-inquire]');
  if (inq) {
    const form = $('[data-booking-form]');
    if (!form) return;
    e.preventDefault();
    closeVehicle();
    showStep(form, 'details');
    form.elements.vehicle.value = inq.dataset.inquire;
    form.elements.vehicle.dispatchEvent(new Event('change', { bubbles: true }));
    goToBooking();
  }
});

function goToBooking(focusName = false) {
  const target = document.getElementById('book');
  if (!target) return;
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  if (history.replaceState) history.replaceState(null, '', '#book');
  if (focusName) setTimeout(() => $('[data-booking-form]')?.elements.fullName.focus({ preventScroll: true }), 450);
}

/* ---------------------------------------------------------------- dates */

const pad = (n) => String(n).padStart(2, '0');
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const parseDate = (s) => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtDate = (s) => parseDate(s)?.toLocaleDateString('en-PH', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) ?? '';
const fmtTime = (s) => { if (!s) return ''; const [h, m] = s.split(':').map(Number); return new Date(2000, 0, 1, h, m).toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' }); };
const daysBetween = (a, b) => Math.max(1, Math.round((parseDate(b) - parseDate(a)) / 86400000));

function linkDates(pickup, ret) {
  if (!pickup || !ret) return;
  pickup.min = todayISO();
  ret.min = todayISO();
  pickup.addEventListener('change', () => {
    ret.min = pickup.value || todayISO();
    if (ret.value && pickup.value && ret.value < pickup.value) ret.value = pickup.value;
  });
}

/* ---------------------------------------------------------------- quick inquiry */

const quick = $('[data-quick-form]');
if (quick) {
  linkDates(quick.elements.pickupDate, quick.elements.returnDate);
  quick.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('[data-quick-error]', quick);
    const { vehicle, rentalType, pickupDate, returnDate } = quick.elements;
    err.textContent = '';
    if (pickupDate.value && pickupDate.value < todayISO()) { err.textContent = 'The pickup date cannot be in the past.'; pickupDate.focus(); return; }
    if (pickupDate.value && returnDate.value && returnDate.value < pickupDate.value) { err.textContent = 'The return date must be on or after the pickup date.'; returnDate.focus(); return; }
    const form = $('[data-booking-form]');
    showStep(form, 'details');
    if (vehicle.value) form.elements.vehicle.value = vehicle.value;
    if (rentalType.value) $$('input[name="rentalType"]', form).forEach((r) => (r.checked = r.value === rentalType.value));
    if (pickupDate.value) form.elements.pickupDate.value = pickupDate.value;
    if (returnDate.value) form.elements.returnDate.value = returnDate.value;
    form.elements.pickupDate.dispatchEvent(new Event('change', { bubbles: true }));
    form.dispatchEvent(new Event('input', { bubbles: true }));
    goToBooking(true);
  });
}

/* ---------------------------------------------------------------- booking form */

const phoneOk = (v) => {
  const d = v.replace(/[\s\-().]/g, '');
  return /^(09\d{9}|\+?639\d{9})$/.test(d) || /^\+\d{8,15}$/.test(d);
};
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function showStep(form, step) {
  if (!form) return;
  $$('[data-step]', form).forEach((s) => (s.hidden = s.dataset.step !== step));
}

function initBookingForm(form) {
  const el = form.elements;
  const errorsBox = $('[data-form-errors]', form);
  const estimate = $('[data-estimate]', form);
  linkDates(el.pickupDate, el.returnDate);

  // Pre-select a vehicle from ?vehicle=slug
  const qs = new URLSearchParams(location.search).get('vehicle');
  if (qs && vehicleBySlug(qs)) el.vehicle.value = qs;

  const rules = [
    { name: 'fullName', err: 'f-name-err', test: (f) => f.fullName.value.trim().length >= 2, msg: 'Please enter your full name.' },
    { name: 'phone', err: 'f-phone-err', test: (f) => phoneOk(f.phone.value.trim()), msg: 'Enter a valid mobile number, for example 0917 123 4567.' },
    { name: 'email', err: 'f-email-err', test: (f) => emailOk(f.email.value.trim()), msg: 'Enter a valid email address, for example name@gmail.com.' },
    { name: 'vehicle', err: 'f-vehicle-err', test: (f) => !!f.vehicle.value, msg: 'Choose a vehicle, or let us recommend one.' },
    { name: 'rentalType', err: 'f-type-err', test: () => !!$('input[name="rentalType"]:checked', form), msg: 'Choose self-drive or with driver.' },
    {
      name: 'pickupDate',
      err: 'f-pickup-err',
      test: (f) => !!f.pickupDate.value && f.pickupDate.value >= todayISO(),
      msg: (f) => (f.pickupDate.value ? 'The pickup date cannot be in the past.' : 'Choose your pickup date.'),
    },
    {
      name: 'returnDate',
      err: 'f-return-err',
      test: (f) => !!f.returnDate.value && (!f.pickupDate.value || f.returnDate.value >= f.pickupDate.value),
      msg: (f) => (f.returnDate.value ? 'The return date must be on or after the pickup date.' : 'Choose your return date.'),
    },
    { name: 'pickupLocation', err: 'f-location-err', test: (f) => !!f.pickupLocation.value, msg: 'Choose a pickup location.' },
    { name: 'destination', err: 'f-destination-err', test: (f) => !!f.destination.value, msg: 'Choose where you will be traveling.' },
    { name: 'ack', err: 'f-ack-err', test: (f) => f.ack.checked, msg: 'Please confirm you understand this is an inquiry, not a confirmed booking.' },
  ];

  const fieldEls = (name) => (name === 'rentalType' ? $$('input[name="rentalType"]', form) : [el[name]]);

  function check(rule, show = true) {
    const ok = rule.test(el);
    const errEl = document.getElementById(rule.err);
    const msg = typeof rule.msg === 'function' ? rule.msg(el) : rule.msg;
    if (show) {
      errEl.textContent = ok ? '' : msg;
      fieldEls(rule.name).forEach((f) => {
        f.setAttribute('aria-invalid', String(!ok));
        if (!ok) f.setAttribute('aria-describedby', rule.err); else f.removeAttribute('aria-describedby');
      });
      if (rule.name === 'rentalType') $('.segmented', form).classList.toggle('is-invalid', !ok);
    }
    return ok ? null : { rule, msg };
  }

  // Validate a field once the visitor leaves it, then live while they fix it.
  rules.forEach((rule) => {
    fieldEls(rule.name).forEach((f) => {
      const evt = f.type === 'checkbox' || f.type === 'radio' || f.tagName === 'SELECT' || f.type === 'date' ? 'change' : 'blur';
      f.addEventListener(evt, () => check(rule));
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(rule); });
    });
  });
  el.pickupDate.addEventListener('change', () => { if (el.returnDate.value) check(rules.find((r) => r.name === 'returnDate')); });

  function updateEstimate() {
    const v = vehicleBySlug(el.vehicle.value);
    const ok = v && v.rate && el.pickupDate.value && el.returnDate.value && el.returnDate.value >= el.pickupDate.value;
    if (!ok) { estimate.hidden = true; estimate.innerHTML = ''; return; }
    const days = daysBetween(el.pickupDate.value, el.returnDate.value);
    estimate.hidden = false;
    estimate.innerHTML = `Starting estimate: <strong>${peso(v.rate * days)}</strong> for ${days} day${days > 1 ? 's' : ''} at ${peso(v.rate)}/day
      <small>Based on the published starting rate. Excludes fuel. CJ Car Rentals confirms the final rate, which may vary with rental type and destination.</small>`;
  }
  form.addEventListener('change', updateEstimate);
  form.addEventListener('input', updateEstimate);
  updateEstimate();

  function summary() {
    const v = vehicleBySlug(el.vehicle.value);
    const days = daysBetween(el.pickupDate.value, el.returnDate.value);
    const type = $('input[name="rentalType"]:checked', form)?.value;
    const when = (d, t) => `${fmtDate(d)}${t ? `, ${fmtTime(t)}` : ''}`;
    const lines = [
      'CAR RENTAL INQUIRY (sent from the CJ Car Rentals website)',
      '',
      `Name: ${el.fullName.value.trim()}`,
      `Contact number: ${el.phone.value.trim()}`,
      `Email: ${el.email.value.trim()}`,
      '',
      `Vehicle: ${v ? fullName(v) + (v.color ? ` (${v.color})` : '') : 'Not sure yet, please recommend one'}`,
      `Rental type: ${type}`,
      `Pickup: ${when(el.pickupDate.value, el.pickupTime.value)}`,
      `Return: ${when(el.returnDate.value, el.returnTime.value)}`,
      `Duration: ${days} day${days > 1 ? 's' : ''}`,
      `Pickup location: ${el.pickupLocation.value}`,
      `Destination: ${el.destination.value}`,
    ];
    if (el.travelDetails.value.trim()) lines.push(`Travel details: ${el.travelDetails.value.trim()}`);
    if (el.notes.value.trim()) lines.push(`Additional requests: ${el.notes.value.trim()}`);
    if (v && v.rate) lines.push('', `Starting estimate: ${peso(v.rate * days)} (${peso(v.rate)}/day published rate, fuel not included)`);
    else if (v) lines.push('', 'Rate: please send your current rate for this vehicle.');
    lines.push('', 'Please confirm availability and the final rate. Thank you!');
    return lines.join('\n');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const problems = rules.map((r) => check(r)).filter(Boolean);
    if (problems.length) {
      errorsBox.hidden = false;
      errorsBox.innerHTML = `${problems.length === 1 ? 'Please fix 1 field' : `Please fix ${problems.length} fields`} before continuing.`;
      const first = fieldEls(problems[0].rule.name)[0];
      first.focus();
      return;
    }
    errorsBox.hidden = true;

    const text = summary();
    const v = vehicleBySlug(el.vehicle.value);
    const subject = `Booking inquiry: ${v ? fullName(v) : 'Vehicle recommendation'}, ${fmtDate(el.pickupDate.value)} to ${fmtDate(el.returnDate.value)}`;
    $('[data-summary]', form).textContent = text;
    $('[data-send="email"]', form).href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
    $('[data-send="sms"]', form).href = `sms:${site.phoneTel}?&body=${encodeURIComponent(text)}`;
    $('[data-send-status]', form).textContent = '';
    showStep(form, 'send');
    const ready = $('[data-step="send"]', form);
    ready.focus({ preventScroll: true });
    const top = form.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const status = $('[data-send-status]', form);
  $('[data-send="email"]', form).addEventListener('click', () => {
    status.textContent = 'Your email app should open with the inquiry filled in. Press send there to deliver it. If nothing opens, email ' + site.email + '.';
  });
  $('[data-send="sms"]', form).addEventListener('click', () => {
    status.textContent = 'Your messaging app should open with the inquiry filled in. Press send there to deliver it.';
  });
  $('[data-send="messenger"]', form).addEventListener('click', async () => {
    const text = $('[data-summary]', form).textContent;
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch { copied = false; }
    window.open(site.messenger, '_blank', 'noopener');
    if (copied) {
      status.textContent = 'Inquiry copied. Paste it into the CJ Car Rentals Messenger chat that just opened, then press send.';
    } else {
      const range = document.createRange();
      range.selectNodeContents($('[data-summary]', form));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
      status.textContent = 'Copying was blocked by your browser. The inquiry text is selected above: copy it, then paste it into Messenger.';
    }
  });
  $('[data-edit]', form).addEventListener('click', () => {
    showStep(form, 'details');
    el.fullName.focus();
  });
}
$$('[data-booking-form]').forEach(initBookingForm);

/* ---------------------------------------------------------------- lightbox */

const lb = $('[data-lightbox-dialog]');
const lbLinks = $$('[data-lightbox]');
let lbIndex = 0;
if (lb && lbLinks.length) {
  const img = $('[data-lb-img]', lb);
  const cap = $('[data-lb-caption]', lb);
  const show = (i) => {
    lbIndex = (i + lbLinks.length) % lbLinks.length;
    const a = lbLinks[lbIndex];
    const thumb = $('img', a);
    img.classList.add('is-loading');
    img.onload = () => img.classList.remove('is-loading');
    img.src = a.getAttribute('href');
    img.alt = thumb?.alt || '';
    cap.textContent = `${a.dataset.caption || ''}  (${lbIndex + 1} of ${lbLinks.length})`;
  };
  lbLinks.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      lastTrigger = a;
      show(i);
      lb.showModal();
    })
  );
  const multi = lbLinks.length > 1;
  $('[data-lb-prev]', lb).hidden = !multi;
  $('[data-lb-next]', lb).hidden = !multi;
  $('[data-lb-prev]', lb).addEventListener('click', () => show(lbIndex - 1));
  $('[data-lb-next]', lb).addEventListener('click', () => show(lbIndex + 1));
  $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('close', () => lastTrigger?.focus({ preventScroll: true }));
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && multi) show(lbIndex + 1);
    if (e.key === 'ArrowLeft' && multi) show(lbIndex - 1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 === null || !multi) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(lbIndex + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* ---------------------------------------------------------------- lazy map */

const map = $('[data-map]');
if (map) {
  const load = () => {
    const f = document.createElement('iframe');
    f.src = map.dataset.src;
    f.title = 'Map showing CJ Car Rentals in Brgy. Luinab, Iligan City';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    map.replaceChildren(f);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { load(); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(map);
  } else load();
}

/* ---------------------------------------------------------------- reveal */

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const groups = ['.section-head', '.service-list > li', '.steps > li', '.req-strip', '.why-head', '.why-list > li', '.about-copy', '.about-media', '.g-item', '.review', '.faq-head', '.vp-cols > div'];
  const els = [];
  groups.forEach((sel) =>
    $$(sel).forEach((el, i) => {
      el.dataset.reveal = '';
      el.style.setProperty('--d', `${Math.min(i % 6, 5) * 70}ms`);
      els.push(el);
    })
  );
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------- misc */

$$('[data-year]').forEach((y) => (y.textContent = new Date().getFullYear()));
