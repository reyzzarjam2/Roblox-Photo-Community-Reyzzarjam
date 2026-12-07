import Icon from "./Icon";

const TONES = {
  default: "border-hairline bg-canvas text-ink hover:bg-hover",
  danger: "border-error-deep bg-canvas text-error hover:bg-hover",
};

export default function IconButton({ name, label, onClick, tone = "default", className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-md border md:h-8 md:w-8 ${TONES[tone]} ${className}`}
    >
      <Icon name={name} />
    </button>
  );
}