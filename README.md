# Solar System & Earth's Axial Tilt

Interactive **100% Vanilla HTML/CSS/JS** web application (zero external dependencies) simulating Keplerian elliptical orbits, real-time astronomical ephemerides since J2000.0, Moon–Sun ocean tides, and the impact of Earth's axial tilt (23.44°) on seasons, solar insolation, and climate.

- **Live Demo (EN)**: [gaillard-thierry.com/tools/solar-system/](https://www.gaillard-thierry.com/tools/solar-system/)
- **Démo en ligne (FR)**: [gaillard-thierry.fr/outils/systeme-solaire/](https://www.gaillard-thierry.fr/outils/systeme-solaire/)

## Features

- **Solar System (Kepler & Lagrange)**: proportional orbital and rotational speeds, J2000.0 ephemerides, speed slider (`1 d/s` to `10 yr/s`), eccentricity exaggeration (`1×` to `4×`) with *Perihelion* / *Aphelion* markers, **Main Asteroid Belt** and **Kuiper Belt**, all 5 IAU dwarf planets (Ceres, Pluto, Haumea, Makemake, Eris), and Sun–Earth Lagrange points `L1–L5`.
- **Earth Focus (23.4°)**:
  - **3D, Side, and Sun Angles Views**: real continental coastlines (*Natural Earth 110m Land*), exact day/night terminator, daylight duration, maximum solar altitude, and insolation metrics by date, latitude, and axial tilt (`0°` to `90°`), plus a concise *Key Takeaways* summary.
  - **Proportional Moon**: 27% radius scale, 27.32-day sidereal orbit (`e = 0.0549`, `5.14°` inclination), and realistic lunar eclipse darkening when passing through Earth's shadow.
  - **4th View — Tidal Effect**: Moon tidal locking, two opposite oceanic bulges, smooth radial `📍 Beach` marker, synchronized `0–24 h` manual slider, and an optional **+ Sun's pull** toggle (fixed parallel solar rays from the left) to compare *spring tides* (Moon aligned) and *neap tides* (Moon at 90°).
- **Explanations Tab (EN & FR)**: 10 educational sections with a chapter jump bar (`.headline-tags` with smooth hover transition) and verified scientific references (NASA, ESA, NOAA, IMCCE / Paris Observatory, CEA, SHOM).
- **Standalone & Accessible**: runs directly from local `index.html`, local `.webp` planetary thumbnails, native `<dialog>` modal, and `prefers-reduced-motion` support.

## Running Locally

Open `index.html` directly in any modern browser (no build step, no server, no external CDN required).

## License

MIT — © Thierry P. Gaillard
