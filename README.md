# Ahmed Mohamed — Network & Systems Portfolio

A bilingual, data-driven single-page portfolio built with HTML5, CSS3 and
Vanilla JavaScript. English is the default language; Arabic switches the full
interface to RTL and the preference is saved in `localStorage`.

## Run locally

Open `index.html` directly in a modern browser. No build step or package
installation is required. For the most consistent local testing, you can also
serve the `portfolio` folder with any static web server.

## Edit content

Almost all content and visibility settings live in `js/data.js`:

- Update `personal` for identity, contact links and CV.
- Update `skillGroups`, `projects`, `certificates`, `experience` and
  `education` for portfolio content.
- Change `settings.sectionOrder` to reorder sections.
- Set a value in `settings.sections` to `false` to hide that section.
- An empty optional array such as `experience: []` is hidden automatically.
- Every translatable value follows the `{ en: "...", ar: "..." }` pattern.

## Contact form

The included form validates input and demonstrates loading/success states
without sending data. Replace the timeout in `initContactForm()` inside
`js/app.js` with a Formspree, EmailJS or custom endpoint integration. Do not
place secret API keys in client-side files.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── data.js
│   ├── app.js
│   ├── language.js
│   ├── animations.js
│   └── projects.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── cv/
└── README.md
```

All names, contact details, credentials and education entries are temporary
placeholder content and should be replaced before publishing.
