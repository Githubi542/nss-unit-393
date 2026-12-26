# NSS 393 Creative Studio Pro — V1.0

This module is bundled locally as `studio-module.js`. It has no CDN, external JavaScript dependency, analytics, media upload endpoint, or cloud-rendering requirement.

## Included

- Photo editor: local image load, original/mono/sepia/vivid/warm/cool/bright/dramatic looks, brush blur, manual clone-stamp retouch, reset, PNG export.
- Collage maker: 2-column grid, split, three-photo, six-photo and hero layouts; clean, NSS navy, midnight, cream, rounded and polaroid treatments; up to 20 images (100 MB total; 40 MP per image).
- Photo movie: renders a sequence of photos into a WebM video using `canvas.captureStream()` and `MediaRecorder`; optional local audio soundtrack mixed using Web Audio.
- Video merge: plays up to 8 selected local clips in their chosen order and records the canvas as WebM; optional soundtrack. Original clip audio is muted in this first implementation.
- Photo project autosave: latest edited photo is saved as a Blob in a separate IndexedDB database named `nss393-creative-studio-v1`. This does not alter the NSS app's existing `nss393-unit-v1` records or legacy migration keys.

## Important capability boundaries

- The clone-stamp tool is manual patching, not automatic semantic object detection or generative fill. Users select a clean source region and paint over the object. Complex textures and backgrounds may show repetition or seams.
- Blur is a brush effect; it is not automatic face detection. Users must manually paint over any region they want blurred.
- Video output is WebM, not MP4. Browser codec support varies. The app does not include a large FFmpeg/WebAssembly runtime because that would increase download size and memory pressure on lower-end phones.
- Video merging is real-time. Keep the app foregrounded and the screen awake. The initial version mutes source clip audio and uses the optional soundtrack track. It does not yet provide per-clip trimming, transitions, timeline editing, captions, or original-audio mixing.
- Export uses browser APIs. If `MediaRecorder`, canvas capture, Web Audio, or a supported WebM codec is unavailable, the tool reports the limitation rather than uploading media or pretending an export succeeded.

## Phone usage

1. Open Creative Studio in NSS 393.
2. Use Photo editor or Collage for still-image work.
3. For movies, select a modest number of images, choose 2–10 seconds per image, optionally select an audio file, and render. Rendering takes approximately the duration of the finished movie.
4. For video merge, choose clips in the intended order and optionally add a soundtrack.
5. Save exported files to a private folder. Use only media, music, fonts and logos you own or have permission to use.

## Storage and privacy

- Processing is local in the browser. Selected media is not sent to the NSS server by this module.
- Photo autosave uses a separate IndexedDB database and may be removed by clearing site data, browser storage pressure, or uninstalling/clearing the browser profile. Export important originals and finished projects.
- Avoid real volunteer photos or personal information in public demonstrations. Obtain appropriate consent before publishing identifiable people.

## QA status

Static JavaScript syntax checks, HTML inline-script syntax check, asset-presence checks, unique-ID checks and ZIP integrity checks are performed for this package. Physical Android testing, codec support on the user's phone, large-file memory behaviour, touch accuracy and complete export playback must still be tested on the target device. Do not treat static checks as proof of those device-level behaviours.
