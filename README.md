# Forty to One: public site

The source of <https://fortytoone.ca>. GitHub Pages builds it with
[Jekyll](https://jekyllrb.com/docs/) each time `main` is pushed. It is plain HTML, CSS and a
little JavaScript, with nothing to install and no build step of its own.

**This repository is public and so is its history.** Nothing but the site belongs in it.

## Where to change things

| To change | Edit |
| --- | --- |
| Words on the homepage | `index.html`, which runs in the same order as the page |
| An app's page | `apps/<app>/index.html` |
| An app's privacy policy or support page | `apps/<app>/privacy/index.html`, `apps/<app>/support/index.html` |
| An app's status line or email addresses | `_data/apps.yml` |
| An app's colours or fonts | `assets/css/app-themes.css` |
| The site's own colours, fonts or buttons | `assets/css/base.css` |
| The menu at the top | `_layouts/default.html` |
| The footer | `_includes/footer.html`; `_includes/app-footer.html` on app pages |
| The contact email address, or the contact form's script address | `_config.yml` |
| SousCard's screenshots | the list at the top of `apps/souscard/index.html`, and the images in `assets/apps/souscard/` |
| The website's own privacy page | `privacy/index.html` |

## How a page is put together

The lines between the `---` marks at the top of a page are its settings: its title, its
description for search engines, and the layout that wraps it.

| Layout | Used by |
| --- | --- |
| `_layouts/default.html` | The homepage, site privacy, `/apps/` and "Page not found" |
| `_layouts/app.html` | Each app's main page |
| `_layouts/app-document.html` | Each app's privacy and support pages |

Layouts share the pieces in `_includes/`. Text such as `{{ app.name }}` is filled in by Jekyll.

## Styles and scripts

| File | Covers |
| --- | --- |
| `assets/css/base.css` | Colours, fonts, buttons, and pieces used everywhere |
| `assets/css/header-footer.css` | Headers and footers |
| `assets/css/homepage.css` | The homepage, section by section |
| `assets/css/app-themes.css` | Each app's colours and fonts |
| `assets/css/app-pages.css` | Each app's main page |
| `assets/css/text-pages.css` | Privacy, support and other text pages |
| `assets/js/contact-form.js` | Sending the contact form |
| `assets/js/screenshot-gallery.js` | SousCard's screenshot viewer |

Phone layouts are at the end of each stylesheet. Class names say what a thing is
(`engagement-steps`, `store-button`), not how it looks.

## Adding an app

1. Add its name, status and email addresses to `_data/apps.yml`.
2. Add its colours to `assets/css/app-themes.css`, as `.app-<name>`.
3. Copy an existing folder in `apps/` and change the text. Set `app:` at the top of each page.
4. Add its card to the "Our apps" section of `index.html`, and its link to `apps/index.html`.

## The one rule

**A privacy policy has to stay reachable.** Google Play requires the URL on a listing to be
live, public, non-geofenced and specific to the app. Do not rename or move a directory that a
published listing points at; add a new one and leave the old one in place.

## The contact form

GitHub Pages cannot send email, so the form posts to a Google Apps Script. Its address is
`contact_form_url` in `_config.yml`; while that is empty the homepage shows an email button
instead. The script and the steps to deploy it are in `_apps-script/contact-form.gs`, which is
not published with the site. The running copy is the file `ContactForm.gs` in the Apps Script
project "Forty To One Site", under richard@fortytoone.ca; keep the two the same.

## Publishing

Push to `main`. The site updates a few minutes later, and the repository's Actions tab shows
the build. The `CNAME` file is written by GitHub when the custom domain is set, so leave it to
GitHub. To preview changes before pushing, install Jekyll and run `jekyll serve`.

## Where the old site went

The pages at `apps.crizzy.ca` are served from `crizzy-hosting-shift`.
