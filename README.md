# bao’s café

Local, unofficial website concept for the Frankfurt café. Live source material reviewed at https://baos-cafe.de/ including /menu, /about, /events, /popupbar and /kontakt. Photos and the original menu image are from the café's public site and remain the property of their owners. Get approval for their reuse and check current prices, allergen information, hours and legal links before publishing.

## Run

Use Node 22.12+ with npm. Install with npm ci and start with npm run dev. Use npm run build for the self-contained dist directory. Serve that folder over HTTP, including from a subdirectory. The app uses ES modules and should not be opened via file URLs.

## Editing

- index.html contains the English sections with German alternatives in data-de attributes.
- main.js contains the bilingual selection of menu items, photos, prices, and interactions. The full German menu is public/cafe/45.png.
- scene.js contains the Three.js models, textures, lighting and scroll choreography. Motion is deterministic with scroll progress, plus brief ambient movement and pointer response. The storefront is an illustration, not an architectural survey. Drinks and branded packaging are conceptual.
- style.css contains responsive layout, local font imports and motion preferences.
- npm run check exercises desktop, tablet and mobile widths against the development server at port 5187 with Chrome installed. Start npm run dev -- --port 5187 first.

This is a static demonstration. Enquiries use the visitor's mail application. Directions, events, the legal page and Instagram open external destinations. There is no checkout, CMS or analytics.

