import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Page from "../components/ui/Page";
import Icon from "../components/ui/Icon";
import Dropdown from "../components/ui/Dropdown";
import Img from "../components/ui/Img";
import OwnerBadge from "../components/ui/OwnerBadge";
import PersonDetail from "../components/ui/PersonDetail";
import PersonCard from "../components/ui/PersonCard";
import PhotoDetail from "../components/ui/PhotoDetail";
import PhotoTile from "../components/ui/PhotoTile";
import { mosaicStyles } from "../utils/mosaic";
import { groups, photos, games, formatAdded } from "../utils/photos";
import { people } from "../utils/people";

const TAB = "h-10 cursor-pointer rounded-md border border-hairline px-3 text-[14px] font-medium md:h-8";
const MODES = ["mosaic", "grid"];
const OPTIONS = [
  { value: "All", label: "All games", meta: photos.length },
  ...games.map((name) => ({ value: name, label: name, meta: photos.filter((item) => item.game === name).length })),
];

export default function Photos() {
  const [params, setParams] = useSearchParams();
  const [game, setGame] = useState("All");
  const [mode, setMode] = useState("mosaic");
  const [showPeople, setShowPeople] = useState(false);
  const [person, setPerson] = useState(null);
  const [broken, setBroken] = useState(() => new Set());
  const query = params.get("q") || "";
  const needle = query.toLowerCase();
  const photo = photos.find((item) => item.id === params.get("id"));
  const markBroken = (key) => setBroken((prev) => (prev.has(key) ? prev : new Set(prev).add(key)));
  const list = groups
    .map((group) => ({ ...group, photos: group.photos.filter((item) => !broken.has(item.id)) }))
    .filter(
    (group) =>
      group.photos.length > 0 &&
      (game === "All" || group.game === game) &&
      `${group.game} ${group.title} ${group.players.map((player) => player.name).join(" ")}`.toLowerCase().includes(needle)
  );
  const count = list.reduce((total, group) => total + group.photos.length, 0);

  const setId = (id, options) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (id) next.set("id", id);
      else next.delete("id");
      return next;
    }, options);

  return (
    <Page className="mx-auto w-full max-w-[1400px] px-4 py-10 md:px-6">
      <h1 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-ink">Photos</h1>
      <p className="mt-1 font-mono text-[12px] font-medium uppercase text-mute">
        {count} {count === 1 ? "photo" : "photos"}
        {query && ` · ${query}`}
      </p>
      <div className="relative mt-6 max-w-sm">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute">
          <Icon name="search" size={14} />
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          placeholder="Search photos..."
          autoComplete="off"
          className="h-10 w-full rounded-md border border-hairline bg-canvas pl-9 pr-3 text-[14px] text-ink outline-none placeholder:text-mute focus:border-hairline-strong md:h-9"
        />
      </div>
      <section className="mt-6 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[12px] font-medium uppercase text-mute">
            Participants · {people.length} {people.length === 1 ? "person" : "people"}
          </p>
          <button
            type="button"
            aria-expanded={showPeople}
            onClick={() => setShowPeople(!showPeople)}
            className={`${TAB} bg-canvas text-body hover:bg-hover`}
          >
            {showPeople ? "Hide" : "View all"}
          </button>
        </div>
        <div className={`${showPeople ? "grid" : "hidden"} grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}>
          {people.map((item) => (
            <PersonCard key={item.id} person={item} onOpen={() => setPerson(item)} />
          ))}
        </div>
      </section>
      <div className="mt-6">
        <Dropdown value={game} options={OPTIONS} onChange={setGame} searchPlaceholder="Search games..." />
      </div>
      <div className="mt-4 flex gap-2">
        {MODES.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={mode === name}
            onClick={() => setMode(name)}
            className={`${TAB} capitalize ${mode === name ? "bg-hover text-ink" : "bg-canvas text-body hover:bg-hover"}`}
          >
            {name}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="mt-10 text-[14px]">No photos found.</p>
      ) : (
        <div className="mt-10 flex flex-col gap-12">
          {list.map((group) => (
            <section key={`${group.game}-${group.title}`} className="@container flex flex-col gap-4">
              <div className="flex flex-col gap-3 border-b border-hairline pb-4">
                <div>
                  <h2 className="text-[24px] font-semibold leading-8 tracking-[-0.96px] text-ink">{group.game}</h2>
                  <p className="mt-1 text-[14px]">{group.title}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] font-medium uppercase text-mute">Players</span>
                  {group.players.map((player) => (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => setPerson(player)}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-hairline bg-canvas pl-1.5 pr-3 text-[14px] text-body hover:bg-hover hover:text-ink md:h-8"
                    >
                      <Img
                        src={player.wallpaper}
                        seed={player.id}
                        alt={player.name}
                        onError={(e) => {
                          e.currentTarget.hidden = true;
                        }}
                        className="aspect-square h-6 w-6 rounded-full border border-hairline object-cover md:h-5 md:w-5"
                      />
                      <span>{player.name}</span>
                      <OwnerBadge person={player} />
                    </button>
                  ))}
                  <span className="ml-auto font-mono text-[12px] text-mute">{formatAdded(group.added)}</span>
                </div>
              </div>
              <div className={mode === "mosaic" ? "grid w-full grid-cols-12 auto-rows-[calc((100cqw_-_5.5rem)/12)] gap-2" : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}>
                {group.photos.map((item, index) => (
                  <PhotoTile
                    key={item.id}
                    photo={item}
                    onOpen={() => setId(item.id)}
                    onBroken={() => markBroken(item.id)}
                    style={mode === "mosaic" ? mosaicStyles(group.photos.length)[index] : undefined}
                    className={mode === "mosaic" ? "" : "aspect-video"}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      <PhotoDetail photo={photo} onClose={() => setId(null, { replace: true })} />
      <PersonDetail person={person} onClose={() => setPerson(null)} />
    </Page>
  );
}