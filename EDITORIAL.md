# Editorial, provenance and location system — 1.0.0

## What changed
- Added NSS symbol/badge explainer with official NSS and revised-manual references.
- Added optional location hierarchy to News Report, Writing Desk, Documentary and Volunteer Diary: country → state → district → taluk/sub-district → local body → locality → ward/street/landmark → venue.
- Kerala's 14 districts are available. Malappuram taluks are prefilled from the district administration; other taluks/local-body names are entered manually to avoid pretending an incomplete dataset is exhaustive.
- Added premade English, Malayalam and Hindi fill-in news structures, plus newspaper-style report structure, separate lead/body fields, optional byline and attributed quotation, source reference, human review confirmation and evidence status.
- Added visible provenance badges. `Official` is restricted to HTTPS `.gov.in` / `.nic.in` references; this is a domain-level gate, not a claim that the URL proves the report. Unit-confirmed requires a human review tick.
- Added Indian language choices. English, Malayalam and Hindi have starter text; other languages are explicitly manual-authored mode until reviewed language packs are ready.
- Added a local-terminology field so writers can preserve context-sensitive words rather than forcing literal translation.

## Data compatibility
- Existing primary storage key `nss393-unit-v1` remains unchanged.
- Existing diary `location` string remains compatible; new structured `locationParts` is additive.
- Documentary records retain the existing fields and add optional `location`, `sourceStatus`, `sourceReference` and `editorReviewed`.
- No existing records are deleted or migrated destructively.

## Limits / honest status
- The Malappuram taluk list is source-backed. Other districts' taluk/local-body lists are not claimed complete; users can enter them manually.
- No automatic geocoding, GPS capture or external data upload is introduced.
- No language is described as fully supported merely because a dropdown option exists.
- An official-domain URL alone cannot prove a claim; the editor must inspect the source content.
- Device-level browser/Android tests and native APK build remain separate release gates.
