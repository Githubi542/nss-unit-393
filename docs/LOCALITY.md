# Locality-aware NSS content model

## Purpose
NSS Unit 393 content should be relevant to the selected place without pretending that a location, partner, event, statistic or outcome has been verified when it has not.

## Location hierarchy
The local profile stores optional, editable levels: Country; State / Union Territory; District; Taluk / Tehsil / Block; Locality / Panchayat / Municipality; and Institution / venue.

The default profile is India → Kerala → Malappuram → Pookkottumpadam → Government HSS Pookkottumpadam. Taluk is intentionally blank until the unit confirms the exact administrative description it wants to use. The V1 location picker offers Kerala districts and the source-backed Malappuram taluk list; unknown taluks and local-body details remain manually editable. Users may skip levels, enter another region, or override the location for a specific activity.

The profile is stored inside the app's existing local settings object, so it remains on the same device and participates in the existing local app backup. No location is sent to a server. Do not add automatic geolocation or infer a village from IP address.

## Content rules
- The unit profile is a default, not proof that an activity happened there.
- Activity location and institution/venue can differ from the unit's usual location.
- Keep locality names in their locally accepted spelling; allow Malayalam and other scripts.
- Do not fabricate taluks, wards, panchayats, partners, attendance counts, officials, quotes or outcomes.
- For a report outside the unit's home district/state, replace the location fields for that report and restore the unit profile afterwards if desired.
- The news generator retains a free-text venue field in addition to the hierarchy.


See `docs/EDITORIAL.md` for the V1 implementation, field names and Malappuram source reference.
