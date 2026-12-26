// Where a visitor has to be asked before Google Analytics or the Meta pixel load.
// The privacy policy names these places: change src/app/privacy/page.tsx in the same commit.

const ASK_FIRST = new Set([
  // European Union
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT",
  "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // Parts of EU countries that have a code of their own
  "AX", "GF", "GP", "MQ", "RE", "YT", "MF",
  // Rest of the European Economic Area, then Switzerland
  "IS", "LI", "NO", "CH",
  // United Kingdom, Gibraltar and the Crown Dependencies
  "GB", "UK", "GI", "JE", "GG", "IM",
  // Codes that mean "somewhere in Europe" or "unknown"
  "EU", "XX", "ZZ",
]);

// `country` is the two-letter code our host works out from the visitor's IP address. Anything we can't read is asked.
export function asksFirst(country: string | null | undefined): boolean
{
  const code = country?.trim().toUpperCase() ?? "";
  return !/^[A-Z]{2}$/.test(code) || ASK_FIRST.has(code);
}
