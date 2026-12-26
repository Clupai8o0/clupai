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
  "GB", "GI", "JE", "GG", "IM",
]);

// Every country code in ISO 3166-1. A code that is not here ("XX", "EU", a typo) is not a place we know.
const COUNTRIES = new Set((
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ " +
  "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
  "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP " +
  "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT " +
  "MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW " +
  "SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ " +
  "UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW"
).split(" "));

// `country` is the two-letter code our host works out from the visitor's IP address.
// Only a country we know, and that is not on the list above, goes unasked.
export function asksFirst(country: string | null | undefined): boolean
{
  const code = country?.trim().toUpperCase() ?? "";
  return !COUNTRIES.has(code) || ASK_FIRST.has(code);
}
