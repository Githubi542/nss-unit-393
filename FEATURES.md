# NSS 393 Enhanced Candidate — 4 December 2026

## Source and version comparison
This package was built from the user-uploaded `NSS_393_GHHS_V1_CREATIVE_STUDIO_2026-12-03.zip` (17 entries). Its release notes identify the Creative Studio Pro V1 package, including photo editor, collage, photo movie and WebM video merge. Its documented limitations include no trimming, no timeline, no transitions, no per-clip audio mixing, and no MP4 encoder. The separate 4 December advanced add-on was previously produced against an extracted V18 source and was explicitly not integrated into the 3 December ZIP. This candidate adds that add-on as separate classic scripts, without changing the existing storage key or legacy migration code.

## Added
- Batch/year workspace and batch-specific action plans using the add-on's `S` and `save()` integration contract.
- Video Lab: clip trim in/out, reorder, remove, optional original audio, optional music volume, fade-through-black and WebM rendering. Browser codec support varies.
- Five soft palettes: NSS Calm, Service Green, Saffron Mist, Indigo Glow and Midnight.
- NSS knowledge reference in Settings with Malayalam and English explanations, Kerala/India activity themes, and a Malayalam NSS Geetham section containing only the user-provided phrase “മനസ്സ് നന്നാകട്ടെ, മതമേതെങ്കിലും ആകട്ടെ…”. Full song lyrics were not invented.
- Local reminders for report deadlines, permissions and follow-ups, stored under a separate key `nss393-local-reminders-v1`.

## Preserved
- Existing `nss393-unit-v1` storage key.
- Existing legacy migration marker and legacy key priority.
- Existing Creative Studio V1 module and existing app sections.
- QA fixture remains outside the runtime folder.

## Deployment
Upload the contents of this folder to a preview deployment under the existing Cloudflare project and domain. Do not delete/recreate the production project. Keep a verified backup. The add-on scripts are included in the service-worker precache. Test in a fresh preview origin first; browser storage is origin-scoped, so do not test restore by overwriting the production workspace.

## Known limitations / unverified
- This candidate has not been run in a real browser or on the user's Vivo phone.
- Video Lab depends on MediaRecorder, canvas captureStream, Web Audio and a supported WebM codec. MP4 export is not provided.
- The advanced add-on expects classic-script lexical access to the existing global `S` and `save()` bindings. The supplied index has `const S` and `function save()` in its inline classic script; this needs runtime integration verification.
- The NSS Geetham section is a reference placeholder using only the phrase supplied by the user, not a complete verified lyric sheet.
- Kerala/India activity themes are suggestions, not official mandatory NSS calendars.
- Cloudflare CI/CD, Zero Trust and production deployment are documented architecture recommendations only; no account connection or deployment was performed.
