# Excel Amadi

[Portfolio](https://xcelsama.is-a.dev/) · [Projects](https://xcelsama.is-a.dev/projects.html) · [Creative work](https://xcelsama.is-a.dev/creative.html)

I’m Excel Hephzibah Amadi, a full-stack developer and visual designer based in Port Harcourt, Nigeria. This site brings together software projects, graphic design, photo edits and my background in anatomy and media production.

## Local preview

Open `index.html` directly, or run `python3 -m http.server 8000` in this folder and visit [localhost](http://localhost:8000). The website uses static HTML, CSS and JavaScript. The host serves this directory directly without a build step.

## Editing

- `index.html` contains the featured project viewer, selected projects, education, experience, training and skills.
- `projects.html` contains three detailed projects and a filterable catalogue. Use a unique ID for each project and match its `data-group` to a filter button. A link such as `projects.html#atlas` goes directly to a project.
- `creative.html` links to individual pages in `work/`. Use paired images with matching framing for Lightroom comparisons.
- `contact.html` lists professional profiles. The CV link points to `files/Excel-Amadi-CV.pdf`.
- `css/styles.css` is shared across pages. The fonts in `fonts/` are bundled with their Open Font Licences.
- `js/portfolio.js` controls project switching, category filtering and photo comparisons. The project list and all detail pages are ordinary links.
- `images/canva/` contains web previews. Keep original design files in Canva. Project images live in `images/shots/` and Lightroom comparisons in `images/edits/`.
- `tools/screenshots.mjs` is optional. With Playwright and Chromium installed, run `node tools/screenshots.mjs` to create review copies in your system temporary folder. Check each capture and export it as WebP before updating the matching file in `images/shots/`. The mobile atlas screenshot comes from the [Android project](https://github.com/Xcelsama/Absolute_Anatomy).

## Checks before publishing

Run `node tools/check.mjs` to check links and page anchors. Test the project viewer, filters, photo sliders, CV and contact links in the browser. Check a narrow phone viewport and keyboard navigation.

The production site is deployed from the main branch of [Xcelsama/me](https://github.com/Xcelsama/me) through Vercel.

## Credits

The portfolio layout, text and projects are presented by Excel Amadi. Photography, client marks and third-party assets remain with their respective owners. Please ask before reusing the design, copy or visuals.
