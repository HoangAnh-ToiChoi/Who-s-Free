import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ArrowDown } from "lucide-react";
import { buttonVariants } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { SCREEN_IDS } from "../constants/screens";
import { useLanding } from "../hooks/useLift";
import LiftItem from "./LiftItem";

// Điện thoại xoay ngang rất thấp: xếp hai cột và thu nhỏ cả màn để không phần nào bị cắt
const SHORT_LANDSCAPE =
  "[@media(max-height:500px)_and_(min-width:560px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:560px)]:[zoom:0.62]";
const HIDE_ON_SHORT_PHONE = "[@media(max-height:640px)_and_(max-width:559px)]:hidden";

/** Khung chung của một màn: chữ một bên, demo một bên. flip: demo sang trái (từ lg). */
function ScreenLayout({ id, flip = false, children }) {
  const { t } = useTranslation();
  const { next } = useLanding();
  const isLast = SCREEN_IDS.at(-1) === id;
  const copy = (key) => t(`landing.screens.${id}.${key}`);

  return (
    <div
      className={cn(
        "mx-auto grid h-full w-full max-w-6xl grid-cols-1 content-center items-center gap-5 py-3 pr-10 pl-5 sm:gap-8 sm:px-12 lg:grid-cols-2 lg:gap-14 lg:pb-14",
        SHORT_LANDSCAPE,
      )}
    >
      <div className={cn("flex max-w-xl min-w-0 flex-col gap-2.5 sm:gap-4", flip && "lg:order-2")}>
        <LiftItem order={0} as="p" className="text-sm font-semibold text-indigo-600 sm:text-base">
          {copy("label")}
        </LiftItem>
        <LiftItem
          order={0}
          as="h1"
          className="text-[1.65rem] leading-[1.15] font-bold tracking-tight text-balance text-slate-900 sm:text-4xl xl:text-5xl"
        >
          {copy("title")} <span className="text-indigo-600">{copy("accent")}</span>
        </LiftItem>
        <LiftItem order={1} as="p" className={cn("max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base", HIDE_ON_SHORT_PHONE)}>
          {copy("body")}
        </LiftItem>
        <LiftItem order={2} className="mt-1 flex flex-wrap items-center gap-3">
          <Link to="/auth/register" className={buttonVariants({ size: "lg" })}>
            {t("landing.cta.register")}
          </Link>
          {isLast ? (
            <Link to="/auth/login" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "hidden sm:inline-flex")}>
              {t("landing.cta.login")}
            </Link>
          ) : (
            <button
              type="button"
              onClick={next}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "hidden cursor-pointer sm:inline-flex")}
            >
              {copy("next")}
              <ArrowDown aria-hidden="true" />
            </button>
          )}
        </LiftItem>
      </div>
      <div className="w-full max-w-xl min-w-0 lg:justify-self-center">{children}</div>
    </div>
  );
}

export default ScreenLayout;
