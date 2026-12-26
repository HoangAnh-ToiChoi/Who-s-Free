import { useTranslation } from "react-i18next";
import { cn } from "~/lib/utils";
import { SCREEN_IDS } from "../constants/screens";

function LandingDots({ index, onSelect }) {
  const { t } = useTranslation();
  return (
    <nav aria-label={t("landing.dotsLabel")} className="fixed top-1/2 right-1.5 z-20 -translate-y-1/2 sm:right-5">
      {SCREEN_IDS.map((id, i) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={t(`landing.screens.${id}.nav`)}
          aria-current={i === index ? "step" : undefined}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full"
        >
          <span
            className={cn(
              "w-1.5 rounded-full transition-all duration-200 motion-reduce:transition-none",
              i === index ? "h-5 bg-indigo-600" : "h-1.5 bg-slate-400",
            )}
          />
        </button>
      ))}
    </nav>
  );
}

export default LandingDots;
