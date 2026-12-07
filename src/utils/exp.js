import config from "../data/exp.json";

const SUFFIXES = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];

export const formatExp = (value) => {
  let tier = 0;
  while (tier < SUFFIXES.length - 1 && value >= 1000 ** (tier + 1)) tier += 1;
  if (tier === 0) return String(Math.floor(value));
  return `${Math.floor((value * 10) / 1000 ** tier) / 10}${SUFFIXES[tier]}`;
};

export const levelOf = (total) => {
  const growth = Math.max(config.level.growth, 1);
  let need = Math.max(config.level.base, 1);
  let left = total;
  let level = 1;
  while (left >= need) {
    left -= need;
    need *= growth;
    level += 1;
  }
  return level;
};