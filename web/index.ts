/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * PLACES (the footer's PLACEMENT drop-up; user, 2026-12-09: "I would like other places", "a place and a sports
 * placements … that is very very fast to choose from"): everywhere else microphones are, one rack, the place picked
 * from the drop-up's columns: phones and cars, studios and stages, stations and airports, cockpits and ship bridges,
 * dispatch and control rooms, hearing aids and clinics, factories, the sea, a rover on Mars, and the maps of
 * microphones (a city's sensors, a harbour's hydrophones). The places are data (Placements.WBSps.ca, a file each), drawn and mixed by the
 * venue kit's picked place (src/modules/venue/pick.ts; the TAP's PLACE.STAGE.WBSps.ca/rust/venues, /api/places →
 * wbs-places-mix). On a map the mics are wired or radioed in: never heard late by how far away.
 */

import { PickView, catalogue } from '../../src/modules/venue/pick';

export const PLACES = catalogue('places'); // the placements' own files (Placements.WBSps.ca)

export class PlacesView extends PickView {
  constructor(el: HTMLElement) { super(el, 'places', PLACES); }
}
