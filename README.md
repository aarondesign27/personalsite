# Mila Stone portfolio

A hand-coded, dependency-free rebuild of a dark portfolio site: an orbiting
bubble gallery with a counting loader, hover focus, filters, a full-screen
menu, and work, project, about and contact pages.

## Preview locally

```bash
./preview.sh          # then open http://localhost:4173
./preview.sh 8080     # or pick another port
```

No build step and nothing to install; it only needs Python 3 (any static file
server works, for example `npx serve .`). Opening `index.html` directly also
works, but a server is closer to how it will be hosted.

## Files

- `index.html` – page shell, menu markup
- `styles.css` – all styling and CSS transitions
- `app.js` – router (`#work`, `#about`, `#contact`, `#work-<slug>`), gallery engine, loader, menu, pages
- `art.js` – procedural artwork drawn on canvas (stand-ins; replace with real images)

## Notes

- The contact form is not connected to anything.
- The layout is based on a Framer template by Nurmukhammad; check its licence before publishing.
