# PDF stability fix
Replace index.html, pdf-export.js and scrapbook-template.js together. Hard-refresh the website. Generate a NEW PDF; old downloaded files and saved snapshots keep their old text/layout.

Scrapbook heading is now Overview. Signature and Scrapbook exports explicitly create one continuous PDF page. A fixed Generating PDF overlay protects the website during rendering; scroll is restored and download uses a blob download link rather than viewer navigation. Phone/browser auto-open preferences remain outside website control.

Validated actual 10-day / 5-hotel export: one PDF page, all hotels/clauses retained, Signature layout switching unchanged. No entered trip data is rewritten.
