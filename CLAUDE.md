# Working on this site

Read `README.md` first. Commit locally only; Richard pushes.

## URL map (permanent once a store listing uses them)

| App | Page | Privacy | Support | Support email | General email |
| --- | --- | --- | --- | --- | --- |
| SousCard | `/apps/souscard/` | `/apps/souscard/privacy/` | `/apps/souscard/support/` | support.souscard@fortytoone.ca | souscard@fortytoone.ca |
| Inkfall | `/apps/inkfall/` | `/apps/inkfall/privacy/` | `/apps/inkfall/support/` | support.inkfall@fortytoone.ca | inkfall@fortytoone.ca |

Consulting and building enquiries go to richard@fortytoone.ca.

## Code rules

The site must stay easy for a person to maintain: a moderately experienced web developer should
be able to open it and understand it.

- Names are whole words that say what a thing is: `contact-section`, not `cs` or `wrap2`.
- One CSS declaration per line, in the file for that part of the site, in page order.
- A comment explains why something is there when the code alone does not.
- No frameworks, build tools or minified code. Plain HTML, CSS and JavaScript.
- When a file or its purpose changes, update the tables in `README.md`.

## Layout rules

- The look comes from the Forty to One design system: Stone and Lake grounds, Newsreader for
  headings, Hanken Grotesk for the rest. No shadows, no gradients, sentence case.
- Amber as text appears at most once per page, on one word of a large headline.
- App pages sit in a Forty to One frame, and the app's own look applies only inside its panel
  or band, through the `--app-*` values.
- Every page is a real URL, not a tab or an anchor, and works on its own.

## Things that bite

- `CNAME` is written by GitHub when the custom domain is saved in Settings. Pull it; never
  create or delete it by hand. A stale one moves the domain.
- No `.nojekyll`: it would switch Jekyll off.
- Claims on an app's page must match its privacy policy. SousCard sends anonymous usage
  analytics that can be turned off, so never write "no analytics" for it.
- Inkfall's policy names crizzydevelopment@gmail.com once, because the released app addresses
  its passage reports there (`ReportComposer.kt`). Change it when a release changes the app.
