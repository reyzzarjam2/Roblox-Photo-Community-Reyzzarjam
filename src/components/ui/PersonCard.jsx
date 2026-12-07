import { Link } from "react-router-dom";
import { FaTiktok, FaInstagram, FaDiscord, FaYoutube, FaXTwitter, FaLink } from "react-icons/fa6";
import Img from "./Img";
import LevelBadge from "./LevelBadge";
import OwnerBadge from "./OwnerBadge";
import { expOf } from "../../utils/leaderboard";

const ICONS = { tiktok: FaTiktok, instagram: FaInstagram, discord: FaDiscord, youtube: FaYoutube, x: FaXTwitter };

export default function PersonCard({ person, detail = false, onSelect, onOpen }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-hairline bg-elevated">
      <OwnerBadge person={person} className="absolute left-2 top-2" />
      <LevelBadge personId={person.id} className="absolute left-2 top-10" />
      {detail && (
        <div className="border-b border-hairline bg-canvas p-4">
          <Img
            src={person.wallpaper}
            seed={person.id}
            alt={person.name}
            className="mx-auto aspect-square w-36 rounded-full border border-hairline object-cover sm:w-40"
          />
        </div>
      )}
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {!detail && (
              <button type="button" onClick={onOpen} aria-label={`Open ${person.name} detail`} className="shrink-0 cursor-pointer">
                <Img
                  src={person.wallpaper}
                  seed={person.id}
                  alt={person.name}
                  className="aspect-square h-11 w-11 rounded-full border border-hairline object-cover md:h-10 md:w-10"
                />
              </button>
            )}
            <div className="min-w-0">
              <Link
                to={`/photos?q=${encodeURIComponent(person.name)}`}
                onClick={onSelect}
                className="block truncate text-[16px] font-semibold tracking-[-0.32px] text-ink hover:underline"
              >
                {person.name}
              </Link>
              <p className="truncate font-mono text-[12px] text-mute">
                @{person.id} · {expOf(person.id).toLocaleString()} EXP
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {(person.socials || []).filter((social) => social.url).map(({ type, url }) => {
              const Icon = ICONS[type] || FaLink;
              return (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${person.name} on ${type}`}
                  className="grid h-10 w-10 place-items-center rounded-md border border-hairline bg-canvas text-body hover:bg-hover hover:text-ink md:h-8 md:w-8"
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>
        </div>
        {detail && (
          <Link
            to={`/photos?q=${encodeURIComponent(person.name)}`}
            onClick={onSelect}
            className="inline-flex h-10 w-full items-center justify-center rounded-md border border-transparent bg-primary px-[14px] text-[14px] font-medium text-on-primary"
          >
            Filter photos by {person.name}
          </Link>
        )}
      </div>
    </div>
  );
}