// Festive themes switch on and off by themselves. Dates are India time.
// To reuse next year, change the dates; to switch one off early, set its `end` to a past date.
export const SEASONS = {
  christmas: {
    start: "2026-12-11T00:00:00+05:30",
    end: "2027-01-01T00:00:00+05:30", // off from midnight on 1 January
  },
};

export function inSeason(name, now = Date.now()) {
  const s = SEASONS[name];
  return Boolean(s) && now >= Date.parse(s.start) && now < Date.parse(s.end);
}
