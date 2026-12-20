# Forty to One: public site

The source of <https://fortytoone.ca>, built by GitHub Pages with Jekyll from `main`.

**This repository is public and so is its history.** Nothing but the site belongs in it.

## Layout

```
index.html                    the homepage
apps/<app>/                   each app's page, in the app's own look
apps/<app>/privacy/           its privacy policy
apps/<app>/support/           its support page and FAQ
privacy/                      the website's own privacy page
_data/apps.yml                each app's name, status and email addresses
_layouts/, _includes/         the shared page frames
assets/site.css               all styling
_apps-script/contact-form.gs  the contact form's script; not published with the site
```

Adding an app: an entry in `_data/apps.yml`, a directory under `apps/`, and its `--app-*`
colours in `assets/site.css`.

## The one rule

**A privacy policy has to stay reachable.** Google Play requires the URL on a listing to be
live, public, non-geofenced and specific to the app. Do not rename or move a directory that a
published listing points at; add a new one and leave the old one in place.

## The contact form

GitHub Pages cannot send email, so the form posts to a Google Apps Script. Its address is
`contact_form_url` in `_config.yml`; while that is empty the homepage shows an email button
instead. The steps to deploy it are at the top of the script.

## Where the old site went

The pages at `apps.crizzy.ca` are served from `crizzy-hosting-shift`.
