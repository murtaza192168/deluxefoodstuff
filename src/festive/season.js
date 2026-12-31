// Festive themes switch on and off by themselves. Dates are India time.
// To reuse next year, change the dates; to switch one off early, set its `end` to a past date.
export const SEASONS = {
  // Santa hat, snowfall and the Christmas section: over once Christmas is over.
  christmas: {
    start: "2026-12-11T00:00:00+05:30",
    end: "2026-12-27T00:00:00+05:30",
  },
  // Christmas Eve to Boxing Day: the site says "Merry Christmas" instead of "Season's greetings".
  christmasDay: {
    start: "2026-12-24T00:00:00+05:30",
    end: "2026-12-27T00:00:00+05:30",
  },
  // New Year: a countdown until midnight on 31 December, then "Happy New Year" for 1-2 January.
  newYear: {
    start: "2026-12-27T00:00:00+05:30",
    midnight: "2027-01-01T00:00:00+05:30",
    end: "2027-01-03T00:00:00+05:30", // all off from midnight on 3 January
  },
};

export function inSeason(name, now = Date.now()) {
  const s = SEASONS[name];
  return Boolean(s) && now >= Date.parse(s.start) && now < Date.parse(s.end);
}
