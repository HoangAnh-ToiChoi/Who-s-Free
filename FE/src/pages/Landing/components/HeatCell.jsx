import { cn } from "~/lib/utils";
import { DEMO_MEMBERS } from "../constants/demoSchedule";
import { splitByAvailability } from "../utils/schedule";

// Cùng thang màu với lưới của trưởng nhóm (LeadMatrix/HeatmapCell), xếp theo số người rảnh 1–5
const TONES = [
  "bg-indigo-50 text-indigo-700",
  "bg-indigo-100 text-indigo-800",
  "bg-indigo-400 text-white",
  "bg-indigo-600 text-white",
  "bg-indigo-700 text-white",
];

/** members: những người đã nộp giờ. Ô hiện dần rồi đậm lên từ từ, không chớp. */
function HeatCell({ day, row, members, highlighted = false }) {
  const count = splitByAvailability(members, { day, start: row, end: row + 1 }).present.length;
  if (count === 0) return null;
  return (
    <div
      className={cn(
        "animate-in fade-in flex h-full items-center justify-center rounded-md text-[10px] font-semibold tabular-nums transition-colors duration-700 motion-reduce:animate-none sm:text-[11px]",
        TONES[count - 1],
        highlighted && "ring-2 ring-amber-400",
      )}
    >
      {count}/{DEMO_MEMBERS.length}
    </div>
  );
}

export default HeatCell;
