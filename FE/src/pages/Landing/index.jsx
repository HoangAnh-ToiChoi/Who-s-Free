import { useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import LandingDots from "./components/LandingDots";
import LandingNavbar from "./components/LandingNavbar";
import LiftStage from "./components/LiftStage";
import { SCREEN_IDS } from "./constants/screens";
import { LandingContext } from "./hooks/useLift";
import { useStepNavigation } from "./hooks/useStepNavigation";
import { useViewportHeight } from "./hooks/useViewportHeight";
import DragScreen from "./screens/DragScreen";
import FinalizeScreen from "./screens/FinalizeScreen";
import IntroScreen from "./screens/IntroScreen";
import InviteScreen from "./screens/InviteScreen";
import MailScreen from "./screens/MailScreen";
import OverlapScreen from "./screens/OverlapScreen";

const SCREENS = {
  intro: IntroScreen,
  drag: DragScreen,
  overlap: OverlapScreen,
  finalize: FinalizeScreen,
  mail: MailScreen,
  invite: InviteScreen,
};

/** Trang giới thiệu cho khách chưa đăng nhập, hiện tại "/" (xem RequireAuth). Không cuộn: mỗi nhịp lăn/vuốt bay một màn. */
function Landing() {
  const { t } = useTranslation();
  const { index, direction, goTo, next } = useStepNavigation(SCREEN_IDS.length);
  const viewportHeight = useViewportHeight();
  const reduceMotion = Boolean(useReducedMotion());
  const [pickedIndex, setPickedIndex] = useState(0);
  const value = useMemo(
    () => ({ direction, next, viewportHeight, reduceMotion, pickedIndex, setPickedIndex }),
    [direction, next, viewportHeight, reduceMotion, pickedIndex],
  );
  const id = SCREEN_IDS[index];

  // z cao hơn ServerWakeBanner: landing không cần máy chủ nên khách không phải thấy thông báo chờ
  return (
    <LandingContext.Provider value={value}>
      <div className="fixed inset-0 z-[110] flex h-dvh touch-none flex-col overflow-hidden bg-slate-50 text-slate-900">
        <LandingNavbar index={index} onSelect={goTo} />
        <main className="relative min-h-0 flex-1 overflow-hidden">
          <LiftStage id={id} label={t(`landing.screens.${id}.nav`)} Screen={SCREENS[id]} />
        </main>
        <LandingDots index={index} onSelect={goTo} />
      </div>
    </LandingContext.Provider>
  );
}

export default Landing;
