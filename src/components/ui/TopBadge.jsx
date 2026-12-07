import { useState } from "react";
import { createPortal } from "react-dom";
import { FaTrophy } from "react-icons/fa6";
import Overlay from "./Overlay";
import IconButton from "./IconButton";
import { placementsOf } from "../../utils/leaderboard";

const COLORS = { 1: "text-[#f5c542]", 2: "text-[#c0c7d1]", 3: "text-[#cd7f32]" };

export default function TopBadge({ person }) {
  const [open, setOpen] = useState(false);
  const placements = placementsOf(person.id);

  if (placements.length === 0) return null;

  const ranks = [...new Set(placements.map((item) => item.rank))];
  const show = (e) => {
    e.stopPropagation();
    setOpen(true);
  };

  return (
    <>
      {ranks.map((rank) => {
        const count = placements.filter((item) => item.rank === rank).length;
        return (
          <span
            key={rank}
            role="button"
            tabIndex={0}
            aria-label={`Top ${rank} in ${count} ${count === 1 ? "category" : "categories"}`}
            title={`Top ${rank}${count > 1 ? ` · ${count} categories` : ""}`}
            onClick={show}
            onKeyDown={(e) => e.key === "Enter" && show(e)}
            className={`relative inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-hover ${COLORS[rank]}`}
          >
            <FaTrophy size={12} />
            {count > 1 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 font-mono text-[10px] font-semibold leading-none text-on-primary">
                {count}
              </span>
            )}
          </span>
        );
      })}
      {createPortal(
        <div onClick={(e) => e.stopPropagation()}>
          <Overlay open={open} onClose={() => setOpen(false)}>
            <section className="w-full max-w-sm rounded-lg border border-hairline-strong bg-modal p-6 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)] backdrop-blur-[24px] backdrop-saturate-150">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[12px] font-medium uppercase text-mute">Rankings</p>
                  <h2 className="text-[20px] font-semibold tracking-[-0.4px] text-ink">{person.name}</h2>
                </div>
                <IconButton name="close" label="Close rankings" onClick={() => setOpen(false)} />
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {ranks.map((rank) => (
                  <li key={rank} className="flex items-start gap-3 rounded-lg border border-hairline bg-elevated p-3">
                    <span className={`mt-0.5 ${COLORS[rank]}`}>
                      <FaTrophy size={16} />
                    </span>
                    <div className="flex flex-col gap-1">
                      <p className="text-[14px] font-medium text-ink">Top {rank}</p>
                      {placements
                        .filter((item) => item.rank === rank)
                        .map((item) => (
                          <p key={item.label} className="text-[14px] leading-5">
                            {item.label}
                          </p>
                        ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </Overlay>
        </div>,
        document.body
      )}
    </>
  );
}