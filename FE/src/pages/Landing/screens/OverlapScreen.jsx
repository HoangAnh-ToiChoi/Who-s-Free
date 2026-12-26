import { useTranslation } from "react-i18next";
import { FileSpreadsheet } from "lucide-react";
import { cn } from "~/lib/utils";
import DemoGrid from "../components/DemoGrid";
import HeatCell from "../components/HeatCell";
import LiftItem from "../components/LiftItem";
import MemberDot from "../components/MemberDot";
import ScreenLayout from "../components/ScreenLayout";
import { DEMO_MEMBERS, DEMO_SUGGESTIONS } from "../constants/demoSchedule";
import { useJoiningMembers } from "../hooks/useJoiningMembers";
import { useLanding } from "../hooks/useLift";

const BEST = DEMO_SUGGESTIONS[0];
const isBest = (day, row) => day === BEST.day && row >= BEST.start && row < BEST.end;

function OverlapScreen() {
  const { t } = useTranslation();
  const { reduceMotion } = useLanding();
  const { joined, joinedCount, isComplete } = useJoiningMembers(reduceMotion);
  const total = DEMO_MEMBERS.length;
  return (
    <ScreenLayout id="overlap">
      <LiftItem
        order={3}
        className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-indigo-900/5 sm:p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5" aria-hidden="true">
              {DEMO_MEMBERS.map((member, i) => (
                <MemberDot
                  key={member.name}
                  member={member}
                  className={cn(
                    "ring-2 ring-white transition-all duration-200",
                    i >= joinedCount && "opacity-30 grayscale",
                  )}
                />
              ))}
            </div>
            <span className="hidden text-sm font-semibold text-slate-700 sm:inline">
              {t("landing.demo.responded", { count: joinedCount, total })}
            </span>
          </div>
          <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
            <FileSpreadsheet size={14} aria-hidden="true" className="text-emerald-600" />
            {t("landing.demo.exportExcel")}
          </span>
        </div>
        <DemoGrid
          renderCell={(day, row) => (
            <HeatCell day={day} row={row} members={joined} highlighted={isComplete && isBest(day, row)} />
          )}
        />
      </LiftItem>
    </ScreenLayout>
  );
}

export default OverlapScreen;
