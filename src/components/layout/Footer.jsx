import { Link } from "react-router-dom";
import nav from "../../data/nav.json";

const ITEMS = nav.sections.flatMap((section) => section.items);
const TITLE = "font-mono text-[12px] font-medium uppercase text-mute";

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <div className="max-w-sm">
          <p className="text-[16px] font-semibold tracking-[-0.32px] text-ink">{nav.profile.name}</p>
          <p className="mt-2 text-[14px] leading-5">
            All photos were captured on Roblox. This gallery is a fan project and is not affiliated with Roblox Corporation.
          </p>
        </div>
        <div className="flex gap-12">
          <div className="flex flex-col gap-2">
            <p className={TITLE}>Pages</p>
            {ITEMS.map(({ id, label, path }) => (
              <Link key={id} to={path} className="text-[14px] hover:text-ink">
                {label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <p className={TITLE}>Links</p>
            {nav.links.map(({ id, label, href }) => (
              <a key={id} href={href} target="_blank" rel="noreferrer" className="text-[14px] hover:text-ink">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-hairline">
        <p className="mx-auto w-full max-w-[1400px] px-4 py-4 font-mono text-[12px] text-mute md:px-6">
          © {new Date().getFullYear()} {nav.profile.name}
        </p>
      </div>
    </footer>
  );
}