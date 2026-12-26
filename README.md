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
- `assets/pouring-hope-cup-recovery.png` — user-provided Cup Recovery pouring-cup artwork used in the “Celebrating Unleashed Potential” section.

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

The form posts to the configured Formspree endpoint from the static site and
includes a honeypot spam field. Its endpoint is
`https://formspree.io/f/mvkrdrye`; Formspree account access is needed to confirm
the recipient and delivery settings.

The page displays an in-place success message only when Formspree accepts the
submission, and a helpful error if the request fails. The submit button is
disabled while a request is in progress. A successful browser-mocked test
confirms the client flow; actual message delivery has not been verified. Call
`502-822-9155` or email `Cuprecovery26@gmail.com` directly as alternatives. No
Formspree secret or Stripe payment key is included.

The Gospel is central to the page, with brief ESV excerpts from Matthew 25,
John 14:6, and Romans 5:8. Each quotation is labeled and linked to its full ESV
passage; the required ESV copyright notice appears in the footer. Service
categories are shown without unverified program claims. Stripe giving remains
disabled until checkout is configured and tested.
