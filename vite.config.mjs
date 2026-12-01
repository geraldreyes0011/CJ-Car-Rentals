import { defineConfig } from 'vite';
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import * as R from './src/render.mjs';

const root = process.cwd();
const { site, vehicles, fullName, peso } = R;

// Named photos used directly in page templates.
const IMAGES = {
  hero: { img: { src: 'fleet-lineup-angle', w: 1600, h: 1066, alt: 'Toyota Hiace van, Toyota Fortuner and Mitsubishi Mirage G4 from the CJ Car Rentals fleet in Iligan City' }, sizes: '100vw', eager: true },
  about: { img: { src: 'fleet-lineup-front', w: 1600, h: 1066, alt: 'CJ Car Rentals van, SUV and sedan lined up in a field with the Iligan hills behind' }, sizes: '(min-width: 1024px) 55vw, 100vw' },
  services: { img: { src: 'group-trip-toyota-hiace', w: 1080, h: 800, alt: 'Family with luggage beside a CJ Car Rentals Toyota Hiace van' }, sizes: '(min-width: 1024px) 45vw, 100vw' },
};

// Generate one small shell file per vehicle so each has a real, indexable URL.
const vehicleShells = vehicles.map((v) => {
  const dir = resolve(root, 'vehicles', v.slug);
  const file = resolve(dir, 'index.html');
  const content = `<!--@vehicle-page:${v.slug}-->\n`;
  mkdirSync(dir, { recursive: true });
  if (!existsSync(file) || readFileSync(file, 'utf8') !== content) writeFileSync(file, content);
  return [`vehicle-${v.slug}`, file];
});

function tokens(html) {
  return html
    .replace(/<!--@header:(\w+)-->/g, (_, a) => R.header(a))
    .replace(/<!--@footer-->/g, () => R.footer())
    .replace(/<!--@fleet-->/g, () => R.fleet())
    .replace(/<!--@gallery-->/g, () => R.galleryGrid())
    .replace(/<!--@reviews-->/g, () => R.reviews())
    .replace(/<!--@faq-->/g, () => R.faqList())
    .replace(/<!--@form-->/g, () => R.bookingForm())
    .replace(/<!--@schema:home-->/g, () => R.jsonLd(R.businessSchema()) + R.jsonLd(R.faqSchema()))
    .replace(/<!--@img:(\w+)(?::([\w-]+))?-->/g, (_, k, cls) => R.picture(IMAGES[k].img, { sizes: IMAGES[k].sizes, eager: IMAGES[k].eager, className: cls || '' }))
    .replace(/<!--@icon:([\w-]+)-->/g, (_, n) => R.icon(n))
    .replace(/<!--@vehicle-options-->/g, () =>
      vehicles.map((v) => `<option value="${v.slug}">${R.esc(fullName(v))}</option>`).join('')
    )
    .replace(/\{\{(\w+)\}\}/g, (m, k) => {
      const map = {
        phone: site.phoneDisplay,
        phoneTel: site.phoneTel,
        email: site.email,
        facebook: site.facebook,
        messenger: site.messenger,
        maps: site.googleMaps,
        reviews: R.esc(site.googleReviews),
        hours: site.hours,
        url: site.url,
        lat: site.geo.lat,
        lng: site.geo.lng,
        addr1: site.address.line1,
        addr2: site.address.line2,
        province: site.address.province,
        minRate: peso(Math.min(...vehicles.filter((v) => v.rate).map((v) => v.rate))),
        count: vehicles.length,
      };
      return k in map ? String(map[k]) : m;
    });
}

function renderVehiclePage(slug) {
  const v = R.vehicleBySlug(slug);
  const tpl = readFileSync(resolve(root, 'src/templates/vehicle.html'), 'utf8');
  const name = fullName(v);
  const title = v.rate ? `${name} Rental in Iligan City | From ${peso(v.rate)}/day | CJ Car Rentals` : `${name} Rental in Iligan City | CJ Car Rentals`;
  const desc = `Rent a ${v.color ? v.color.toLowerCase() + ' ' : ''}${name} in Iligan City from CJ Car Rentals. ${R.seatsLabel(v)}${v.transmission ? `, ${v.transmission.toLowerCase()} transmission` : ''}, self-drive or with driver. ${v.rate ? `From ${peso(v.rate)} per day.` : 'Contact us for rates.'} Send a booking inquiry today.`;
  const ogImage = v.photos.length ? `${site.url}/images/${v.photos[0].src}-1024.jpg` : `${site.url}/images/og-cj-car-rentals.jpg`;
  return tokens(
    tpl
      .replace(/\{\{title\}\}/g, R.esc(title))
      .replace(/\{\{description\}\}/g, R.esc(desc))
      .replace(/\{\{canonical\}\}/g, `${site.url}/vehicles/${slug}/`)
      .replace(/\{\{ogImage\}\}/g, ogImage)
      .replace('<!--@vehicle-body-->', () => R.vehiclePage(slug))
      .replace('<!--@schema:vehicle-->', () => R.jsonLd(R.businessSchema()) + R.vehicleSchema(slug).map(R.jsonLd).join(''))
  );
}

function sitePlugin() {
  return {
    name: 'cj-site',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const m = html.match(/<!--@vehicle-page:([\w-]+)-->/);
        if (m) return renderVehiclePage(m[1]);
        return tokens(html);
      },
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = [`${site.url}/`, ...vehicles.map((v) => `${site.url}/vehicles/${v.slug}/`)];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${i === 0 ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
    },
  };
}

export default defineConfig({
  plugins: [sitePlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        notFound: resolve(root, '404.html'),
        ...Object.fromEntries(vehicleShells),
      },
    },
  },
});
