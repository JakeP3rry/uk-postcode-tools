/*
 * uk-postcode-tools - validate + parse UK postcodes. Dependency-free, deterministic.
 *
 * Uses the official UK Government postcode regex, then splits the postcode into
 * its outward code (e.g. "M1"), inward code (e.g. "1AA") and area (e.g. "M").
 * No external data, no network calls - pure functions.
 *
 * Built by DigiSurf Agency - https://www.digisurfagency.com
 */
"use strict";

// Official regex from the UK Government Data Standards Catalogue (bulk validation).
var UK_POSTCODE_REGEX = new RegExp(
  "^([Gg][Ii][Rr] 0[Aa]{2})|" +
  "((([A-Za-z][0-9]{1,2})|" +
  "(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|" +
  "(([A-Za-z][0-9][A-Za-z])|" +
  "([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?))))" +
  "\\s?[0-9][A-Za-z]{2})$"
);

/** Normalise: trim, collapse spaces, upper-case. */
function normalise(postcode) {
  if (typeof postcode !== "string") { return ""; }
  return postcode.replace(/\s+/g, " ").trim().toUpperCase();
}

/** True if the postcode is a structurally-valid UK postcode. */
function isValid(postcode) {
  if (typeof postcode !== "string") { return false; }
  return UK_POSTCODE_REGEX.test(postcode.trim());
}

/**
 * Parse a UK postcode into its parts.
 * Returns { valid, postcode, outward, inward, area } - or { valid:false } if invalid.
 * The inward code is always the final 3 characters; the outward is the rest.
 */
function parse(postcode) {
  if (!isValid(postcode)) { return { valid: false }; }
  var pc = normalise(postcode).replace(/\s+/g, "");
  var inward = pc.slice(-3);
  var outward = pc.slice(0, -3);
  var areaMatch = outward.match(/^[A-Z]{1,2}/);
  var area = areaMatch ? areaMatch[0] : "";
  return {
    valid: true,
    postcode: outward + " " + inward,
    outward: outward,
    inward: inward,
    area: area
  };
}

module.exports = { isValid: isValid, parse: parse, normalise: normalise };
