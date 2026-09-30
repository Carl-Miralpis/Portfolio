export const newestFirst = <T extends { date: string }>(a: T[]) => [...a].sort((x, y) => y.date.localeCompare(x.date));
export const img = (f: string) => `/images/${f}`;
export const fmt = (d: string) =>
  d.length === 4 ? d : new Date(d.length === 7 ? d + "-01" : d).toLocaleDateString("en", { month: "short", year: "numeric", timeZone: "UTC" });
