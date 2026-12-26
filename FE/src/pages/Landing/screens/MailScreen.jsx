import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { AlarmClock, Bell, Check } from "lucide-react";
import LiftItem from "../components/LiftItem";
import MemberDot from "../components/MemberDot";
import ScreenLayout from "../components/ScreenLayout";
import { DEMO_MEMBERS, DEMO_SUGGESTIONS } from "../constants/demoSchedule";
import { useLanding } from "../hooks/useLift";
import { formatSlot } from "../utils/schedule";

const FIRST_SENT_DELAY = 0.7;

function MailScreen() {
  const { t } = useTranslation();
  const { pickedIndex, reduceMotion } = useLanding();
  const slot = DEMO_SUGGESTIONS[pickedIndex];
  const session = t("landing.demo.sessionTitle");
  const group = t("landing.demo.groupName");
  const when = `${t("landing.demo.daysLong", { returnObjects: true })[slot.day]}, ${formatSlot(slot)}`;
  const total = DEMO_MEMBERS.length;

  return (
    <ScreenLayout id="mail">
      <div className="flex flex-col gap-3">
        <LiftItem
          order={3}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-indigo-900/5 sm:p-6"
        >
          <p className="text-sm font-bold text-indigo-600">Who&apos;s Free</p>
          <p className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
            {t("landing.demo.mailSubject", { session })}
          </p>
          <p className="mt-3 rounded-xl bg-emerald-100 px-4 py-3 text-base font-bold text-emerald-900 tabular-nums">
            {when}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex gap-1.5 sm:gap-2.5" aria-hidden="true">
              {DEMO_MEMBERS.map((member, i) => (
                <span key={member.name} className="relative">
                  <MemberDot member={member} className="sm:size-9" />
                  <motion.span
                    initial={reduceMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: FIRST_SENT_DELAY + i * 0.14, type: "spring", stiffness: 420, damping: 22 }}
                    className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-emerald-600 text-white ring-2 ring-white"
                  >
                    <Check size={10} strokeWidth={3.5} />
                  </motion.span>
                </span>
              ))}
            </div>
            <span className="text-right text-xs font-semibold text-slate-600">
              {t("landing.demo.mailSent", { count: total, total })}
            </span>
          </div>
        </LiftItem>

        <LiftItem
          order={5}
          className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4"
        >
          <Bell size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-indigo-600" />
          <p className="text-sm text-slate-700">{t("notifications.finalized", { session, group })}</p>
        </LiftItem>
        <LiftItem
          order={6}
          className="hidden items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex sm:p-4 [@media(min-height:660px)]:flex"
        >
          <AlarmClock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-amber-600" />
          <p className="text-sm text-slate-700">{t("landing.demo.reminder")}</p>
        </LiftItem>
      </div>
    </ScreenLayout>
  );
}

export default MailScreen;
