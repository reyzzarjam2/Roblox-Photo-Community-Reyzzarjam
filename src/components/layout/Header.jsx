import { Link, NavLink } from "react-router-dom";
import Icon from "../ui/Icon";
import IconButton from "../ui/IconButton";
import Img from "../ui/Img";
import nav from "../../data/nav.json";

const BUTTON = "inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-hairline px-3 text-[14px] font-medium md:h-8";
const IDLE = "bg-canvas text-body hover:bg-hover hover:text-ink";
const ACTIVE = "bg-hover text-ink";
const items = nav.sections[0].items;

export default function Header({ onMenu }) {
  return (
    <header className="sticky top-0 z-40 h-14 border-b border-hairline bg-nav backdrop-blur-[20px] backdrop-saturate-150">
      <div className="flex h-full items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <Img src={nav.profile.avatar} seed="avatar" className="h-8 w-8 rounded-lg border border-hairline object-cover" />
          <span className="text-[16px] font-semibold tracking-[-0.32px] text-ink">{nav.profile.name}</span>
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-2 md:flex">
            {items.map(({ id, label, path, icon }) => (
              <NavLink key={id} to={path} end className={({ isActive }) => `${BUTTON} ${isActive ? ACTIVE : IDLE}`}>
                <Icon name={icon} size={14} />
                {label}
              </NavLink>
            ))}
            <button type="button" onClick={onMenu} className={`${BUTTON} ${IDLE}`}>
              <Icon name="more" size={14} />
              More
            </button>
          </nav>
          <button type="button" onClick={onMenu} aria-label="Open search" className={`${BUTTON} ${IDLE}`}>
            <Icon name="search" size={14} />
            <kbd className="font-mono text-[12px] font-medium uppercase text-mute">Ctrl + K</kbd>
          </button>
          <IconButton name="menu" label="Open navigation" onClick={onMenu} className="md:hidden" />
        </div>
      </div>
    </header>
  );
}