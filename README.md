# PLACE.PLACES.WBSps.ca

The **PLACES** rack of the Ward-Beck XTM: everywhere else microphones are, in one rack. Pick the place from the
footer's PLACEMENT drop-up, which lists the places in columns: DEVICES · BROADCAST · LIVE · PUBLIC · SAFETY · MEDICAL ·
SCIENCE · MAPS. Phones and cars; studios, stages and control rooms; stations and airports; cockpits, ship bridges and
911 dispatch; hearing aids and clinics; factories, the sea floor and a rover on Mars; and microphones on a map (a
city's sensors, a harbour's hydrophones).

| | |
|---|---|
| Where a position stands | Panned round the listener, like the [ARENA](https://github.com/WardBeckSystems/PLACE.ARENA.WBSps.ca). Rooms ring by how far out a position stands. On a map, or wherever the mics are wired or radioed in, a position is never heard late. |
| How tall it stands | How loud: flat = OFF … +10 dB. |

`places.json` holds the data, which `src/modules/venue/pick.ts` in the XTM draws and `tools/check-places.mjs` checks.
`web/index.ts` is the rack. The Audio Tap mixes it
([PLACE.STAGE.WBSps.ca](https://github.com/WardBeckSystems/PLACE.STAGE.WBSps.ca) `rust/venues`, `/api/places`) to
`wbs-places-mix`.

Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved.
