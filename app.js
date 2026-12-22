'use strict';

// GeoNames TR, CC BY 4.0. Columns: city, latitude, longitude, label offset, search alias.
const cities = [
  ['İstanbul', 41.01384, 28.94966, 14, -9],
  ['Selçuk', 37.95137, 27.36849, 0, -17, 'Ephesus'],
  ['Pamukkale', 37.91644, 29.11729, 0, 30, 'Hierapolis'],
  ['Nevşehir', 38.625, 34.71222, 10, -10, 'Cappadocia'],
  ['Antalya', 36.90812, 30.69556, 0, 26],
  ['Çanakkale', 40.15552, 26.41271, 10, 3, 'Troy'],
  ['Ankara', 39.91987, 32.85427, 10, -8],
  ['Konya', 37.87135, 32.48464, 10, 8],
  ['Trabzon', 41.005, 39.72694, -12, 3],
  ['Van', 38.49457, 43.38323, -12, 5],
  ['Gaziantep', 37.05944, 37.3825, -12, 10],
  ['Mardin', 37.31309, 40.74357, 12, 8],
  ['Kars', 40.59825, 43.08548, -10, -8],
];
const rad = (n) => (n * Math.PI) / 180;
function distanceKm(a, b) {
  for (const p of [a, b]) {
    if (
      !Array.isArray(p) ||
      !Number.isFinite(p[1]) ||
      !Number.isFinite(p[2]) ||
      Math.abs(p[1]) > 90 ||
      Math.abs(p[2]) > 180
    )
      throw new RangeError('Invalid coordinates');
  }
  const h =
    Math.sin(rad(b[1] - a[1]) / 2) ** 2 +
    Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(rad(b[2] - a[2]) / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.sqrt(Math.min(1, h)));
}
function matchCities(query) {
  function fold(t) {
    return t
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .trim();
  }
  const term = fold(query);
  return cities.filter((p) => fold(p[0] + ' ' + (p[5] || '')).includes(term));
}
if (typeof module !== 'undefined') module.exports = { cities, distanceKm, matchCities };

if (typeof document !== 'undefined') {
  const el = (id) => document.getElementById(id);
  const from = el('from-city'),
    to = el('to-city'),
    plot = el('city-plot');
  const x = (lon) => 72 + (lon - 26) * 30;
  const y = (lat) => 42 + (42 - lat) * 39;
  const svg = (tag, attrs, text = '') => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    node.textContent = text;
    plot.append(node);
    return node;
  };
  for (let lon = 26; lon <= 44; lon += 3) {
    svg('line', { x1: x(lon), x2: x(lon), y1: 30, y2: 288, stroke: 'var(--line)' });
    svg('text', { x: x(lon), y: 23, 'text-anchor': 'middle', class: 'axis' }, lon + '°E');
  }
  for (let lat = 36; lat <= 42; lat += 2) {
    svg('line', { x1: 58, x2: 635, y1: y(lat), y2: y(lat), stroke: 'var(--line)' });
    svg('text', { x: 8, y: y(lat) + 5, class: 'axis' }, lat + '°N');
  }
  const line = svg('line', {
    stroke: 'var(--accent)',
    'stroke-width': 4,
    'stroke-dasharray': '9 6',
  });
  const points = cities.map(([name, lat, lon, dx, dy], i) => {
    for (const select of [from, to]) select.add(new Option(name, i));
    const dot = svg('circle', { cx: x(lon), cy: y(lat), r: 5 });
    const label = svg(
      'text',
      { x: x(lon) + dx, y: y(lat) + dy, 'text-anchor': dx < 0 ? 'end' : dx ? 'start' : 'middle' },
      name,
    );
    return { dot, label };
  });
  to.value = '1';
  const search = el('city-search');
  const list = el('city-list');
  function highlight() {
    for (const button of list.querySelectorAll('button')) {
      const active = button.value === to.value;
      button.className = active ? '' : 'secondary';
      button.setAttribute('aria-pressed', String(active));
    }
  }
  function refresh() {
    const a = cities[from.value],
      b = cities[to.value];
    const km = distanceKm(a, b);
    const pair = a[0] + ' to ' + b[0];
    el('separation').textContent = Math.round(km) + ' km';
    el('route-summary').textContent =
      a === b
        ? 'Both stops are in ' + a[0] + '. Choose a different city to compare.'
        : pair + ' · about ' + Math.round(km / 1.609344) + ' miles in a straight line.';
    el('plot-desc').textContent = pair + ', ' + Math.round(km) + ' kilometres. North is up.';
    for (const [k, v] of Object.entries({ x1: x(a[2]), y1: y(a[1]), x2: x(b[2]), y2: y(b[1]) }))
      line.setAttribute(k, v);
    points.forEach(({ dot, label }, i) => {
      const active = cities[i] === a || cities[i] === b;
      dot.setAttribute('r', active ? 9 : 5);
      dot.setAttribute('fill', active ? 'var(--accent)' : 'var(--muted)');
      label.setAttribute('class', active ? 'picked' : '');
    });
    highlight();
  }
  function filter() {
    list.replaceChildren();
    for (const city of matchCities(search.value)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.value = String(cities.indexOf(city));
      button.textContent = city[0];
      button.addEventListener('click', () => {
        to.value = button.value;
        refresh();
      });
      list.append(button);
    }
    if (!list.children.length)
      list.textContent = 'No matching city. Clear the search to see all stops.';
    highlight();
  }
  el('swap-cities').addEventListener('click', () => {
    [from.value, to.value] = [to.value, from.value];
    refresh();
  });
  from.addEventListener('change', refresh);
  to.addEventListener('change', refresh);
  search.addEventListener('input', filter);
  filter();
  refresh();
}

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}
