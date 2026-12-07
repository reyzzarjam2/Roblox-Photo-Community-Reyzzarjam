import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Overlay from "../ui/Overlay";
import Icon from "../ui/Icon";
import IconButton from "../ui/IconButton";
import Img from "../ui/Img";
import nav from "../../data/nav.json";

const ITEMS = nav.sections.flatMap((section) => section.items);
const PANEL = "rounded-lg border border-hairline-strong bg-drawer backdrop-blur-[28px] backdrop-saturate-150";

function Divider({ children }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <span className="h-px flex-1 bg-hairline" />
      <span className="font-mono text-[12px] font-medium uppercase text-mute">{children}</span>
      <span className="h-px flex-1 bg-hairline" />
    </div>
  );
}

export default function Navbar({ open, onClose, onSettings }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = ITEMS.find((item) => item.path === pathname)?.label;

  const submit = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q").trim();
    navigate(q ? `/photos?q=${encodeURIComponent(q)}` : "/photos");
    onClose();
  };

  return (
    <Overlay open={open} onClose={onClose} align="end">
      <div className="flex h-full gap-2 p-2">
        <aside className={`${PANEL} flex h-full w-[min(22rem,calc(100vw_-_5rem))] flex-col gap-4 overflow-y-auto p-4 shadow-[0_0_48px_rgba(0,0,0,0.6)]`}>
          <div className="flex items-center gap-3">
            <Img src={nav.profile.avatar} seed="avatar" className="h-10 w-10 rounded-lg border border-hairline object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[16px] font-semibold tracking-[-0.32px] text-ink">{nav.profile.name}</p>
              <p className="truncate font-mono text-[12px] text-mute">{nav.profile.handle}</p>
            </div>
            <IconButton name="back" label="Close navigation" onClick={onClose} />
          </div>
          <form onSubmit={submit} className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute">
              <Icon name="search" size={14} />
            </span>
            <input
              name="q"
              type="text"
              placeholder="Search..."
              autoComplete="off"
              autoFocus={window.matchMedia("(min-width: 768px)").matches}
              className="h-10 w-full rounded-md border border-hairline bg-canvas pl-9 pr-20 text-[14px] text-ink outline-none placeholder:text-mute focus:border-hairline-strong md:h-9"
            />
            <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-md border border-hairline bg-hover px-2 font-mono text-[12px] font-medium uppercase text-body">
              Ctrl + K
            </kbd>
          </form>
          {nav.sections.map(({ title, items }) => (
            <div key={title} className="flex flex-col gap-1">
              <Divider>{title}</Divider>
              {items.map(({ id, label, path, icon, badge }) => (
                <NavLink
                  key={id}
                  to={path}
                  end
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex h-10 items-center gap-3 rounded-md border px-3 text-[16px] font-medium ${isActive ? "border-hairline-strong bg-hover text-ink" : "border-transparent hover:bg-hover"}`
                  }
                >
                  <Icon name={icon} />
                  <span className="flex-1">{label}</span>
                  {badge && <span className="rounded-md border border-hairline-strong bg-hover px-2 font-mono text-[12px] text-ink">{badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <Divider>Links</Divider>
            {nav.links.map(({ id, label, href, tag }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 items-center justify-between rounded-md border border-hairline px-3 text-[14px] font-medium text-ink hover:bg-hover"
              >
                {label}
                <span className="rounded-md border border-hairline bg-hover px-2 font-mono text-[12px] text-body">{tag}</span>
              </a>
            ))}
          </div>
        </aside>
        <aside className={`${PANEL} flex h-full w-14 flex-col items-center gap-2 py-3`}>
          <IconButton name="close" label="Close navigation" tone="danger" onClick={onClose} />
          <IconButton name="settings" label="Open settings" onClick={onSettings} />
          <span className="mt-auto rotate-180 font-mono text-[12px] font-medium uppercase tracking-widest text-mute [writing-mode:vertical-rl]">
            {current}
          </span>
        </aside>
      </div>
    </Overlay>
  );
}