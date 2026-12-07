import { useState } from "react";
import Img from "./Img";
import PersonDetail from "./PersonDetail";
import OwnerBadge from "./OwnerBadge";
import { CATEGORIES, YEARS, rank } from "../../utils/leaderboard";

export default function Leaderboard() {
  const [year, setYear] = useState(YEARS[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [selected, setSelected] = useState(null);
  const list = rank(category.id, year);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {YEARS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={year === item}
            onClick={() => setYear(item)}
            className={`h-10 cursor-pointer rounded-md border border-hairline px-3 font-mono text-[14px] font-medium md:h-8 ${year === item ? "bg-hover text-ink" : "bg-canvas text-body hover:bg-hover"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category.id === item.id}
            onClick={() => setCategory(item)}
            className={`h-10 cursor-pointer rounded-md border border-hairline px-3 text-[14px] font-medium md:h-8 ${category.id === item.id ? "bg-hover text-ink" : "bg-canvas text-body hover:bg-hover"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ol className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-elevated">
        {list.map(({ person, value }, index) => (
          <li key={person.id} tabIndex={0} onClick={() => setSelected(person)} onKeyDown={(e) => e.key === "Enter" && setSelected(person)} className="flex items-center gap-3 border-b border-hairline px-4 py-3 last:border-b-0 cursor-pointer hover:bg-hover">
            <span className="w-6 font-mono text-[14px] text-mute">{index + 1}</span>
            <Img src={person.wallpaper} seed={person.id} className="h-8 w-8 shrink-0 rounded-full border border-hairline object-cover" />
            <span className="flex flex-1 items-center gap-2 text-[14px] font-medium text-ink">
              {person.name}
              <OwnerBadge person={person} />
            </span>
            <span className="font-mono text-[12px] text-mute">
              {category.format ? category.format(value) : value} {category.unit}
            </span>
          </li>
        ))}
      </ol>
      <PersonDetail person={selected} onClose={() => setSelected(null)} />
    </div>
  );
}