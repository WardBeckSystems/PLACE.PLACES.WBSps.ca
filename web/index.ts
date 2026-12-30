/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * PLACES (the PLACEMENT drop-up of the footer): all the other places where microphones are, in one rack. The user
 * picks the place from the columns of the drop-up: phones and cars, studios and stages, stations and airports,
 * cockpits and ship bridges, dispatch and control rooms, hearing aids and clinics, factories, the sea, a rover on
 * Mars, and the maps of microphones (the sensors of a city, the hydrophones of a harbour).
 *
 * The places are data (Placements.WBSps.ca, one file each). The picked place of the venue kit draws and mixes them
 * (src/modules/venue/pick.ts; SUB MODULE - ENGINE.PLACE.WBSps.ca/rust/venues of the TAP, /api/places → wbs-places-mix). On a map,
 * the microphones are wired or come in by radio: they are never heard late because of their distance.
 *
 * Why: the user asked for it (user, 2026-12-09: "I would like other places", "a place and a sports placements … that
 * is very very fast to choose from").
 *
 * Used by: src/app.ts (PlacesView), src/app/lower-unit-switcher.ts (PLACES).
 */

import { PickView, catalogue } from '../../../../src/modules/venue/pick';

/** The catalogue of places. Why: the drop-up lists it, and the view draws the picked one. */
export const PLACES = catalogue('places'); // The files of the placements (Placements.WBSps.ca).

/** The PLACES view: the picked place of the venue kit with this catalogue. */
export class PlacesView extends PickView {
  constructor(element: HTMLElement) { super(element, 'places', PLACES); }
}
