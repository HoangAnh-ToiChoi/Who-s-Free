import { useTranslation } from "react-i18next";
import { MousePointer2 } from "lucide-react";
import DemoGrid from "../components/DemoGrid";
import LiftItem from "../components/LiftItem";
import ScreenLayout from "../components/ScreenLayout";
import { DEMO_DAYS, DEMO_ROWS } from "../constants/demoSchedule";
import { useDragDemo } from "../hooks/useDragDemo";
import { useLanding } from "../hooks/useLift";
import { formatSlot, rowToTime } from "../utils/schedule";

const percent = (value, total) => `${(value / total) * 100}%`;

function DragScreen() {
  const { t } = useTranslation();
  const { reduceMotion } = useLanding();
  const { slots, cursor, isAuto, handlers } = useDragDemo(reduceMotion);
  const hours = slots.reduce((sum, slot) => sum + slot.end - slot.start, 0) / 2;

  return (
    <ScreenLayout id="drag" flip>
      <LiftItem
        order={3}
        className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-indigo-900/5 sm:p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
          <span className="font-bold text-slate-800">{t("landing.demo.mySchedule")}</span>
          <span className="font-medium text-slate-500 tabular-nums">{t("landing.demo.hoursPicked", { hours })}</span>
        </div>
        <DemoGrid>
          <div data-drag-area className="absolute inset-0 cursor-crosshair touch-none select-none" {...handlers}>
            {slots.map((slot) => (
              <div
                key={`${slot.day}-${slot.start}`}
                className="pointer-events-none absolute px-px sm:px-0.5"
                style={{
                  left: percent(slot.day, DEMO_DAYS),
                  width: percent(1, DEMO_DAYS),
                  top: percent(slot.start, DEMO_ROWS),
                  height: percent(slot.end - slot.start, DEMO_ROWS),
                }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-lg border border-indigo-300 bg-indigo-100 px-1.5 py-1 text-[10px] leading-tight font-bold text-indigo-900 tabular-nums sm:text-xs">
                  <span className="sm:hidden">{rowToTime(slot.start)}</span>
                  <span className="hidden sm:inline">{formatSlot(slot)}</span>
                </div>
              </div>
            ))}
            {cursor && (
              <MousePointer2
                aria-hidden="true"
                className="pointer-events-none absolute size-5 fill-slate-900 text-white transition-all duration-200 ease-linear"
                style={{
                  left: percent(cursor.day + 0.6, DEMO_DAYS),
                  top: percent(cursor.row + 0.6, DEMO_ROWS),
                }}
              />
            )}
          </div>
        </DemoGrid>
        <p className="mt-3 text-center text-xs font-medium text-slate-500">
          {t(isAuto ? "landing.demo.tryDrag" : "landing.demo.keepDragging")}
        </p>
      </LiftItem>
    </ScreenLayout>
  );
}

export default DragScreen;
