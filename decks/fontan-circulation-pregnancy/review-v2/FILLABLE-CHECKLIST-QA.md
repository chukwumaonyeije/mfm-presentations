# Fillable checklist validation — December 6, 2026

The existing `fontan-pregnancy-checklist.pdf` URL now serves a one-page AcroForm PDF with 11 independent checkboxes and seven text fields: patient/identifier, gestational age, visit date, ACHD contact, MFM contact, anesthesia contact, and delivery site.

All fields have descriptive tooltips and printable appearances. The published form starts blank with unchecked, optional checkboxes. It has no submit action or embedded patient information. Users fill the downloaded PDF in a supporting viewer and save a copy.

Validation used a separate synthetic test copy, never the publication file:

- Confirmed one page and 18 uniquely named form fields with bounds inside the page.
- Populated every text field and checked every checkbox; saved and reopened the PDF and verified persistence.
- Cleared all checkboxes after reopening and verified the saved cleared state.
- Visually reviewed blank and filled renderings for clipping, overlaps, and legible field values.
- Updated presentation, catalog, homepage feature, and quiz resource labels to identify the PDF as fillable.
- Regenerated the presentation PDF and passed all slide viewport/navigation/print checks.

The clinical checklist content and quiz questions/answers were not changed in this release.
