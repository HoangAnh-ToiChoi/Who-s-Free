import { cn } from "~/lib/utils";
import LiftItem from "./LiftItem";
import MemberDot from "./MemberDot";

/**
 * Thẻ thành viên trôi lơ lửng ở mép khung demo.
 * drift: hướng trôi [x, y] tính bằng px, hướng ra ngoài khung để không che nội dung. index: lệch nhịp giữa các thẻ.
 * Dùng CSS thay vì framer-motion: AnimatePresence initial={false} ở LiftStage tắt cả hiệu ứng lặp bên trong lúc mới tải trang.
 */
function FloatingChip({ member, drift, index, className, children }) {
  const [x, y] = drift;
  return (
    <LiftItem order={4 + index} className={cn("pointer-events-none absolute z-10", className)}>
      <div
        style={{
          "--drift-x": `${x}px`,
          "--drift-y": `${y}px`,
          "--drift-tilt": `${index % 2 ? 1.5 : -1.5}deg`,
          animationDuration: `${1.4 + index * 0.12}s`,
          animationDelay: `${index * -0.6}s`,
        }}
        className="flex animate-[landing-drift_1.5s_ease-in-out_infinite_alternate] items-center gap-1.5 rounded-full border border-slate-200 bg-white py-1 pr-2.5 pl-1 text-xs font-semibold whitespace-nowrap text-slate-700 tabular-nums shadow-md motion-reduce:animate-none"
      >
        <MemberDot member={member} />
        {children}
      </div>
    </LiftItem>
  );
}

export default FloatingChip;
