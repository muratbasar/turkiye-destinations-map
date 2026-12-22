const test = require('node:test');
const assert = require('node:assert/strict');
const { cities, distanceKm, matchCities } = require('./app.js');
test('one degree of latitude is about 111.2 km', () => {
  assert.ok(Math.abs(distanceKm(['', 0, 0], ['', 1, 0]) - 111.2) < 0.01);
  assert.throws(() => distanceKm(['', 91, 0], cities[0]), RangeError);
});
test('distance is symmetric and zero for the same city', () => {
  for (const a of cities) {
    assert.equal(distanceKm(a, a), 0);
    for (const b of cities) assert.ok(Math.abs(distanceKm(a, b) - distanceKm(b, a)) < 1e-8);
  }
});
test('aliases and diacritics', () => {
  for (const [key, name] of [
    ['Istanbul', 'İstanbul'],
    ['Canakkale', 'Çanakkale'],
    ['Ephesus', 'Selçuk'],
    ['cappadocia', 'Nevşehir'],
  ])
    assert.equal(matchCities(key)[0][0], name);
  assert.equal(matchCities('nothing').length, 0);
});
