import { expOf } from "../../utils/leaderboard";
import { levelOf } from "../../utils/exp";

export default function LevelBadge({ personId, className = "" }) {
  return (
    <span
      className={`rounded-md border border-hairline-strong bg-modal px-2 py-0.5 font-mono text-[12px] font-medium text-ink ${className}`}
    >
      Lv. {levelOf(expOf(personId))}
    </span>
  );
}