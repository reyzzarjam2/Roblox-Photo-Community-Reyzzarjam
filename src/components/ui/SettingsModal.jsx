import Overlay from "./Overlay";
import IconButton from "./IconButton";
import themes from "../../data/themes.json";

export default function SettingsModal({ open, onClose, theme, onChange }) {
  return (
    <Overlay open={open} onClose={onClose}>
      <section className="w-full max-w-sm rounded-lg border border-hairline-strong bg-modal p-6 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)] backdrop-blur-[24px] backdrop-saturate-150">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold tracking-[-0.32px] text-ink">Settings</h2>
          <IconButton name="close" label="Close settings" onClick={onClose} />
        </div>
        <p className="mb-2 font-mono text-[12px] font-medium uppercase text-mute">Theme</p>
        <div className="grid grid-cols-3 gap-2">
          {themes.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={theme === id}
              onClick={() => onChange(id)}
              className={`h-10 cursor-pointer rounded-md border border-hairline text-[14px] font-medium md:h-8 ${theme === id ? "bg-hover text-ink" : "bg-canvas text-body hover:bg-hover"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>
    </Overlay>
  );
}