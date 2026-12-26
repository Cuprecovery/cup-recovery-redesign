# Cup Recovery redesign

A responsive, no-build website concept for Cup Recovery, designed around faith,
hope, and restoration through Jesus Christ. The preview includes confirmed
phone and email links, a Formspree-ready contact form, and a donation checkout
that remains disabled until Stripe is configured.

## Files

- `index.html` — page structure, Scripture references, navigation, and contact details.
- `styles.css` — responsive layout, colors, typography, and component styling.
- `script.js` — accessible mobile navigation, Formspree submission, contact feedback, and current-year footer.
- `favicon.svg` — matching Cup Recovery cross-and-cup browser icon.
- `assets/hero-hopeful-horizon.png` — user-provided local hero photograph. Its licensing status has not been independently verified.

## Preview

Open `index.html` directly in a browser, or start a local static server from this
directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory .
```

Run the command from this repository's root, then visit <http://127.0.0.1:8000>.
The server binds to localhost and serves only this directory. The page uses
local system fonts and local image files; it does not rely on remote image or
font hosts.

## Connect the contact form

The form posts to Formspree from the static site and includes a honeypot spam
field. It needs the unique endpoint Formspree creates for your account; no
endpoint has been fabricated or added.

1. Create a free account at [Formspree](https://formspree.io/) using
   `Cuprecovery26@gmail.com`, then verify the address.
2. Create a new form in Formspree and set its recipient to
   `Cuprecovery26@gmail.com`.
3. Copy the endpoint URL Formspree generates for that form.
4. In `index.html`, paste that exact URL into the empty
   `data-formspree-endpoint` value on `#contact-form`.
5. Publish the updated static site and submit a test message. Verify receipt
   through Formspree before sharing the live site.

The form displays a success message only when Formspree accepts the submission,
and displays an error if the endpoint is missing or the request fails. Until
the endpoint is configured, visitors can still call `502-822-9155` or email
`Cuprecovery26@gmail.com` directly. No Formspree secret or Stripe payment key
is included.

The Gospel is central to the page, with brief ESV excerpts from Matthew 25,
John 14:6, and Romans 5:8. Each quotation is labeled and linked to its full ESV
passage; the required ESV copyright notice appears in the footer. Service
categories are shown without unverified program claims. Stripe giving remains
disabled until checkout is configured and tested.
