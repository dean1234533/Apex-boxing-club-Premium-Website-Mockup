# Apex Boxing Club

An editorial website concept for a fictional boxing club. Charcoal, warm ivory and oxblood, a cinematic photographic hero, restrained typography and editorial serif details.

## Preview locally

No build step or dependencies are needed. From the project directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173 in your browser.

## Files

- `index.html`: page content and accessible native controls
- `styles.css`: design tokens and responsive layouts
- `script.js`: mobile navigation, timetable, training-plan summary and enquiry preview
- `assets/`: locally stored boxing photography
- `.21st/`: recorded design direction

## Interactions

The timetable switches between the four supplied sample days. The weekly/monthly planner updates a text summary and transfers the request into the enquiry form. Notes render as plain text. The enquiry form validates required name and email fields and displays a demo status; it does not send or store personal data or make bookings.

Navigation supports keyboard focus, an Escape-to-close mobile menu, a skip link and reduced-motion preferences. Layouts adapt from phone to wide desktop.

## Assets

Photographs from Unsplash, retained from the original concept and stored locally:

- https://images.unsplash.com/photo-1708793726822-2f068637e4ee (image ID: photo-1708793726822-2f068637e4ee)
- https://images.unsplash.com/photo-1711476326446-bc0b6fffdab3 (image ID: photo-1711476326446-bc0b6fffdab3)

Barlow Condensed, DM Sans and Cormorant Garamond load from Google Fonts, with local system font fallbacks. No icon library or runtime package is required.

The reviews section restores four sample member stories from the original concept, clearly labelled as sample content. Previous/Next buttons change the visible review without automatic rotation.

Additional glove photograph: https://images.unsplash.com/photo-1549719386-74dfcbf7dbed

Built by [Dean Da Dev](https://www.dean-da-dev.co.uk/).

## Card imagery and mobile layout

All six class cards use separate, locally stored image layers. Hover or keyboard focus reveals the image; phones and tablets reveal each image as its card scrolls into the central reading area, dimming it again outside that area. Reduced motion disables the transitions. Each full card links to the enquiry section.

The hero heading and introduction overlay the photograph. Its actions and supporting details sit in a separate band underneath, including on mobile.

Additional class images from Unsplash:

- https://images.unsplash.com/photo-1561532325-7d5231a2dede
- https://images.unsplash.com/photo-1611816153165-fed23698666d
- https://images.unsplash.com/photo-1773289338378-2d083b1e5b84
