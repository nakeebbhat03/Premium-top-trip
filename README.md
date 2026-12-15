# TravelCRM — Client-reference edition

Responsive HTML/CSS/Vanilla JavaScript travel CRM UI based on the supplied light agency dashboard and charcoal/mint studio references.

## Run locally

1. Extract `travelcrm-light-dark-reference.zip`.
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server** (Live Server extension).
4. Hard refresh with Ctrl+Shift+R if older styles are cached.

Alternative: `python3 -m http.server 3000 --bind 0.0.0.0`.

Admin login: `admin@crm.com` / `admin123`. Create an agency account, sign out, then use its credentials. The package does not add a fake agency or fake client records.

## Design and behavior

### Light workspace

- Navy/white agency header, photo-led travel banner, pastel action cards.
- New dedicated Dashboard, Collection, Hotels, Create and Settings navigation.
- Mobile bottom navigation; desktop sidebar.
- Real saved itinerary history, recent proposals and tenant-scoped counts.
- Searchable document collection with preview, download and delete.
- Horizontal hotel cards with stored photographs, stars, location and amenities.
- Hotel search, real star filters, hotel detail gallery and edit support.
- Organized company identity with existing logo upload and contact controls.
- Separate Appearance and PDF Branding settings panels.

### Dark workspace

- Charcoal surfaces, warm-white text and mint controls, inspired by the selected dark reference.
- All main screens, dialogs, settings and login support dark mode.
- Use the header sun/moon button or Settings → Appearance.
- Preference is saved in this browser under `travelcrm.theme.v2`; it is not a server-synchronized agency setting.
- Workspace theme does not recolor exported PDFs.

### Motion

- A brief plane/brand transition appears after successful sign-in.
- Clicking Settings from another tab shows a short gear animation before revealing settings.
- Settings animation is approximately 420ms plus 180ms fade; successful-login animation is approximately 650ms plus 180ms fade.
- These are visual transitions, not network loaders or claims of backend authentication.
- Operating-system/browser `prefers-reduced-motion` skips the transition overlay and disables movement.
- Rapid navigation cancels stale transition timers.

### Itinerary studio

- All original five steps remain: Guests, Overview, Route, Stays, Quote. The reference image's four labels do not remove the original overview step.
- Mobile Build / Preview views with a fixed-width A4 preview scaled in its parent.
- New adult/room steppers use the original pricing fields and recalculate totals.
- Switching tabs preserves current in-memory guest/day input; builder master-list choices refresh when reopened.
- This is not a persistent draft system: refreshing, signing out or closing the browser can still lose unsaved work.

### PDF export

- `pdf-export.js` exports a visible unscaled staging copy rather than the hidden mobile preview.
- Waits for images and fonts, checks for blank rendered pixels and only saves a history snapshot after successful export.
- Saved PDFs use the same safe export path.
- PDF content remains print-friendly in either UI theme; agency document colors are controlled separately.
- html2pdf.js is loaded from cdnjs. Export needs internet access unless the bundle is vendored locally.

## Assets and deployment

Upload these files and the entire assets directory together:

```
index.html
style.css
workspace.css
app.js
workspace.js
pdf-export.js
firebase-config.js
assets/
  journey-banner.jpg
  kashmir-hero.jpg
```

`original-backup/` contains the original uploaded source for rollback; it is not required on the hosted site.

`journey-banner.jpg` and `kashmir-hero.jpg` are AI-generated decorative travel imagery. They do not represent actual saved hotels and are not automatically inserted into exported itinerary covers. Those covers and hotel photographs still come from the agency's own uploads.

Do not mix this index.html with earlier Atelier/premium files. The current HTML loads only the original base `style.css`, the new `workspace.css`, the original `app.js`, the new `workspace.js`, and the fixed PDF script. The older redesign.css, premium.css, mobile-ui.js and premium.js are not part of this edition.

For existing LocalStorage records, use the same browser and same site origin (hostname and port). A different host/port has a separate browser store. Project files pushed to a repository do not include LocalStorage agency data or uploaded hotel photographs.

## Existing app and backend limitations

- `app.js` and `firebase-config.js` are preserved byte-for-byte from the uploaded originals. `workspace.js` layers UI behavior and additional view/edit helpers on top using the same IDs, storage keys and record shapes.
- The uploaded `firebase-config.js` is another version of client-side application logic, not a Firebase SDK configuration. It remains unloaded to avoid duplicate declarations.
- Authentication, passwords, tenant access and subscription rules in this local app are not production-secure. Backend integration is still required, as discussed.
- Current data is stored in LocalStorage; device synchronization, durable backups, cloud storage, persistent drafts and server authorization are not added by this UI work.
- The reference screenshots contain sample nightly rates, review counts, success rates, support links and three PDF-template choices. This edition deliberately does not invent those records or add nonfunctional controls for features absent from the uploaded app.
- The document workflow is the original itinerary builder, not a newly implemented tax-invoice system.
- Original image handling and browser storage quota constraints still apply. Large image libraries should use backend object storage.

## Checks performed

Headless Chromium, 320, 360, 390, 430, 768, 1024 and 1440px:

- 150 theme/viewport/screen/step checks: no document-level horizontal overflow, no JavaScript page errors.
- Login rejection, successful-login transition and settings gear transition.
- Theme switching and preference persistence after reload.
- Company-name saving and dynamic agency branding in the header.
- Four hotel photo uploads, hotel creation, edit, search and detail preview.
- Guest input preserved between application tabs and adult stepper recalculation.
- PDF generation while the mobile preview is hidden, in both workspace themes.
- Saved snapshot preview and PDF re-download.
- Expanded settings and populated dashboard/collection/hotel layouts at phone/tablet/desktop widths.
- Reduced-motion skips the transition overlay.
- Downloaded PDFs rasterized and inspected for visible content; matching pixel output between light and dark workspace exports was verified.

This is not exhaustive testing of all content lengths or physical Safari/Android devices. Real-device testing and backend/security testing are separate release tasks.
