/*! Copyright (c) 2016 Tony Kuzub. All rights reserved. Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). Distribution and reuse, in part or in any form, is strictly frowned upon; usage and permissions: 1@like.audio */
/**
 * PLACES (the footer's PLACEMENT drop-up; user, 2026-12-09: "I would like other places", "a place and a sports
 * placements … that is very very fast to choose from"): everywhere else microphones are, one rack, the place picked
 * from the drop-up's columns: phones and cars, studios and stages, stations and airports, cockpits and ship bridges,
 * dispatch and control rooms, hearing aids and clinics, factories, the sea, a rover on Mars, and the maps of
 * microphones (a city's sensors, a harbour's hydrophones). The places are data (../places.json), drawn and mixed by the
 * venue kit's picked place (src/modules/venue/pick.ts; the TAP's PLACE.STAGE.WBSps.ca/rust/venues, /api/places →
 * wbs-places-mix). On a map the mics are wired or radioed in: never heard late by how far away.
 */

import { PickView, type Catalogue } from '../../src/modules/venue/pick';
import data from '../places.json';

export const PLACES = data as unknown as Catalogue;

export class PlacesView extends PickView {
  constructor(el: HTMLElement) { super(el, 'places', PLACES); }
}
