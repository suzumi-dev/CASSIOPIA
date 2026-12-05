/* BLOOM: loads the lists (services, police stations, employers) from the data folder.
   To add a new hospital, sponsor-linked employer or station, edit the JSON file in data/.
   The built-in copies below are used when the JSON files cannot be loaded
   (for example when index.html is opened straight from a folder, or the files are missing). */
(function () {
'use strict';
const places = [
  ['Gandhi Memorial Hospital', 'Health', 'Addis Ababa', true, 'One-Stop Center'],
  ['Menelik II Hospital', 'Health', 'Addis Ababa', true, 'One-Stop Center'],
  ['Tirunesh Beijing Hospital', 'Health', 'Addis Ababa', false, 'One-Stop Center'],
  ['Ethiopian Women Lawyers Association', 'Legal', 'Addis Ababa', true, 'Free legal aid'],
  ['Sample counseling center', 'Counseling', 'Addis Ababa', true, 'Free sessions'],
  ['Sample safe shelter', 'Shelter', 'Location kept private', false, 'Full this week']
];
const stations = [
  ['Sample police station, Bole area', 8.995, 38.786], ['Sample police station, Piassa area', 9.035, 38.752],
  ['Sample police station, Mercato area', 9.012, 38.735], ['Sample police station, Kazanchis area', 9.017, 38.770]
];
const employers = ['Sample partner: bakery and café chain', 'Sample partner: garment factory', 'Sample partner: women-led cooperative'];
window.bloomPlaces = places; window.bloomStations = stations; window.bloomEmployers = employers;

async function load(name, convert, target) {
  for (const path of ['data/' + name + '.json', '../data/' + name + '.json']) {
    try {
      const r = await fetch(path, { cache: 'no-store' });
      if (!r.ok) continue;
      const rows = (await r.json()).map(convert);
      if (rows.length) { target.length = 0; target.push(...rows); window.dispatchEvent(new Event('bloom-data')); return; }
    } catch (e) { /* keep the built-in list */ }
  }
}
load('services', s => [s.name, s.type, s.area, !!s.open, s.note || ''], places);
load('stations', s => [s.name, s.lat, s.lng], stations);
load('employers', s => s.name, employers);
})();
