# Niaz Hybrid Battery website

Next.js site for https://niazhybridbattery.com. No database: content lives in `data/*.json`.

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` then `npm start` | Production build and server |
| `npm run check:data` | Finds mistakes in the vehicle data |
| `npm run typecheck` | TypeScript check |
| `npm run test:site` | Full browser and link test of the production build (needs Google Chrome; sends no real email) |

## Edit content

| File | Contents |
|---|---|
| `data/site.json` | Phone, WhatsApp, email, hours, address, warranty years, headline figures |
| `data/vehicles.json` | Brands, models, variants, specs, availability, support level, prices |
| `data/services.json`, `data/faqs.json` | Services and FAQs |
| `data/testimonials.json` | Real customer reviews: `[{"quote","name","vehicle","city","source"}]`. The section stays hidden while empty |
| `data/gallery.json`, `data/work-images.json` | Workshop photos and their pixel sizes |
| `app/globals.css` (top) | Theme colours |

### Add a vehicle

Copy an entry in `data/vehicles.json`. Use `null` for any spec you cannot confirm; the site prints "Not verified".

- `availability`: `official`, `launched`, `booking`, `upcoming`, `imported`, `used`, `international`
- `compat`: `supported`, `confirm`, `specialist`, `unsupported`. Plug-in and electric variants of a supported model become `specialist` automatically; set `compat` on a variant to override
- `price_from` only for `supported` vehicles
- Photo: 760 x 475 WebP in `public/img/vehicles/`. Use a transparent background so it sits on the blue stage like the others. Set `company_photo: true` for your own images; any other photo needs an entry in `data/image-credits.json`

Then run `npm run check:data`. Pages, finder, filters and sitemap update by themselves.

## Before going live

1. **Email for the quote form.** Create a [Resend](https://resend.com) account, verify the domain, and set `RESEND_API_KEY`, `LEAD_FROM` and `LEAD_TO` (see `.env.example`). Until then the form asks visitors to use WhatsApp or call.
2. **Hosting.** Needs a Node.js host (Vercel, or any server running `npm start`). Behind your own proxy, make sure it sets `X-Forwarded-For`, which the rate limit uses.
3. **Domain.** Keep a full backup of the WordPress site, test on a preview address, then change DNS. Do not touch the domain's MX (email) records. Pointing DNS back restores the old site.
4. **Search Console.** Submit `https://niazhybridbattery.com/sitemap.xml`.

Google Analytics and Google Ads tags load only on the live domain.
