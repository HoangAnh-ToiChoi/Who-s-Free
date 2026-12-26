import { useTranslation } from "react-i18next";
import { cn } from "~/lib/utils";
import { DEMO_DAYS, DEMO_ROWS } from "../constants/demoSchedule";
import { rowToTime } from "../utils/schedule";

const ROWS = Array.from({ length: DEMO_ROWS }, (_, row) => row);
const DAYS = Array.from({ length: DEMO_DAYS }, (_, day) => day);

/** Lưới tuần thu nhỏ. renderCell vẽ từng ô 30 phút; children là lớp phủ đúng phần ô (không gồm cột giờ, hàng ngày). */
function DemoGrid({ renderCell, children, className }) {
  const { t } = useTranslation();
  const dayNames = t("landing.demo.daysShort", { returnObjects: true });

  return (
    <div className={cn("grid grid-cols-[2.75rem_1fr] text-[11px] font-medium text-slate-500", className)}>
      <span />
      <div className="grid grid-cols-5 pb-1.5 text-center font-semibold text-slate-700">
        {DAYS.map((day) => (
          <span key={day}>{dayNames[day]}</span>
        ))}
      </div>
      <div className="grid grid-rows-8">
        {ROWS.map((row) => (
          <span key={row} className="h-6 leading-none tabular-nums sm:h-8">
            {row % 2 === 0 ? rowToTime(row) : ""}
          </span>
        ))}
      </div>
      <div className="relative">
        <div className="grid grid-cols-5 border-t border-l border-slate-100">
          {ROWS.flatMap((row) =>
            DAYS.map((day) => (
              <div key={`${day}-${row}`} className="h-6 border-r border-b border-slate-100 p-px sm:h-8 sm:p-0.5">
                {renderCell?.(day, row)}
              </div>
            )),
          )}
        </div>
        {children}
      </div>
    </div>
  );
}

export default DemoGrid;
