# PLACE.PLACES.WBSps.ca

The **PLACES** bucket of the Ward-Beck XTM: everywhere else microphones are, in one bucket. Pick the place from the
footer's PLACEMENT drop-up, which lists the places in columns: DEVICES · BROADCAST · LIVE · PUBLIC · SAFETY · MEDICAL ·
SCIENCE · MAPS. Phones and cars; studios, stages and control rooms; stations and airports; cockpits, ship bridges and
911 dispatch; hearing aids and clinics; factories, the sea floor and a rover on Mars; and microphones on a map (a
city's sensors, a harbour's hydrophones).

| | |
|---|---|
| Where a position stands | Panned round the listener, like the [ARENA](https://github.com/WardBeckSystems/PLACE.ARENA.WBSps.ca). Rooms ring by how far out a position stands. On a map, or wherever the mics are wired or radioed in, a position is never heard late. |
| How tall it stands | How loud: flat = OFF … +10 dB. |

The data is in [Placements.WBSps.ca](https://github.com/WardBeckSystems/Placements.WBSps.ca): one JSON file per placement, its patch list (channel, name, mic type, pattern, position) first. `src/modules/venue/pick.ts` in the XTM draws them and `tools/check-places.mjs` checks them.

## Files

| File | Job |
|---|---|
| `web/index.ts` | The catalogue (`PLACES`, the files of Placements.WBSps.ca) and the view (`PlacesView`) of the picked place |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` of the XTM checks |

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
