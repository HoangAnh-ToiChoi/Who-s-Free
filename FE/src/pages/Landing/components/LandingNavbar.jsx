import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Globe, Menu, X } from "lucide-react";
import { buttonVariants } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { SCREEN_IDS } from "../constants/screens";

const NAV_ITEMS = SCREEN_IDS.map((id, index) => ({ id, index })).slice(1);

function LandingNavbar({ index, onSelect }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const isVietnamese = i18n.language?.startsWith("vi");

  const select = (target) => {
    setOpen(false);
    onSelect(target);
  };

  const renderItem = (item, className) => (
    <button
      key={item.id}
      type="button"
      onClick={() => select(item.index)}
      aria-current={item.index === index ? "step" : undefined}
      className={cn(
        "cursor-pointer rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
        item.index === index ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:text-slate-900",
        className,
      )}
    >
      {t(`landing.screens.${item.id}.nav`)}
    </button>
  );

  return (
    <header className="relative z-30 shrink-0 border-b border-slate-200/80 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:h-16 sm:px-12">
        <button type="button" onClick={() => select(0)} className="flex shrink-0 cursor-pointer items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" className="size-8 rounded-lg object-contain" />
          <span className="text-base font-bold tracking-tight text-slate-800">Who&apos;s Free</span>
        </button>

        <nav aria-label={t("landing.navLabel")} className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => renderItem(item, "px-3 py-2"))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => i18n.changeLanguage(isVietnamese ? "en" : "vi")}
            aria-label={t("common.switchLanguage")}
            className={cn(buttonVariants({ variant: "ghost" }), "cursor-pointer px-2.5")}
          >
            <Globe aria-hidden="true" className="text-slate-500" />
            {isVietnamese ? "VI" : "EN"}
          </button>
          <Link to="/auth/login" className={buttonVariants({ variant: "outline" })}>
            {t("landing.cta.login")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={t(open ? "landing.closeMenu" : "landing.openMenu")}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "cursor-pointer lg:hidden")}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="landing-menu"
          aria-label={t("landing.navLabel")}
          className="absolute inset-x-4 top-full mt-1 flex flex-col rounded-xl border border-slate-200 bg-white p-2 shadow-lg lg:hidden"
        >
          {NAV_ITEMS.map((item) => renderItem(item, "px-4 py-3 text-left"))}
        </nav>
      )}
    </header>
  );
}

export default LandingNavbar;
