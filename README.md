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

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

- M456 Places
- M456B Position
- M477 Return

### M456 Places

#### What it is for

The M456 Places holds all other locations where microphones are, such as an airport, a cockpit, a courtroom or a harbour. Use it for sound that is not on a stage or at a sport.

#### How it works

The list has columns such as VENUES, DEVICES, BROADCAST, WORKPLACES, PUBLIC, MEDICAL and MAPS. Each place brings its size, its floor, its echo and sixteen marks with names. A place in MAPS is a plan of microphones on cables or radio, so distance does not make them late. The Audio Tap keeps the marks that you move in each place. The mix goes out as the flow wbs-places-mix.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **Top screw** | Opens the list of all places in columns. Click a place to go to it. |
| 2 | **Map** | Shows the picked place with its floor and its sixteen named marks. A click picks a column. Drag a column to move it, and drag its top to set its level. Drag the empty floor to look from another side, and turn the wheel to come nearer. |
| 3 | **POP OUT** | Opens the bucket in a window of its own, to fill a second screen. |
| 4 | **CHANNELS** | Shows or hides the columns, their marks and what stands on them. Lit while they show. |
| 5 | **OUTPUTS** | Shows or hides the loudspeakers and their zones. |
| 6 | **INTERCOM** | Shows or hides the intercom panels and the headsets. |
| 7 | **TURRETS** | Shows or hides the announcer turrets. |
| 8 | **PERFORMERS** | Shows or hides the performers that the AIR SPACE has in this venue, with their frequencies. |
| 9 | **ANTENNA** | Shows or hides the antennas that the AIR SPACE has in this venue. |
| 10 | **LABELS** | Shows or hides the names on the map. |
| 11 | **ARROWS** | Shows or hides the arrows from a name to its item. |
| 12 | **Bank keys 1-24 to 121-128** | Select which channels of the console show, 24 at a time. The 16 positions of the place are in 1-24. |
| 13 | **DEMO screw** | The bottom screw. It moves all meters with a pretended event, to test the screen. No sound goes out. |

#### How to open a place and give it sound

1. Push the Top screw.
2. Find the column and click the name of the place.
3. Click a column on the Map.
4. Pick its sound at the red screen of the M456B.

**Result:** The column is green, and you hear the sound in that place.

#### How to listen to many microphones on a plan

1. Push the Top screw and click a place in MAPS.
2. Pick the flow of each microphone at its mark.
3. Look for the tall green columns.

**Result:** You see on the plan where the sound is.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The place has other names on its marks than you expect. | Each place brings its own names. | Click the Name of the M456B and type your own. |
| Some sources are different from the other places. | A place can bring its own sources, which stay in that place. | Pick your sources there again. The other places do not change. |
| A column stays flat on the floor as a ring. | The position has no source. | Pick a source on the M456B beside the map. |
| The columns move, but there is no sound. | The Audio Tap does the mixing, and it does not run. | Start the Ward-Beck Audio Tap. |

### M456B Position

#### What it is for

The M456B holds the settings of the one position that you picked on the map. Use it to give the position a sound, a name and an exact place.

#### How it works

The map and this module work on the same position: a drag on the map turns these knobs, and a knob moves the column. The source is a flow of the Audio Tap. The Tap makes it mono and puts it into the mix of the place. All places share the same sixteen sources, but each place keeps its own marks and levels. The Stage has no list of objects.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **Name** | Shows the name of the position. Click it to type up to 8 characters. |
| 2 | **Source screen** | The red screen. Selects the flow that sounds at this position. The mix of a place is not in the list. |
| 3 | **Object screen** | In all places except the Stage. Selects what the map draws at the position, such as a podium, a chair or a guitar. It does not change the sound. |
| 4 | **BACK and NEXT** | Pick the position before or after this one, 1 to 16. |
| 5 | **LEVEL** | Sets the level from OFF (−60 dB) to +10 dB. It starts at 0 dB. The column gets taller or shorter. |
| 6 | **PAN** | Moves the position to the left or to the right. |
| 7 | **PUSH** | Moves the position nearer to you (F) or farther away (B). |
| 8 | **PICK** | Moves the position up to the ceiling (C) or down to the floor (F). |
| 9 | **Signal lamp** | Green while the source is above −50 dBFS. |
| 10 | **ON** | Lit: the position is in the mix. Out: it stands on the map, but you do not hear it. |

#### How to give a microphone its place

1. Push NEXT until the Name shows the position that you want.
2. Click the Source screen and pick the microphone.
3. Push ON until it lights.
4. Turn PAN and PUSH until the column stands where the person stands.
5. Turn LEVEL to set how loud it is.

**Result:** The Signal lamp is green when the person speaks, and the sound comes from that place.

#### How to name the positions

1. Click the Name.
2. Type the name and push the Enter key.
3. Push NEXT and do the same for the next position.

**Result:** The map and this module show the names.

#### How to take one microphone out for a moment

1. Click its column on the map.
2. Push ON so that its light goes out.
3. Push ON again to bring it back.

**Result:** Its place and its level stay the same.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The Signal lamp is dark. | The source is silent, or no source is picked. | Click the Source screen and pick a flow that has sound. |
| The Signal lamp is green, but you do not hear the position. | ON is out, or LEVEL is at OFF. | Push ON until it lights, and turn LEVEL up. |
| A new source also changed in another place. | All places share one set of sources. | This is normal. Only the marks and the levels are different in each place. |
| The Source screen shows no TAP. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M477 Return

#### What it is for

The M477 sets for which loudspeakers a place is mixed, and how loud that mix is. Use it to change from stereo to surround, and to watch the level of the mix.

#### How it works

The Audio Tap mixes the sixteen positions for the format that you select. The mix leaves as a flow with the name of the place, such as wbs-arena-mix, that any other module can take. Each place has one M477. Only the Stage has three, and each of those makes its own mix.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **VU meter** | Shows the loudest channel of the mix. 0 VU is −20 dBFS. |
| 2 | **2.0, 4.0 and 5.1** | Select the loudspeakers: left and right, the same with two surrounds, or full surround with centre and LFE. The start depends on the place. |
| 3 | **RETURN LEVEL** | Sets the level of the full mix from OFF (−60 dB) to +10 dB. It starts at 0 dB. |

#### How to send the mix of a place to the air

1. Push 2.0 for a stereo programme, or 5.1 for a surround programme.
2. Turn RETURN LEVEL until the VU meter moves around 0 VU.
3. Open the list of an input of the console and pick the mix of the place.

**Result:** The console has the full place on one input.

#### How to compare stereo and surround

1. Listen to the mix.
2. Push 5.1, then push 2.0.
3. Look at the loudspeakers on the map.

**Result:** The map draws the loudspeakers of the lit format, and the sound follows.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The VU meter stays at the bottom. | No position has sound, or RETURN LEVEL is at OFF. | Look for green columns on the map, then turn RETURN LEVEL up. |
| The surround loudspeakers are silent. | 2.0 is lit, or all positions stand at the front. | Push 5.1 and move a position to the sides or behind. |
| The keys do nothing. | The Audio Tap does not run. The format needs it. | Start the Ward-Beck Audio Tap. |
<!-- /made:manual -->

## Files

| File | Job |
|---|---|
| `web/index.ts` | The catalogue (`PLACES`, the files of Placements.WBSps.ca) and the view (`PlacesView`) of the picked place |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` of the XTM checks |

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
