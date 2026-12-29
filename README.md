# Vakwerk IT Website

Statische one-pager website voor **Vakwerk IT** (regio Zwolle), gebouwd volgens `website_spec.md`.

## Overzicht

- **Stack:** HTML5, gecompileerde Tailwind CSS v4 (CLI), custom CSS3 en lichtgewicht vanilla JavaScript
- **Snel & privacyvriendelijk:** Geen runtime CSS-CDN, geen tracking cookies, geen woonadres/straatnaam vermeld
- **SEO & security:** Canonical URL, absolute Open Graph-afbeelding, `robots.txt`, `sitemap.xml` en `_headers` (CSP/HSTS/X-Frame-Options)
- **Responsive & toegankelijk:** Mobile-first ontwerp, sticky header, mobiel hamburger-menu, skip link en ARIA-ondersteuning
- **Visuele identiteit:** Diep donkerblauw (`#0F172A`) en helder cyaan/blauw (`#0284C7`)

## Bestandsstructuur

```text
.
├── index.html                  # Volledige one-pager website
├── css/
│   └── styles.css              # Aanvullende CSS3 (hero-raster, validatie, reduced motion)
├── js/
│   └── main.js                 # Mobiel menu, formuliervalidatie & modals
├── assets/
│   ├── logo-vakwerkit.png      # Bijgesneden tekstlogo (Canva)
│   ├── logo.png                # Originele logo-export (Canva)
│   ├── favicon.png             # Favicon 512x512 (Canva)
│   ├── favicon-32x32.png       # Favicon 32x32
│   └── apple-touch-icon.png    # Apple touch icon 180x180
├── website_spec.md             # Projectspecificatie
└── .gitignore
```

## Canva-ontwerpen

- **Tekstlogo ("Vakwerk IT"):** [Open in Canva](https://canva.link/x7dqp9h8izxwxz0)
- **Favicon:** [Open in Canva](https://canva.link/uy857ge6jqfx3xf)

## Contactformulier koppelen

In `index.html` staat een placeholder-endpoint op het `<form>`:

```html
action="https://formspree.io/f/VERVANG-DIT-MET-JOUW-ID"
```

Vervang dit door je eigen Formspree-URL of API-endpoint en pas `js/main.js` aan om een echte `POST`-request te versturen zodra de site live staat.

## Checklist na livegang (Lokale vindbaarheid)

1. **Google Bedrijfsprofiel (servicegebied-bedrijf):**
   - Stel in als *servicegebied* (`Zwolle`, `Hattem`, `Kampen`, `Meppel` e.o.) en **verberg je huisadres**.
   - Kies categorie *IT-servicebedrijf* / *Websitebouwer*, voeg je diensten, logo en beschrijving toe.
   - Vraag iedere klant via de korte reviewlink om een eerlijke Google-review en reageer altijd vriendelijk.
2. **Google Search Console & Bing Webmaster Tools:**
   - Meld `https://vakwerkit.nl/` gratis aan en dien `https://vakwerkit.nl/sitemap.xml` in.
3. **Consistente vermelding & lokale backlinks:**
   - Gebruik overal exact dezelfde bedrijfsnaam (`Vakwerk IT`), e-mail (`info@vakwerkit.nl`), telefoonnummer en domein (`vakwerkit.nl`).
   - Plaats (met akkoord van de klant) subtiel *"Website door Vakwerk IT"* in de footer van websites die je bouwt.
   - Overweeg gratis vermeldingen op lokale ondernemersgidsen of bij sport-/buurtverenigingen.

## Lokaal bekijken

Open `index.html` rechtstreeks in een browser of gebruik een lokale statische server (bijv. VS Code Live Server).
