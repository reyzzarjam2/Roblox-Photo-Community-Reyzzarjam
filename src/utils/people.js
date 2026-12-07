import raw from "../data/people.json";

export const people = Object.entries(raw).map(([id, person]) => ({ id, ...person }));
export const personOf = (id) => ({ id, name: id, ...raw[id] });