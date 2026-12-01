// Server-side (build-time) HTML rendering. Used by the Vite plugin in vite.config.mjs.
// Everything visible is rendered into static HTML so it is indexable and works without JS.
import { site, testimonials, faqs } from './data/site.js';
import { vehicles, categories, peso, fullName, vehicleBySlug, seatsLabel, rateLabel } from './data/vehicles.js';
import { gallery, widthsFor } from './data/gallery.js';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

/* ---------- images ---------- */

export function picture(img, { sizes = '100vw', eager = false, className = '', alt } = {}) {
  const widths = widthsFor(img.src);
  const max = widths[widths.length - 1];
  const set = (ext) => widths.map((w) => `/images/${img.src}-${w}.${ext} ${w}w`).join(', ');
  const altText = esc(alt ?? img.alt);
  return `<picture class="${className}">
  <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
  <img src="/images/${img.src}-${max}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${img.w}" height="${img.h}" alt="${altText}" ${
    eager ? 'fetchpriority="high"' : 'loading="lazy"'
  } decoding="async">
</picture>`;
}

export const logoImg = (cls = 'brand-logo', size = 52) =>
  `<img class="${cls}" src="/images/logo-cj-car-rentals-128.png" srcset="/images/logo-cj-car-rentals-64.png 64w, /images/logo-cj-car-rentals-128.png 128w, /images/logo-cj-car-rentals-192.png 192w" sizes="${size}px" width="${size}" height="${size}" alt="">`;

// Attribution required by the photo's license (Wikimedia Commons).
export const photoCredit = (p) =>
  p.credit
    ? `<p class="photo-credit">Model photo for reference: <a href="${esc(p.credit.source)}" target="_blank" rel="noopener">${esc(p.credit.author)}</a>, ${esc(p.credit.license)}, via Wikimedia Commons</p>`
    : '';

const largest = (src) => widthsFor(src).at(-1);

const placeholder = (v) => `<div class="vphoto-placeholder" role="img" aria-label="Photo of the ${esc(fullName(v))} not yet published">
  ${logoImg('placeholder-logo', 96)}
  <p><strong>${esc(v.name)}</strong><br>Photos available on request</p>
</div>`;

/* ---------- icon sprite ---------- */

const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  messenger: '<path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.4 3.7 7.1V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2z"/><path d="m6.5 14 3.8-4 2.2 2.2L17.5 9l-3.8 4-2.2-2.2z"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  gearbox: '<circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M5 7v10M12 7v10M19 7v5H5"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  wheel: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M12 14v8M10 12 2.5 10.5M14 12l7.5-1.5"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/><path d="M19 17v4M17 19h4"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M13 5l7 7-7 7"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  fuel: '<path d="M3 22h12M4 9h10M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
  id: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M14 10h4M14 14h4"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
};

export const sprite = () =>
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS)
    .map(([k, p]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</symbol>`)
    .join('')}</defs></svg>`;

/* ---------- header / footer ---------- */

const NAV = [
  { id: 'home', href: '/', label: 'Home' },
  { id: 'vehicles', href: '/#vehicles', label: 'Our Vehicles' },
  { id: 'services', href: '/#services', label: 'Rental Services' },
  { id: 'about', href: '/#about', label: 'About Us' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

const brand = (cls = '') => `<a class="brand ${cls}" href="/" aria-label="CJ Car Rentals home">
  ${logoImg()}
  <span class="brand-text"><span class="brand-name">CJ Car Rentals</span><span class="brand-sub">Iligan City</span></span>
</a>`;

export function header(active = 'home') {
  const links = NAV.map(
    (n) => `<li><a href="${n.href}" data-nav="${n.id}"${n.id === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`
  ).join('');
  return `<a class="skip-link" href="#main">Skip to content</a>
${sprite()}
<div class="topbar">
  <div class="wrap topbar-inner">
    <p class="topbar-item">${icon('clock')}<span>${site.hours}</span></p>
    <p class="topbar-item topbar-loc">${icon('pin')}<span>Brgy. Luinab, Iligan City</span></p>
    <div class="topbar-links">
      <a href="tel:${site.phoneTel}">${icon('phone')}<span>${site.phoneDisplay}</span></a>
      <a href="${site.facebook}" target="_blank" rel="noopener" aria-label="CJ Car Rentals on Facebook">${icon('facebook')}<span class="hide-sm">Facebook</span></a>
    </div>
  </div>
</div>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    ${brand()}
    <nav class="main-nav" aria-label="Main">
      <ul>${links}</ul>
    </nav>
    <div class="header-actions">
      <a class="header-call" href="tel:${site.phoneTel}" aria-label="Call CJ Car Rentals">${icon('phone')}</a>
      <a class="btn btn-yellow btn-sm" href="/#book">Book Now</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" data-nav-toggle>
        ${icon('menu', 'icon-open')}${icon('x', 'icon-close')}
      </button>
    </div>
  </div>
  <div class="mobile-nav" id="mobile-nav" data-mobile-nav hidden>
    <nav aria-label="Mobile">
      <ul>${links}</ul>
    </nav>
    <div class="mobile-nav-actions">
      <a class="btn btn-yellow btn-block" href="/#book">Book Now</a>
      <a class="btn btn-outline-light btn-block" href="tel:${site.phoneTel}">${icon('phone')} Call ${site.phoneDisplay}</a>
    </div>
    <p class="mobile-nav-meta">${site.hours}<br>${site.address.line1}, ${site.address.line2}</p>
  </div>
</header>`;
}

export function footer() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${brand('brand-light')}
      <p>Self-drive and with-driver car rental in Iligan City. Sedans, SUVs, MPVs, pickups and vans for city errands, family trips, business travel and group transfers.</p>
      <a class="btn btn-yellow btn-sm" href="/#book">Book Your Ride</a>
    </div>
    <nav class="footer-col" aria-label="Footer">
      <h2>Explore</h2>
      <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}<li><a href="/#gallery">Gallery</a></li><li><a href="/#faq">FAQ</a></li></ul>
    </nav>
    <div class="footer-col">
      <h2>Rental Services</h2>
      <ul>
        <li><a href="/#services">Self-drive rental</a></li>
        <li><a href="/#services">Rental with driver</a></li>
        <li><a href="/#services">Airport pick-up and drop-off</a></li>
        <li><a href="/#services">Group and family travel</a></li>
        <li><a href="/#services">Business and events</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h2>Contact</h2>
      <ul class="footer-contact">
        <li><a href="tel:${site.phoneTel}">${icon('phone')}${site.phoneDisplay}</a></li>
        <li><a href="mailto:${site.email}">${icon('mail')}<span class="break">${site.email}</span></a></li>
        <li><a href="${site.facebook}" target="_blank" rel="noopener">${icon('facebook')}facebook.com/cjcarrentalsiligan</a></li>
        <li><a href="${site.googleMaps}" target="_blank" rel="noopener">${icon('pin')}<span>${site.address.line1},<br>${site.address.line2}, ${site.address.province}</span></a></li>
        <li><span>${icon('clock')}${site.hours}</span></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>&copy; <span data-year>${year}</span> CJ Car Rentals. All rights reserved.</p>
    <p>Iligan City, Lanao del Norte, Philippines</p>
  </div>
</footer>`;
}

/* ---------- vehicle helpers ---------- */

// Only verified specs are shown: transmission and color are omitted when not stated by CJ Car Rentals.
const specs = (v) => `<ul class="vspecs">
  <li>${icon('users')}<span>${seatsLabel(v)}</span></li>
  ${v.transmission ? `<li>${icon('gearbox')}<span>${v.transmission}</span></li>` : ''}
  ${v.color ? `<li>${icon('car')}<span>${esc(v.color)}</span></li>` : ''}
  <li>${icon('key')}<span>Self-drive or with driver</span></li>
</ul>`;

const rateBlock = (v) =>
  v.rate
    ? `<p class="vrate"><span class="vrate-from">From</span> <strong>${peso(v.rate)}</strong><span class="vrate-unit">/day</span></p>`
    : `<p class="vrate vrate-contact"><strong>Contact for Rates</strong></p>`;

/* ---------- home: fleet ---------- */

export function fleet() {
  const counts = Object.fromEntries(categories.map((c) => [c.id, vehicles.filter((v) => v.category === c.id).length]));
  const tabs = [`<button type="button" class="chip is-active" data-filter="all" aria-pressed="true">All Vehicles <span>${vehicles.length}</span></button>`]
    .concat(categories.map((c) => `<button type="button" class="chip" data-filter="${c.id}" aria-pressed="false">${c.plural} <span>${counts[c.id]}</span></button>`))
    .join('');

  const selector = vehicles
    .map(
      (v, i) => `<li data-category="${v.category}"><button type="button" class="selector-item${i === 0 ? ' is-active' : ''}" data-select="${v.slug}" aria-pressed="${i === 0}">
  <span class="selector-type">${v.type}</span>
  <span class="selector-name">${esc(v.name)}</span>
  <span class="selector-meta">${v.seatsText ? v.seatsText.replace(' passengers', ' seats') : `${v.seats} seats`} &middot; ${rateLabel(v)}</span>
</button></li>`
    )
    .join('');

  const items = vehicles
    .map((v, i) => {
      const media = v.photos.length
        ? `<button type="button" class="vmedia" data-details="${v.slug}" aria-label="View photos and details of the ${esc(fullName(v))}">${picture(v.photos[0], {
            sizes: '(min-width: 1024px) 60vw, 100vw',
          })}${v.photos.length > 1 ? `<span class="vmedia-count">${icon('expand')} ${v.photos.length} photos</span>` : ''}</button>`
        : `<div class="vmedia">${placeholder(v)}</div>`;
      return `<article class="vehicle${i === 0 ? ' is-active' : ''}" id="vehicle-${v.slug}" data-vehicle="${v.slug}" data-category="${v.category}">
  ${media}
  ${photoCredit(v.photos[0] || {})}
  <div class="vbody">
    <p class="eyebrow">${v.type}</p>
    <h3 class="vname"><a href="/vehicles/${v.slug}/">${esc(fullName(v))}</a></h3>
    <p class="vsummary">${esc(v.summary)}</p>
    ${specs(v)}
    <div class="vfoot">
      ${rateBlock(v)}
      <div class="vactions">
        <button type="button" class="btn btn-ghost" data-details="${v.slug}">View details</button>
        <a class="btn btn-navy" href="/#book" data-inquire="${v.slug}">Book This Vehicle ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</article>`;
    })
    .join('\n');

  return `<div class="fleet-tools">
  <div class="chips" role="group" aria-label="Filter vehicles by type">${tabs}</div>
  <p class="fleet-note">Rates shown are published starting rates. Fuel not included. Final rate confirmed when you inquire.</p>
</div>
<div class="showroom" data-showroom>
  <div class="showroom-stage" data-stage>
${items}
  </div>
  <nav class="showroom-selector" aria-label="Choose a vehicle">
    <ul>${selector}</ul>
    <p class="selector-help">Looking for a different vehicle? <a href="${site.messenger}" target="_blank" rel="noopener">Ask us on Messenger</a>.</p>
  </nav>
</div>`;
}

/* ---------- home: gallery ---------- */

export function galleryGrid() {
  return gallery
    .map(
      (g, i) => `<li class="g-item${i === 0 ? ' g-feature' : ''}"><a href="/images/${g.src}-${widthsFor(g.src).at(-1)}.jpg" data-lightbox="${i}" data-caption="${esc(g.caption)}" aria-label="Enlarge photo: ${esc(g.caption)}">${picture(
        g,
        { sizes: i === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw' }
      )}</a></li>`
    )
    .join('\n');
}

/* ---------- reviews / faq ---------- */

export const reviews = () =>
  testimonials
    .map(
      (t) => `<figure class="review">
  <span class="review-mark" aria-hidden="true">&ldquo;</span>
  <blockquote><p>${esc(t.quote)}</p></blockquote>
  <figcaption>${esc(t.name)}<span>CJ Car Rentals customer</span></figcaption>
</figure>`
    )
    .join('\n');

export const faqList = () =>
  faqs
    .map(
      (f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}>
  <summary><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary>
  <p>${esc(f.a)}</p>
</details>`
    )
    .join('\n');

/* ---------- booking inquiry form ---------- */

export function bookingForm(selected = '') {
  const options = vehicles
    .map((v) => `<option value="${v.slug}"${v.slug === selected ? ' selected' : ''}>${esc(fullName(v))} (${v.color ? esc(v.color) + ', ' : ''}${v.seatsText ? v.seatsText.replace(' passengers', ' seats') : v.seats + ' seats'}${v.rate ? `, from ${peso(v.rate)}/day` : ''})</option>`)
    .join('');
  return `<form class="booking-form" data-booking-form novalidate aria-describedby="form-disclaimer">
  <div class="form-step" data-step="details">
    <div class="form-errors" data-form-errors role="alert" tabindex="-1" hidden></div>
    <fieldset>
      <legend>Your details</legend>
      <div class="field-row">
        <div class="field">
          <label for="f-name">Full name</label>
          <input id="f-name" name="fullName" type="text" autocomplete="name" required minlength="2" maxlength="80">
          <p class="field-error" id="f-name-err"></p>
        </div>
        <div class="field">
          <label for="f-phone">Contact number</label>
          <input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="09XX XXX XXXX">
          <p class="field-error" id="f-phone-err"></p>
        </div>
      </div>
      <div class="field">
        <label for="f-email">Email address</label>
        <input id="f-email" name="email" type="email" autocomplete="email" required>
        <p class="field-error" id="f-email-err"></p>
      </div>
    </fieldset>

    <fieldset>
      <legend>Your rental</legend>
      <div class="field">
        <label for="f-vehicle">Preferred vehicle</label>
        <select id="f-vehicle" name="vehicle" required>
          <option value="">Select a vehicle</option>
          ${options}
          <option value="recommend">Not sure yet, please recommend one</option>
        </select>
        <p class="field-error" id="f-vehicle-err"></p>
      </div>
      <div class="field">
        <span class="label" id="f-type-label">Rental type</span>
        <div class="segmented" role="radiogroup" aria-labelledby="f-type-label">
          <label><input type="radio" name="rentalType" value="Self-drive" required><span>${icon('key')} Self-drive</span></label>
          <label><input type="radio" name="rentalType" value="With driver"><span>${icon('wheel')} With driver</span></label>
        </div>
        <p class="field-error" id="f-type-err"></p>
      </div>
      <div class="field-row field-row-4">
        <div class="field">
          <label for="f-pickup">Pickup date</label>
          <input id="f-pickup" name="pickupDate" type="date" required>
          <p class="field-error" id="f-pickup-err"></p>
        </div>
        <div class="field">
          <label for="f-pickup-time">Pickup time <span class="opt">optional</span></label>
          <input id="f-pickup-time" name="pickupTime" type="time">
        </div>
        <div class="field">
          <label for="f-return">Return date</label>
          <input id="f-return" name="returnDate" type="date" required>
          <p class="field-error" id="f-return-err"></p>
        </div>
        <div class="field">
          <label for="f-return-time">Return time <span class="opt">optional</span></label>
          <input id="f-return-time" name="returnTime" type="time">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="f-location">Pickup location</label>
          <select id="f-location" name="pickupLocation" required>
            <option value="">Select pickup</option>
            <option>Within Iligan City limits</option>
            <option>Airport</option>
            <option>CJ Car Rentals garage, Brgy. Luinab</option>
          </select>
          <p class="field-error" id="f-location-err"></p>
        </div>
        <div class="field">
          <label for="f-destination">Destination</label>
          <select id="f-destination" name="destination" required>
            <option value="">Select destination</option>
            <option>Within Iligan City</option>
            <option>Outside Iligan City</option>
            <option>Outside the region</option>
          </select>
          <p class="field-error" id="f-destination-err"></p>
        </div>
      </div>
      <div class="field">
        <label for="f-travel">Destination or travel details <span class="opt">optional</span></label>
        <input id="f-travel" name="travelDetails" type="text" maxlength="160" placeholder="e.g. Laguindingan Airport, then Cagayan de Oro">
      </div>
      <div class="field">
        <label for="f-notes">Additional requests <span class="opt">optional</span></label>
        <textarea id="f-notes" name="notes" rows="3" maxlength="600" placeholder="Number of passengers, luggage, delivery address or anything else we should know"></textarea>
      </div>
    </fieldset>

    <div class="estimate" data-estimate hidden aria-live="polite"></div>

    <div class="field field-check">
      <label class="check"><input type="checkbox" name="ack" required><span>I understand this is an inquiry, not a confirmed reservation. CJ Car Rentals will contact me to confirm availability and the final rate.</span></label>
      <p class="field-error" id="f-ack-err"></p>
    </div>
    <button class="btn btn-yellow btn-lg btn-block" type="submit">Submit Booking Inquiry ${icon('arrow')}</button>
    <p class="form-disclaimer" id="form-disclaimer">Submitting prepares your inquiry so you can send it to CJ Car Rentals by email, SMS or Messenger. No payment is taken and nothing is booked until CJ Car Rentals confirms with you.</p>
  </div>

  <div class="form-step form-ready" data-step="send" hidden tabindex="-1">
    <p class="ready-kicker">${icon('check')} Inquiry prepared</p>
    <h3>Now send it to CJ Car Rentals</h3>
    <p>Your inquiry has <strong>not been sent yet</strong>. Choose how you would like to send it. The team replies during business hours (${site.hoursShort}) to confirm availability and your final rate.</p>
    <pre class="ready-summary" data-summary></pre>
    <div class="send-options">
      <a class="btn btn-navy" data-send="email" href="#">${icon('mail')} Send by email</a>
      <a class="btn btn-navy" data-send="sms" href="#">${icon('sms')} Send by SMS</a>
      <button class="btn btn-navy" type="button" data-send="messenger">${icon('messenger')} Copy and open Messenger</button>
    </div>
    <p class="send-status" data-send-status role="status" aria-live="polite"></p>
    <div class="ready-foot">
      <button class="btn btn-ghost" type="button" data-edit>${icon('left')} Edit inquiry</button>
      <a class="btn btn-ghost" href="tel:${site.phoneTel}">${icon('phone')} Or call ${site.phoneDisplay}</a>
    </div>
  </div>
</form>`;
}

/* ---------- vehicle detail page ---------- */

export function vehiclePage(slug) {
  const v = vehicleBySlug(slug);
  const others = vehicles.filter((o) => o.slug !== slug);
  const media = v.photos.length
    ? `<div class="vp-photos${v.photos.length > 1 ? ' has-many' : ''}">${v.photos
        .map(
          (p, i) =>
            `<a href="/images/${p.src}-${largest(p.src)}.jpg" data-lightbox="${i}" data-caption="${esc(p.alt)}" aria-label="Enlarge photo ${i + 1} of the ${esc(fullName(v))}">${picture(p, {
              sizes: '(min-width: 1024px) 55vw, 100vw',
              eager: i === 0,
            })}</a>`
        )
        .join('')}${photoCredit(v.photos[0])}</div>`
    : `<div class="vp-photos">${placeholder(v)}</div>`;

  const list = (items) => `<ul class="ticks">${items.map((t) => `<li>${icon('check')}<span>${esc(t)}</span></li>`).join('')}</ul>`;
  const block = (title, items) => (items && items.length ? `<div><h2>${title}</h2>${list(items)}</div>` : '');

  return `<section class="vp-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/#vehicles">Our Vehicles</a></li><li aria-current="page">${esc(fullName(v))}</li></ol></nav>
    <div class="vp-grid">
      ${media}
      <div class="vp-info">
        <p class="eyebrow">${v.type} rental in Iligan City</p>
        <h1>${esc(fullName(v))}</h1>
        <p class="lead">${esc(v.summary)}</p>
        ${specs(v)}
        ${rateBlock(v)}
        <p class="fine">${v.rate ? 'Published starting rate per day. Fuel not included. Your final rate depends on rental type, dates and destination, and is confirmed by CJ Car Rentals.' : 'Send an inquiry or call for this vehicle\'s current rate. Fuel not included.'}</p>
        <div class="vp-actions">
          <a class="btn btn-yellow btn-lg" href="#book">Book This Vehicle ${icon('arrow')}</a>
          <a class="btn btn-outline btn-lg" href="tel:${site.phoneTel}">${icon('phone')} ${site.phoneDisplay}</a>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="vp-details">
  <div class="wrap vp-cols">
    ${block('Why rent this vehicle', v.why)}
    ${block('Features', v.features)}
    ${block('Ideal for', v.idealFor)}
  </div>
</section>
<section class="section section-light book-section" id="book">
  <div class="wrap book-grid">
    <div class="book-intro">
      <p class="eyebrow">Booking inquiry</p>
      <h2>Reserve the ${esc(v.name)}</h2>
      <p>Tell us your dates and trip details. CJ Car Rentals will get back to you to confirm availability, your final rate and the requirements.</p>
      <ul class="req-list">
        <li>${icon('id')}<span>Valid driver's license plus one government-issued ID</span></li>
        <li>${icon('cash')}<span>Cash or bank transfer</span></li>
        <li>${icon('fuel')}<span>Fuel is shouldered by the renter</span></li>
      </ul>
    </div>
    <div class="form-panel">${bookingForm(v.slug)}</div>
  </div>
</section>
<section class="section other-vehicles">
  <div class="wrap">
    <div class="section-head"><div><p class="eyebrow">More from the fleet</p><h2>Other vehicles</h2></div><a class="link-arrow" href="/#vehicles">See all vehicles ${icon('arrow')}</a></div>
    <ul class="other-list">${others
      .map((o) => `<li><a href="/vehicles/${o.slug}/"><span class="selector-type">${o.type}</span><span class="other-name">${esc(fullName(o))}</span><span class="selector-meta">${o.seats} seats &middot; ${o.rate ? `from ${rateLabel(o)}` : rateLabel(o)}</span>${icon('arrow')}</a></li>`)
      .join('')}</ul>
  </div>
</section>`;
}

/* ---------- structured data ---------- */

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    '@id': `${site.url}/#business`,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/icon-512.png`,
    image: `${site.url}/images/og-cj-car-rentals.jpg`,
    description: 'Self-drive and with-driver car rental in Iligan City offering sedans, SUVs, MPVs, pickup trucks and vans.',
    telephone: site.phoneTel,
    email: site.email,
    priceRange: '\u20B11,500 to \u20B13,800 per day',
    paymentAccepted: 'Cash, Bank transfer',
    currenciesAccepted: 'PHP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.googleMaps,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '18:00',
      },
    ],
    areaServed: [{ '@type': 'City', name: 'Iligan City' }, { '@type': 'AdministrativeArea', name: 'Northern Mindanao' }],
    sameAs: [site.facebook],
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function vehicleSchema(slug) {
  const v = vehicleBySlug(slug);
  const url = `${site.url}/vehicles/${v.slug}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Car',
      name: fullName(v),
      url,
      description: v.summary,
      vehicleSeatingCapacity: v.seats,
      ...(v.transmission ? { vehicleTransmission: v.transmission } : {}),
      ...(v.color ? { color: v.color } : {}),
      ...(v.photos.length ? { image: v.photos.map((p) => `${site.url}/images/${p.src}-${largest(p.src)}.jpg`) } : {}),
      ...(v.rate ? { offers: {
        '@type': 'Offer',
        priceCurrency: 'PHP',
        price: v.rate,
        priceSpecification: { '@type': 'UnitPriceSpecification', price: v.rate, priceCurrency: 'PHP', unitCode: 'DAY', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'DAY' } },
        businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
        seller: { '@id': `${site.url}/#business` },
      } } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Our Vehicles', item: `${site.url}/#vehicles` },
        { '@type': 'ListItem', position: 3, name: fullName(v), item: url },
      ],
    },
  ];
}

export const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export { site, vehicles, fullName, peso, vehicleBySlug, seatsLabel, rateLabel };
