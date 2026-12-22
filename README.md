# Astra Apparel — Clothing Manufacturer & 3D Garment Studio

Next.js 16 + TypeScript + Tailwind CSS v4 + WebGL2/Three.js website for **Astra Apparel** (Noida NCR & Ludhiana, India).

## Key Features
- **Scroll-Driven 3D Jersey Viewer**: Loads a Meshopt- & WebP-compressed GLB garment (`public/models/jersey.glb`) with damped scroll rotation, 360° pointer orbit, dye colourway tinting, fabric finish presets, and `Studio | Toile | Mesh` view modes.
- **Manufacturing Showcase**: Partner marquee, 10-second sourcing snapshot, animated counters, 12 buyer advantages, filterable 12 specialisations, 8-programme lookbook with specification modals, ISO/AATCC fabric finishes explorer, 3-step & 11-stage production workflows, 6-stage AQL 2.5 QC, 9-department factory walkthrough, export corridors table, downloadable buyer spec sheets, FAQs, and tech pack upload form.

## Scripts
```bash
npm install
npm run dev         # local development server
npm run typecheck   # strict TypeScript check (tsc --noEmit)
npm run build       # static export to out/
npm run start       # serve static export
npm run optimize-glb
```
