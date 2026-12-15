# TravelCRM — Atelier / Premium travel workspace

## Run in VS Code

1. Extract `travelcrm-atelier-premium.zip`.
2. Open the extracted folder in VS Code.
3. Install the **Live Server** extension and right-click `index.html` → **Open with Live Server**.
4. Hard refresh with Ctrl+Shift+R if the previous styles are cached.

Alternatively run `python3 -m http.server 3000 --bind 0.0.0.0` in this folder.

### Login

Super admin: `admin@crm.com` / `admin123`.
Create an agency using the admin form, then log out and sign in using that agency's credentials. No new demo agency has been added to your storage.

## Premium edition

This edition replaces the previous coral dashboard with a new premium travel composition:

- Editorial ivory, charcoal, muted olive and restrained gold palette.
- Serif travel headings paired with readable sans-serif form controls.
- Photo-led itinerary desk, new journey hero, compact metrics and direct shortcuts.
- New floating mobile navigation dock.
- Full-width property photography and refined stay cards.
- Restyled itinerary steps, vehicle selection, upload slots, settings and reusable templates.
- New mobile and desktop sign-in composition.
- Reworked print-friendly PDF styling and transparent logo backgrounds.
- The scenic Kashmir cover image is AI-generated decorative imagery, not a real property photograph. It is bundled locally and needs no external image server.

Keep **all files and the assets folder** together. The application now loads `premium.css` and `premium.js` after the existing base layers. The two new files provide the new composition; the prior files remain necessary compatibility foundations, not alternative themes. There is no theme chooser.

## Preserved responsive foundations

- Original visual styling replaced with a clean light workspace, warm coral actions, navy text, subtle borders and consistent typography.
- Mobile bottom navigation for the four existing sections. Desktop retains a sidebar.
- Mobile top header with sign-out control.
- Redesigned desktop and mobile login.
- Real agency-scoped document/property/subscription summary cards (no invented growth figures).
- Searchable saved-document collection.
- Tables become labeled cards on phones, including admin controls.
- Single-column phone forms, 48px inputs, larger controls and no forced input zoom on iOS.
- Single-column hotel cards and two-column upload slots on phones.
- Mobile Build / Preview tabs prevent cramped side-by-side editing.
- A4 preview uses a fixed 740px canvas with a scaled parent. This does not add transforms to the exported document markup. Original PDF content, theme settings, storage and generation functions are retained, with refreshed document styling and transparent logo backgrounds.
- Improved step navigation scrolling, focus visibility, accessible form-label associations, keyboard-operable stars, reduced-motion support and safe-area spacing.
- Added visual-only empty states and search feedback.

## Preserving your original functionality and data

`app.js` and `firebase-config.js` are **byte-for-byte unchanged** from the uploaded files. Their original backup copies are included under `original-backup/`. Existing storage keys and record formats are unchanged.

`style.css` is also the original base stylesheet. The new `redesign.css` loads after it, and `mobile-ui.js` enhances the existing DOM and wraps selected render/navigation functions without replacing their business logic.

`index.html` now loads these two new files and includes mobile safe-area/theme metadata. Do not omit the new files when copying the project.

To preserve existing browser data, use the same browser, hostname and port as before. LocalStorage is tied to the site's origin; another port or browser has a separate store. Do not clear browser site data unless you intend to delete those local records.

## Important existing limitations

The uploaded app uses LocalStorage for agencies, settings, hotels and saved PDF snapshots. Despite its name, the uploaded `firebase-config.js` contains another version of application logic, not a working Firebase SDK configuration. It was not loaded by the original HTML and remains unloaded to avoid duplicate declarations. Its contents have been preserved, not converted into a new Firebase integration.

This redesign does not introduce backend authentication, production tenant security, cloud sync, new invoice features, or subscription enforcement improvements. Existing client-side account/password/subscription behavior remains as supplied. Do not treat LocalStorage role checks as secure authorization. Use server-enforced authentication and tenant rules before handling real customer data.

The original PDF library loads from cdnjs, so PDF export requires internet access and a browser that permits downloads. No new external font, icon or image dependency is added by this redesign. The login illustration is inline SVG.

The original builder reinitializes when its navigation tab is reopened; this pre-existing behavior is preserved. Avoid switching away while working on an unsaved itinerary. The mobile Build / Preview toggle does not switch the application tab or reinitialize the builder.

## Browser checks performed

Automated headless Chromium checks:
- 320, 360, 390, 430, 768, 1024 and 1440px viewport widths.
- Documents, Hotels, Builder and Settings screens: no horizontal document overflow.
- All five builder steps and mobile PDF preview at 320, 360, 390 and 430px: no horizontal overflow.
- Admin login and agency creation, logout and agency login.
- Hotel creation form opens without horizontal overflow on mobile.
- Itinerary PDF generation and download on mobile.
- Saved snapshot appears in document collection and can be downloaded again.
- Saved document cards fit at 320, 390 and 1440px.
- No JavaScript page errors in those flows.

This is not exhaustive device/browser, backend, upload or long multi-page PDF testing. Physical iOS/Android device testing remains advisable.

## Files to deploy

- `index.html`
- `app.js` (original)
- `style.css` (original base)
- `redesign.css` (new presentation)
- `mobile-ui.js` (responsive interface foundation)
- `premium.css` (premium visual system)
- `premium.js` (new editorial screen composition)
- `assets/kashmir-hero.jpg` (bundled AI-generated decorative cover)
- `firebase-config.js` (preserved reference; not loaded)

`original-backup/` is included for rollback and is not needed on your production server.

Additional premium-edition checks: four hotel images upload and save, selected property toggles into the builder, vehicle selection layout, and all expanded settings fit at 320, 390, 768 and 1440px. No JavaScript page errors were observed in those checks.
