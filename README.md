# uk-postcode-tools

A tiny, dependency-free JavaScript module to **validate** and **parse** UK
postcodes. Deterministic - no external data files, no network calls, just pure
functions using the official UK Government postcode regex.

## Install / use

No build step. Drop `index.js` in and require it:

```js
const { isValid, parse, normalise } = require("./index.js");

isValid("M1 1AA");        // true
isValid("not a postcode"); // false

parse("m11aa");
// {
//   valid: true,
//   postcode: "M1 1AA",
//   outward: "M1",
//   inward: "1AA",
//   area: "M"
// }
```

## API

- `isValid(postcode)` - `true` if the string is a structurally-valid UK postcode.
- `parse(postcode)` - returns `{ valid, postcode, outward, inward, area }`, or
  `{ valid: false }` if it fails validation.
- `normalise(postcode)` - trims, collapses whitespace and upper-cases.

## Notes

Validation is **format** validation (does it match the UK postcode structure),
not a lookup against Royal Mail's PAF - so it will accept well-formed postcodes
that are not currently in use. That is deliberate: no data files, no network,
works offline forever.

## Licence

MIT.

---

Built by [DigiSurf Agency](https://www.digisurfagency.com) - websites and local
SEO for UK small businesses.

_Last reviewed: 2026-07-02_
