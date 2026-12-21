# ClassDock website (Next.js 15, App Router, TypeScript)

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Turn on WhatsApp
Copy `.env.example` to `.env.local` and set your number (digits only, international format):
```
NEXT_PUBLIC_WHATSAPP_NUMBER=2348012345678
```
All "Chat on WhatsApp" buttons and the demo form then use it. With it empty, the form stays in preview mode and sends nothing.

## Where things live
| File | What it controls |
| --- | --- |
| `lib/content.ts` | Carousel modules, **pricing plans and prices**, FAQ questions |
| `lib/config.ts` | WhatsApp number / link |
| `app/globals.css` | All styling and colour tokens (`:root` at the top) |
| `app/layout.tsx` | Page title, description, fonts |
| `app/page.tsx` | Order of the sections |
| `components/` | One component per section |

Client components (need JS): `Header` (menu + dropdown), `Carousel`, `DemoForm`, `Reveal` (scroll animations). Everything else renders on the server.

The icon glyphs, student avatar and QR pattern are one SVG sprite in `components/SvgSprite.tsx`; `components/Icon.tsx` draws a 3D tile from a glyph name.

## Deploy
Push to GitHub and import into Vercel (no config needed), or run `npm run build && npm start` on any Node host.
