# Türkiye Destinations Map

Compare destinations across Türkiye and measure straight-line distances before choosing your route.

[Open the interactive tool](https://muratbasar.github.io/turkiye-destinations-map/) · [Download the project](https://github.com/muratbasar/turkiye-destinations-map/archive/refs/heads/main.zip)

## Measure a gap

Choose İstanbul and Selçuk. Their representative points are roughly 367 km apart. Search for Cappadocia to see Nevşehir as a regional reference, then swap the endpoints to check the reverse journey.

The 13 destinations are plotted on a north-up grid. Distances use the haversine formula with a mean Earth radius of 6,371.0088 km. A point represents a town, not an airport or a hotel. Allow for terrain, routes and transfers separately.

City coordinates come from the [GeoNames Türkiye export](https://download.geonames.org/export/dump/TR.zip) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This selection uses local spellings, search aliases and a simplified projection.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **turkiye-tour.com** are part of the publisher’s travel portfolio.

- [Turkey Tour Packages](https://turkiye-tour.com/en/tours/) — Compare the stops in multi-day routes.
- [Turkey Vacation Packages](https://turkiye-tour.com/en/) — Explore options by region and type of trip.
- [Best Turkey Tours](https://turkiye-tour.com/en/blog/seven-or-ten-days-turkey-flights-and-sightseeing/) — Weigh seven days against ten, including time for flights.
