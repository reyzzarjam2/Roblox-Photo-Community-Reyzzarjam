import { groups } from "./photos";
import { people } from "./people";
import exp from "../data/exp.json";
import { formatExp } from "./exp";

export const CATEGORIES = [
  { id: "photos", label: "Most Photos", unit: "photos" },
  { id: "sessions", label: "Most Sessions", unit: "sessions" },
  { id: "games", label: "Most Games", unit: "games" },
  { id: "exp", label: "Most EXP", unit: "EXP", format: formatExp },
];

const yearOf = (group) => Number(String(group.added).split("-").pop());

export const YEARS = [...new Set([
  ...groups.map(yearOf).filter(Boolean),
  new Date().getFullYear(),
])].sort((a, b) => b - a);

const buildStats = (targetYear) => {
  const yearGroups = groups.filter((group) => yearOf(group) === targetYear);
  return people.map((person) => {
    const joined = yearGroups.filter((group) => group.players.some((player) => player.id === person.id));
    const photos = joined.reduce((total, group) => total + group.photos.length, 0);
    const sessions = joined.length;
    const games = new Set(joined.map((group) => group.game)).size;
    return {
      person,
      photos,
      sessions,
      games,
      exp: games * exp.game + sessions * exp.session + photos * exp.photo,
    };
  });
};

const statsByYear = Object.fromEntries(YEARS.map((year) => [year, buildStats(year)]));

export const expOf = (personId, year) =>
  year
    ? (statsByYear[year] ?? []).find((entry) => entry.person.id === personId)?.exp ?? 0
    : YEARS.reduce((sum, y) => sum + ((statsByYear[y] ?? []).find((entry) => entry.person.id === personId)?.exp ?? 0), 0);

export const rank = (category, year = YEARS[0]) =>
  (statsByYear[year] ?? [])
    .map((entry) => ({ person: entry.person, value: entry[category] }))
    .sort((a, b) => b.value - a.value);

const TOP = 3;

export const placementsOf = (personId, year) => {
  const targetYears = year ? [year] : YEARS;
  return targetYears.flatMap((y) =>
    CATEGORIES.flatMap(({ id, label }) => {
      const index = rank(id, y)
        .filter(({ value }) => value > 0)
        .findIndex(({ person }) => person.id === personId);
      return index > -1 && index < TOP ? [{ rank: index + 1, label, year: y }] : [];
    })
  ).sort((a, b) => b.year - a.year || a.rank - b.rank);
};

const best = (personId) => {
  const places = placementsOf(personId);
  return [...new Set(places.map((place) => `top${place.rank}_${place.year}`))];
};

export const badgesOf = (person) => [...(person.role ? [person.role] : []), ...best(person.id)];