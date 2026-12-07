import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { recentPhotos, formatAdded } from "../../utils/photos";

const POOL_SIZE = 8;
const SHOWN_MAX = 6;
const ROTATE_MS = 6000;

const VIEWS = [
  { id: "full", label: "Full" },
  { id: "grid", label: "Grid" },
  { id: "mosaic", label: "Mosaic" },
];

const MOSAIC = {
  1: ["col-span-6 row-span-4"],
  2: ["col-span-3 row-span-4", "col-span-3 row-span-4"],
  3: ["col-span-4 row-span-4", "col-span-2 row-span-2", "col-span-2 row-span-2"],
  4: ["col-span-3 row-span-2", "col-span-3 row-span-2", "col-span-3 row-span-2", "col-span-3 row-span-2"],
  5: ["col-span-3 row-span-2", "col-span-3 row-span-2", "col-span-2 row-span-2", "col-span-2 row-span-2", "col-span-2 row-span-2"],
  6: ["col-span-4 row-span-3", "col-span-2 row-span-1", "col-span-2 row-span-1", "col-span-2 row-span-1", "col-span-3 row-span-1", "col-span-3 row-span-1"],
};

const TAB = "h-10 cursor-pointer rounded-md border border-hairline px-3 text-[14px] font-medium md:h-8";

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

function Tile({ photo, className = "" }) {
  return (
    <Link
      to={`/photos?id=${photo.id}`}
      className={`overflow-hidden rounded-md border border-hairline hover:border-hairline-strong ${className}`}
    >
      <img src={photo.src} alt={photo.title} className="h-full w-full object-cover" />
    </Link>
  );
}

export default function Showcase() {
  const [pool] = useState(() => shuffle(recentPhotos).slice(0, POOL_SIZE));
  const [status, setStatus] = useState({});
  const [view, setView] = useState("full");
  const [index, setIndex] = useState(0);

  const ready = pool.filter((photo) => status[photo.id] === true);
  const settled = pool.every((photo) => photo.id in status);
  const shown = ready.slice(0, SHOWN_MAX);
  const current = ready.length ? ready[index % ready.length] : null;

  useEffect(() => {
    let active = true;
    pool.forEach((photo) => {
      const image = new Image();
      image.onload = () => active && setStatus((prev) => ({ ...prev, [photo.id]: true }));
      image.onerror = () => active && setStatus((prev) => ({ ...prev, [photo.id]: false }));
      image.src = photo.src;
    });
    return () => {
      active = false;
    };
  }, [pool]);

  useEffect(() => {
    if (view !== "full" || ready.length < 2) return;
    const timer = setInterval(() => setIndex((prev) => prev + 1), ROTATE_MS);
    return () => clearInterval(timer);
  }, [view, ready.length]);

  if (settled && ready.length === 0) return null;

  return (
    <section id="featured" className="flex scroll-mt-20 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Latest photos</p>
        <div className="flex gap-2">
          {VIEWS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={`${TAB} ${view === id ? "bg-hover text-ink" : "bg-canvas text-body hover:bg-hover"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {!current && <div className="aspect-video w-full rounded-lg border border-hairline bg-elevated" />}
      {current && view === "full" && (
        <>
          <Link
            to={`/photos?id=${current.id}`}
            className="relative block aspect-video w-full overflow-hidden rounded-lg border border-hairline bg-elevated hover:border-hairline-strong"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={current.id}
                src={current.src}
                alt={current.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </Link>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[14px] font-medium text-ink">{current.title}</span>
            <span className="font-mono text-[12px] text-mute">
              {current.game} · {formatAdded(current.added)}
            </span>
          </div>
        </>
      )}
      {current && view === "grid" && (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {shown.map((photo) => (
            <Tile key={photo.id} photo={photo} className="aspect-video" />
          ))}
        </div>
      )}
      {current && view === "mosaic" && (
        <div className="grid aspect-video grid-cols-6 grid-rows-4 gap-1">
          {shown.map((photo, i) => (
            <Tile key={photo.id} photo={photo} className={MOSAIC[shown.length][i]} />
          ))}
        </div>
      )}
    </section>
  );
}