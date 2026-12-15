# Inclusions, Exclusions and Supplement Cost update

## Install
Replace index.html and add package-clauses.js and package-clauses.css alongside it when upgrading from the approved PDF/hotel-fix edition. For older editions, use the full ZIP. Keep all other files/assets. Refresh after deployment; do not clear local storage.

## Behaviour
Settings contains three separate saved agency lists. Builder Step 6 offers the same add/delete controls. Lists are shared agency defaults, not per-itinerary overrides; this is explicitly explained in Step 6. Defaults: 10 inclusions, 10 exclusions and 5 supplement descriptions as supplied. Laundry spelling corrected. Defaults are seeded only when a field is absent; deleting all entries remains saved after reload. Other settings and existing records are preserved.

New PDFs display the lists at the end, after existing terms/policies and before the footer. Empty lists are hidden. Each of the three templates uses its own presentation. Supplement costs are descriptive only and do not alter the calculated package total. Previously saved PDF snapshots retain their original contents.

## Verification
Default counts, add/delete in every group, empty-list persistence, literal HTML handling, Settings/Step 6 synchronization, all-template placement and exports, saved snapshot/re-download, 150 existing layout checks, 12 template/viewport checks and 8 new settings viewport/theme checks passed in Chromium. No physical-device testing claimed.
