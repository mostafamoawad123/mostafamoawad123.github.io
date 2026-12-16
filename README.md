# mostafamoawad123.github.io

Personal portfolio site — plain static HTML/CSS/JS, no build step.

Pages: `index.html` (About), `work.html` (Work), `contact.html` (Contact).
Shared: `site.css` (styles), `site.js` (light/dark toggle), `lang.js` (Arabic/English), `contact.js` (contact form).

## Swap the hero photo

Replace **`photo.jpg`** with a new picture, keeping the same file name. Any portrait shape works: the card follows the photo and never crops or stretches it.
Use a portrait crop, roughly 4:5 (for example 820×1025 px). Nothing else needs changing.

## Turn on the contact form (EmailJS)

1. Create an EmailJS account and add an email service. In the template set
   "To Email" to `m.moawad.mostafa@gmail.com` and use `{{from_name}}`, `{{reply_to}}`, `{{message}}`.
2. Open `contact.js` and fill the three values at the top: `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY`.
3. In EmailJS, allow the site origin `https://mostafamoawad123.github.io`.

Until those three values are filled, the form shows a clear "not connected yet" note
and never claims to have sent anything.

## Project screenshot

`hind.jpg` is the phone screenshot of the Hind Koshary site shown on the Work page.
