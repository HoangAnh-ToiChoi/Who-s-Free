import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CalendarCheck2 } from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import LiftItem from "../components/LiftItem";
import ScreenLayout from "../components/ScreenLayout";
import { DEMO_MEMBERS, DEMO_SUGGESTIONS } from "../constants/demoSchedule";
import { useLanding } from "../hooks/useLift";
import { formatSlot, splitByAvailability } from "../utils/schedule";

const AUTO_FINALIZE_MS = 1800;
const OPTIONS = DEMO_SUGGESTIONS.map((slot) => ({ slot, ...splitByAvailability(DEMO_MEMBERS, slot) }));
const names = (members) => members.map((m) => m.name).join(", ");

function FinalizeScreen() {
  const { t } = useTranslation();
  const { pickedIndex, setPickedIndex } = useLanding();
  const [finalized, setFinalized] = useState(false);
  const [touched, setTouched] = useState(false);
  const dayNames = t("landing.demo.daysLong", { returnObjects: true });
  const when = (slot) => `${dayNames[slot.day]}, ${formatSlot(slot)}`;

  // Tự chốt minh hoạ một lần nếu khách chỉ đứng xem
  useEffect(() => {
    if (touched) return undefined;
    const timer = setTimeout(() => setFinalized(true), AUTO_FINALIZE_MS);
    return () => clearTimeout(timer);
  }, [touched]);

  const pick = (index) => {
    setTouched(true);
    setPickedIndex(index);
  };
  const toggleFinalized = () => {
    setTouched(true);
    setFinalized(!finalized);
  };

  return (
    <ScreenLayout id="finalize" flip>
      <LiftItem
        order={3}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-indigo-900/5 sm:p-6"
      >
        <p className="mb-3 text-sm font-bold text-slate-800">{t("finalize.suggestTitle")}</p>
        <div className="flex flex-col gap-2">
          {OPTIONS.map(({ slot, present, absent }, index) => (
            <button
              key={slot.day}
              type="button"
              disabled={finalized}
              aria-pressed={index === pickedIndex}
              onClick={() => pick(index)}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors sm:px-4",
                index === 2 && "hidden sm:flex",
                index === pickedIndex ? "border-indigo-600 bg-indigo-50" : "border-slate-200",
                finalized ? index !== pickedIndex && "opacity-45" : "cursor-pointer hover:border-indigo-400",
              )}
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-slate-900 tabular-nums">{when(slot)}</span>
                <span className="block truncate text-xs text-slate-500">
                  {absent.length ? t("finalize.missingNames", { names: names(absent) }) : t("finalize.allFree")}
                </span>
              </span>
              <span className="shrink-0 text-xs font-bold text-indigo-700 tabular-nums">
                {t("finalize.countOfTotal", { count: present.length, total: DEMO_MEMBERS.length })}
              </span>
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-3 flex min-h-12 items-center rounded-xl bg-slate-50 px-3 text-sm sm:px-4">
          {finalized ? (
            <p className="animate-in fade-in zoom-in-95 flex items-center gap-2 font-semibold text-emerald-800">
              <CalendarCheck2 size={18} aria-hidden="true" className="shrink-0" />
              {t("finalize.bannerTitle")}: {when(DEMO_SUGGESTIONS[pickedIndex])}
            </p>
          ) : (
            <p className="text-slate-600">{t("finalize.selected", { when: when(DEMO_SUGGESTIONS[pickedIndex]) })}</p>
          )}
        </div>
        <Button
          size="lg"
          variant={finalized ? "outline" : "default"}
          onClick={toggleFinalized}
          className="mt-3 w-full cursor-pointer"
        >
          {t(finalized ? "finalize.unlock" : "finalize.confirm")}
        </Button>
      </LiftItem>
    </ScreenLayout>
  );
}

export default FinalizeScreen;
