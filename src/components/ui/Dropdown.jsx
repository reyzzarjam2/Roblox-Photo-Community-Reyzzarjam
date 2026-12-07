import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export default function Dropdown({ value, options, onChange, searchPlaceholder = "Search..." }) {
  const [open, setOpen] = useState(false);
  const [needle, setNeedle] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);

  const current = options.find((option) => option.value === value);
  const shown = options.filter((option) => option.label.toLowerCase().includes(needle.toLowerCase()));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !root.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const toggle = () => {
    if (!open) {
      setNeedle("");
      setActive(0);
    }
    setOpen(!open);
  };

  const select = (option) => {
    onChange(option.value);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((index) => Math.min(index + 1, shown.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    }
    if (e.key === "Enter" && shown[active]) {
      e.preventDefault();
      select(shown[active]);
    }
  };

  return (
    <div ref={root} className="relative w-full sm:w-72">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggle}
        className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-hairline bg-canvas px-3 text-[14px] font-medium text-ink hover:bg-hover md:h-9"
      >
        <span className="truncate">{current?.label}</span>
        <span className={`shrink-0 text-mute ${open ? "rotate-180" : ""}`}>
          <Icon name="chevron" size={16} />
        </span>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden rounded-lg border border-hairline-strong bg-modal shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)] backdrop-blur-[24px] backdrop-saturate-150 sm:w-80">
          <div className="relative border-b border-hairline p-2">
            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-mute">
              <Icon name="search" size={14} />
            </span>
            <input
              type="text"
              value={needle}
              onChange={(e) => {
                setNeedle(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder={searchPlaceholder}
              autoComplete="off"
              autoFocus={window.matchMedia("(min-width: 768px)").matches}
              className="h-10 w-full rounded-md border border-hairline bg-canvas pl-8 pr-3 text-[14px] text-ink outline-none placeholder:text-mute focus:border-hairline-strong md:h-9"
            />
          </div>
          <ul ref={list} role="listbox" className="max-h-64 overflow-y-auto p-1">
            {shown.map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onClick={() => select(option)}
                onMouseEnter={() => setActive(index)}
                className={`flex h-10 cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-[14px] md:h-9 ${index === active ? "bg-hover text-ink" : "text-body"}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="w-4 shrink-0 text-ink">{option.value === value && <Icon name="check" size={14} />}</span>
                  <span className="truncate">{option.label}</span>
                </span>
                {option.meta !== undefined && <span className="shrink-0 font-mono text-[12px] text-mute">{option.meta}</span>}
              </li>
            ))}
            {shown.length === 0 && <li className="px-3 py-3 text-[14px]">No results.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}