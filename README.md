# Mila Stone portfolio

A hand-coded, dependency-free rebuild of a dark portfolio site: an orbiting
bubble gallery with a counting loader, hover focus, filters, a full-screen
menu, and work, project, about and contact pages.

**Live preview:** https://aarondesign27.github.io/personalsite/

![Home gallery](screenshots/02-home.jpg)

## Screenshots

| Loader | Hover focus |
| --- | --- |
| ![Counting loader](screenshots/01-loader.jpg) | ![Hover focus on a project bubble](screenshots/03-hover.jpg) |

| Menu | Work index |
| --- | --- |
| ![Full-screen menu](screenshots/04-menu.jpg) | ![Work index](screenshots/05-work.jpg) |

| Project page | About |
| --- | --- |
| ![Project case study](screenshots/06-project.jpg) | ![About page](screenshots/07-about.jpg) |

| Contact | Mobile |
| --- | --- |
| ![Contact page](screenshots/08-contact.jpg) | <img src="screenshots/09-mobile.jpg" alt="Mobile home" width="260"> |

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
- `screenshots/` – images used in this README

## Notes

- The contact form is not connected to anything.
- The layout is based on a Framer template by Nurmukhammad; check its licence before publishing.
