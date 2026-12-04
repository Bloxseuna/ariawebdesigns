# Aria Studio

Static website for Aria Studio. No build command, packages, or server-side environment variables are required.

## Deploy on Netlify

1. Import this repository in Netlify.
2. Leave the build command empty.
3. Set the publish directory to `.` (the repository root).
4. Deploy. Netlify serves the security headers in [`_headers`](./_headers).

The WhatsApp contact number and Yoco payment page URL are configured in `app.js` and `index.html`. The Yoco link opens Yoco-hosted checkout; no payment credentials belong in this repository or in browser JavaScript.

The listed website packages are limited to static pages and the features shown on the site. Customers provide their text and images; domains, paid assets, extra pages, and work beyond the included revisions are quoted separately.

## Security notes

- The site is static and does not receive or store payment-card details.
- Netlify response headers restrict script/style sources to this site, prevent framing, and disable unused browser permissions.
- Update the Content Security Policy in `_headers` if you later add third-party scripts, fonts, images, or integrations.
