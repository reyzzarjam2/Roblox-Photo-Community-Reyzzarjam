import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
const COLORS = { owner: "#a1a1aa", admin: "#38bdf8", top1: "#facc15", top2: "#cbd5e1", top3: "#d97706" };
const CYCLE = { backgroundColor: ["#71717a", "#ffffff", "#000000", "#71717a"], color: ["#ffffff", "#000000", "#ffffff", "#ffffff"] };

function Mark({ id, size, className = "" }) {
  const reduce = useReducedMotion();
  const baseId = id.split("_")[0];
  const Icon = ICONS[baseId];
  const base = `grid place-items-center ${className}`;
  if (baseId === "owner" && !reduce) {
    return (
      <motion.span className={base} animate={CYCLE} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <Icon size={size} />
      </motion.span>
    );
  }
  return (
    <span className={base} style={{ color: COLORS[baseId] }}>
      <Icon size={size} />
    </span>
  );
}

import { createPortal } from "react-dom";
import { FaCrown, FaShieldHalved, FaTrophy, FaMedal } from "react-icons/fa6";
import Overlay from "./Overlay";
import IconButton from "./IconButton";
import roles from "../../data/roles.json";
import { badgesOf, placementsOf } from "../../utils/leaderboard";

const ICONS = { owner: FaCrown, admin: FaShieldHalved, top1: FaTrophy, top2: FaMedal, top3: FaMedal };

export default function OwnerBadge({ person, className = "" }) {
  const [open, setOpen] = useState(false);

  const ids = badgesOf(person);

  if (!ids.length) return null;
  const items = ids
    .map((id) => {
      const [baseId, year] = id.split("_");
      const role = roles[baseId] ?? roles[id];
      if (!role) return null;
      return {
        id,
        baseId,
        year,
        ...role,
        label: year && !role.label.includes(year) ? `${role.label} (${year})` : role.label,
      };
    })
    .filter(Boolean);
  const placements = placementsOf(person.id);
  const categoriesOf = (id) =>
    placements.filter((place) => `top${place.rank}_${place.year}` === id).map((place) => place.label);
  const show = (e) => {
    e.stopPropagation();
    setOpen(true);
  };

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        aria-label={`${items.map((item) => item.label).join(", ")} badges, open details`}
        title={items.map((item) => item.label).join(" + ")}
        onClick={show}
        onKeyDown={(e) => e.key === "Enter" && show(e)}
        className={`inline-flex h-5 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-md border border-hairline-strong bg-modal px-1 text-link hover:bg-hover ${className}`}
      >
        {items.map(({ id }) => (
          <span key={id} className="relative inline-flex">
            <Mark id={id} size={11} className="h-4 w-4 rounded-sm" />
            {categoriesOf(id).length > 1 && (
              <span className="absolute -right-1 -top-1.5 font-mono text-[8px] font-bold leading-none text-ink [text-shadow:0_0_3px_var(--canvas)]">
                {categoriesOf(id).length}
              </span>
            )}
          </span>
        ))}
      </span>
      {createPortal(
        <div onClick={(e) => e.stopPropagation()}>
          <Overlay open={open} onClose={() => setOpen(false)}>
            <section className="flex max-h-[85svh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-hairline-strong bg-modal shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)] backdrop-blur-[24px] backdrop-saturate-150">
              <div className="flex items-center justify-between gap-3 border-b border-hairline p-4">
                <div>
                  <p className="font-mono text-[12px] font-medium uppercase text-mute">{person.name}</p>
                  <h2 className="text-[20px] font-semibold tracking-[-0.4px] text-ink">
                    {items.length} {items.length === 1 ? "Badge" : "Badges"}
                  </h2>
                </div>
                <IconButton name="close" label="Close badge details" onClick={() => setOpen(false)} />
              </div>
              <div className="flex flex-col overflow-y-auto">
                {items.map(({ id, label, description, details, limits, tagline }) => {
                  const categories = categoriesOf(id);
                  return (
                    <article
                      key={id}
                      style={tagline ? { borderLeft: `3px solid ${COLORS[id.split("_")[0]]}` } : undefined}
                      className={`flex flex-col gap-3 border-b border-hairline p-4 last:border-b-0 ${tagline ? "bg-elevated" : ""}`}
                    >
                      <div className="flex items-center gap-3">
                        <Mark id={id} size={22} className="h-12 w-12 shrink-0 rounded-lg border border-hairline-strong bg-canvas" />
                        <div>
                          {tagline && <p className="font-mono text-[12px] font-medium uppercase text-mute">Staff</p>}
                          <h3 className="text-[16px] font-semibold tracking-[-0.32px] text-ink">{label}</h3>
                        </div>
                      </div>
                      {tagline && <p className="text-[16px] font-medium leading-6 text-ink">{tagline}</p>}
                      <p className="text-[14px] leading-5">{description}</p>
                      {[["Categories", categories.length ? categories : null], ["Details", details], ["Limits", limits]].map(([title, list]) =>
                        list ? (
                          <div key={title} className="flex flex-col gap-2">
                            <p className="font-mono text-[12px] font-medium uppercase text-mute">{title}</p>
                            <ul className="flex flex-col gap-2 text-[14px] text-ink">
                              {list.map((line) => (
                                <li key={line} className="flex gap-2">
                                  <span className="text-mute">•</span>
                                  {line}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          </Overlay>
        </div>,
        document.body
      )}
    </>
  );
}