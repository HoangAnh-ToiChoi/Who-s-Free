import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Link2, Mail } from "lucide-react";
import LiftItem from "../components/LiftItem";
import MemberDot from "../components/MemberDot";
import ScreenLayout from "../components/ScreenLayout";
import { DEMO_MEMBERS } from "../constants/demoSchedule";

function InviteRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 sm:px-4 sm:py-3">
      <Icon size={18} aria-hidden="true" className="shrink-0 text-indigo-600" />
      <span className="min-w-0">
        <span className="block text-xs text-slate-500">{label}</span>
        <span className="block truncate text-sm font-semibold text-slate-900">{value}</span>
      </span>
    </div>
  );
}

function InviteScreen() {
  const { t } = useTranslation();
  return (
    <>
      <ScreenLayout id="invite" flip>
        <LiftItem
          order={3}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-indigo-900/5 sm:p-6"
        >
          <p className="text-base font-bold text-slate-900">{t("landing.demo.groupName")}</p>
          <ul className="my-4 flex flex-wrap gap-x-4 gap-y-2">
            {DEMO_MEMBERS.map((member) => (
              <li key={member.name} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <MemberDot member={member} />
                <span className="max-sm:sr-only">{member.name}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <InviteRow icon={Link2} label={t("landing.demo.inviteLink")} value="/join/k7Qx2m" />
            <InviteRow icon={Mail} label={t("landing.demo.inviteEmail")} value="ban.cua.ban@example.com" />
          </div>
        </LiftItem>
      </ScreenLayout>
      <LiftItem
        order={5}
        as="footer"
        className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 px-5 py-3 text-xs text-slate-500 sm:py-4"
      >
        <span className="max-sm:hidden">© 2026 Who&apos;s Free</span>
        <Link to="/terms" className="hover:text-indigo-600 hover:underline">
          {t("auth.termsOfService")}
        </Link>
        <Link to="/privacy" className="hover:text-indigo-600 hover:underline">
          {t("auth.privacyPolicy")}
        </Link>
      </LiftItem>
    </>
  );
}

export default InviteScreen;
