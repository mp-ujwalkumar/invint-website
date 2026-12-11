# INVINT website

Static website for INVINT (Inventive Insights Technologies). No build step: plain HTML, CSS and JavaScript.

## Structure

- `index.html`: homepage
- `css/styles.css`: all styles (brand colours are CSS variables at the top)
- `js/main.js`: section content (services, features, steps), scroll animations, agent animation and contact form

To add a page, copy `index.html`, keep the header and footer, and link it from the nav.

## Local preview

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploying to Hostinger

Pushing to `main` runs `.github/workflows/deploy.yml`, which uploads the site over FTP.
Add these repository secrets in GitHub (Settings > Secrets and variables > Actions):

| Secret | Where to find it in Hostinger hPanel |
| --- | --- |
| `FTP_SERVER` | Websites > Manage > Files > FTP Accounts (FTP IP or hostname) |
| `FTP_USERNAME` | Same page |
| `FTP_PASSWORD` | Same page (set or reset it there) |
| `FTP_SERVER_DIR` | Optional. Folder to upload into, for example `public_html/` if the FTP account opens one level above it. Must end with `/`. |

Alternatively, Hostinger's built-in Git deployment (Websites > Manage > Advanced > Git) can pull this repository into `public_html`.

## Before launch

- The contact form does not send email yet. Connect it to a form service or a small PHP mail script on Hostinger.

## Caching

`index.html` loads `css/styles.css?v=...` and `js/main.js?v=...`. When you change the CSS or JS, bump the `v` value in `index.html` so visitors get the new files instead of a cached copy. `.htaccess` stops browsers from caching the HTML itself.
