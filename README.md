# CJ Car Rentals website

Static website for CJ Car Rentals, Iligan City. Built with Vite (vanilla HTML, CSS and JS, no framework).

## Commands

```bash
npm install
npm run dev       # local development server
npm run build     # production build into /dist
npm run preview   # serve the production build
npm run images    # regenerate optimized images from /assets-src
```

Deploy the contents of `dist/` to any static host. `404.html` is included for hosts that support a custom 404 page.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Home page (all main sections) |
| `src/templates/vehicle.html` | Template for each vehicle page at `/vehicles/<slug>/` |
| `vehicles/<slug>/index.html` | Auto-generated shells; do not edit (written by `vite.config.mjs`) |
| `src/data/site.js` | Business details, testimonials, FAQ |
| `src/data/vehicles.js` | Fleet: names, rates, seats, features, photos |
| `src/data/gallery.js` | Gallery photos |
| `src/render.mjs` | Build-time HTML rendering (header, footer, fleet, form, schema) |
| `src/main.js` | Interactions: menu, showroom, dialogs, inquiry form, lightbox, map |
| `src/styles/main.css` | All styles |
| `assets-src/` | Original photographs; `npm run images` writes optimized versions to `public/images/` |

The sitemap is generated during the build. The site URL is set in `src/data/site.js` (`https://cjcarrentals.com`).

## Booking inquiries

There is no booking backend. The form validates the inquiry, then lets the customer send it by email (mailto), SMS, or Messenger (copied to the clipboard, then m.me/cjcarrentalsiligan opens). The page states clearly that this is not a confirmed reservation. No payments, availability, or confirmations are simulated.

## Content inventory and sources

Business facts come from the official website **cjcarrentals.com** (homepage, Our Fleet, each vehicle page, About and Contact), retrieved November 2026, and from CJ Car Rentals' official Facebook page **facebook.com/cjcarrentalsiligan** (intro, posts, Photos, Reels and Videos), reviewed December 2026. The address was cross-checked against the Iligan City LGU list of registered car rentals (July 2025).

**Business details:** phone 0917 777 0667; email cjtransportationservices9200@gmail.com; Lahoylahoy Compound, Purok 4, Brgy. Luinab, Iligan City 9200, Lanao del Norte; open daily 10AM to 6PM; Google Maps coordinates 8.2421762, 124.2696255.

**Fleet:** see the full inventory under "Fleet inventory" below.

**Policies (official FAQ):** driver's license plus one government ID; self-drive or with driver; charged per day; short and long-term terms; cash or bank transfer; fuel shouldered by the renter; breakdown assistance and replacement.

**Testimonials:** the three published on the official website (Emerald Habaybay, Joebert Bisenio, Emma Concepsion Vasquez). Punctuation was tidied and one em dash was replaced with a comma.

**Business photos:** 9 photographs published on cjcarrentals.com (2 fleet line-ups, 7 customer handovers with faces already blurred). Used in the hero, services, about and gallery sections.

**Logo:** the official logo file `assets-src/logo1.png` (594x594, yellow background). It is only resized, never recolored or redrawn, for the header, footer and favicons.

## Fleet inventory

13 unique vehicles, verified from CJ Car Rentals' own Facebook posts (unit photos, reel titles and captions) and the original website. Every listing photo is CJ Car Rentals' own photograph of its unit. Originals are in `assets-src/fleet-cj/` and cropped in `scripts/optimize-images.mjs`. Rates are the starting rates published on the original website; vehicles without a published rate show "Contact for Rates".

| # | Vehicle | Category | Color | Seats | Transmission | Rate | Status | Evidence and photo source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Toyota Vios XLE | Sedan | Red | 5 | Automatic | ₱1,500/day | Retained | FB reels "Toyota Vios Red" (facebook.com/reel/1576635324475280), "Vios XLE" promo, handover posts |
| 2 | Toyota Vios | Sedan | Dark mica | 5 | Not stated | Contact | New | FB reel "Toyota Vios Mica" (facebook.com/reel/1441709547292181), "Vios Mica" promo, handover posts |
| 3 | Mitsubishi Mirage G4 | Sedan | White | 5 | Not stated | Contact | New | FB reel "Mitsubishi Mirage G4" (facebook.com/reel/2115720262409060); also in the fleet line-up photos |
| 4 | Toyota Rush | SUV | White | 7 | Automatic | Contact | New | FB reel "Toyota Rush A/T (7 Seaters) FOR RENT" (Reels tab) |
| 5 | Toyota Fortuner | SUV | White | 7 | Not stated | Contact | New | Fleet line-up photo on the original website (photo used), FB car wash reel at CJ's garage, FB fleet graphic "SUV: Fortuner" |
| 6 | Mitsubishi Xpander | MPV | White | 7 | Automatic | ₱2,200/day | Retained | FB reel "MPV units" (facebook.com/reel/1977521039578733), Xpander promos; handover photo on original website |
| 7 | Nissan Livina | MPV | Red | 7 | Automatic | ₱2,200/day | Retained | FB reels "CJ Car Rentals Nissan Livina" (facebook.com/reel/1702890627967674), Livina promo |
| 8 | Toyota Avanza G | MPV | Red | 7 | Automatic (CVT) | ₱2,700/day | Retained | FB reels "Toyota Avanza G" (facebook.com/reel/1710965756642311); caption states 1.5L Dual VVT-i, CVT, 7-seater |
| 9 | MG G50 Plus | MPV | Black | 7 to 8 | Automatic | Contact | New | FB reel "MG G50 Plus MPV Automatic", MG G50 Plus promo ("7 to 8-seater"), photo set (facebook.com/photo.php?fbid=1635816378548663) |
| 10 | Mitsubishi Triton GLS | Pickup | White | 5 | Automatic | ₱2,500/day | Retained | FB reels "Mitsubishi Triton" (facebook.com/reel/2128641681061226), video caption "Triton GLS 2WD" |
| 11 | Toyota Hilux | Pickup | White | 5 | Not stated | Contact | New | FB reel showing the Hilux at CJ's premises (Reels tab), FB fleet graphic "Pick-up: Hilux" |
| 12 | Toyota Hiace Commuter Deluxe | Van | White | 15 | Manual | ₱3,200/day | Retained | FB reels "Toyota Commuter Deluxe" (facebook.com/reel/1364338295786764) and "Toyota Van Commuter Deluxe M/T (15 Seaters) FOR RENT" |
| 13 | Toyota Hiace GL Grandia | Van | Black | 12 | Automatic | ₱3,800/day | Retained | FB reels "Toyota Hiace Grandia" (facebook.com/reel/3542626875908633) and GL Grandia posts |

Notes:

- The Hiace Commuter Deluxe was listed as automatic on the original website; two CJ Facebook posts state M/T, so it is now shown as manual.
- Only one listing is shown per model. Facebook also shows a black or gray Vios in some handovers (possibly the "Mica" unit), a red Mirage G4 and a white MG G50 (gallery handovers), and a second black GL Grandia. These could be extra units, but they are not listed separately without clear evidence.
- Not listed (not verified as rental units): a white Nissan Navara seen in a street/event reel, a Toyota Hilux and older Hiace shown only as stock renders in a promotional banner, vehicles in customer GPS installation and tint videos (customers' own cars), and vehicles in safety-tip graphics.
- Facebook shows logged-out visitors only part of the page history. The Reels, Photos and Videos tabs and posts back to October 2026 were reviewed. Older posts may mention other vehicles.

### To confirm with CJ Car Rentals

- Rates for the vehicles marked "Contact" (Vios Mica, Mirage G4, Rush, Fortuner, MG G50 Plus, Hilux), and the transmission of the Vios Mica, Mirage G4, Fortuner and Hilux.
- Whether the extra units noted above (second Vios, red Mirage G4, white MG G50, second GL Grandia) should be listed separately.
- Higher resolution originals of the hero photo (the retrievable copy is 1600px wide) and the gallery photos (1024px).

To add or change a vehicle photo: put the original in `assets-src/fleet-cj/`, add its crop to `fleetCrops` in `scripts/optimize-images.mjs`, run `npm run images`, then reference it in that vehicle's `photos` array in `src/data/vehicles.js`. To add a vehicle, add an entry to `vehicles` in the same file; its page, filter count and form option are generated automatically.
