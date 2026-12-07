import raw from "../data/photos.json";
import { personOf } from "./people";

const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const hash = (text) => {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 2654435761);
    h2 = Math.imul(h2 ^ code, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
};

const toId = (src) => {
  let n = hash(src);
  let id = "";
  for (let i = 0; i < 8; i++) {
    id += BASE62[n % 62];
    n = Math.floor(n / 62);
  }
  return id;
};

const DAY_MS = 86400000;
const UNITS = [
  [365, "Year"],
  [30, "Month"],
  [7, "Week"],
];

const daysSince = (added) => {
  const [day, month, year] = added.split("-").map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((today - new Date(year, month - 1, day)) / DAY_MS);
};

export const formatAdded = (added) => {
  const days = daysSince(added);
  if (days <= 0) return "Today";
  if (days < 7) return days === 1 ? "1 Day Ago" : `${days} Days Ago`;
  const [size, name] = UNITS.find(([min]) => days >= min);
  const count = Math.floor(days / size);
  return `${count} ${name}${count > 1 ? "s" : ""} Ago`;
};

export const groups = raw
  .map(({ game, title, added, players: ids = [], photos: sources }) => {
    const players = ids.map(personOf);
    return {
      game,
      title,
      added,
      players,
      photos: sources.map((src) => ({ id: toId(src), src, game, title, added, players })),
    };
  })
  .sort((a, b) => daysSince(a.added) - daysSince(b.added));

export const photos = groups.flatMap((group) => group.photos);

const RECENT_DAYS = 30;
const newest = groups.length ? daysSince(groups[0].added) : 0;

export const recentPhotos = groups
  .filter((group) => daysSince(group.added) - newest <= RECENT_DAYS)
  .flatMap((group) => group.photos);
export const games = [...new Set(groups.map((group) => group.game))];