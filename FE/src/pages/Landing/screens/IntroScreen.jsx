import DemoGrid from "../components/DemoGrid";
import FloatingChip from "../components/FloatingChip";
import HeatCell from "../components/HeatCell";
import LiftItem from "../components/LiftItem";
import ScreenLayout from "../components/ScreenLayout";
import { DEMO_MEMBERS } from "../constants/demoSchedule";
import { useJoiningMembers } from "../hooks/useJoiningMembers";
import { useLanding } from "../hooks/useLift";
import { formatSlot } from "../utils/schedule";

const THURSDAY = 3;

// Giờ rảnh thứ Năm của từng người, theo thứ tự DEMO_MEMBERS
const CHIPS = [
  { className: "-top-6 left-1 sm:-left-8", drift: [-4, -14] },
  { className: "-top-6 right-1 sm:-right-6", drift: [4, -14] },
  { className: "-bottom-6 left-1 sm:-left-10", drift: [-4, 14] },
  { className: "-bottom-9 left-[36%] hidden sm:block", drift: [5, 14] },
  { className: "-bottom-6 right-1 sm:-right-8", drift: [4, 14] },
];

function IntroScreen() {
  const { reduceMotion } = useLanding();
  const { joined } = useJoiningMembers(reduceMotion);

  return (
    <ScreenLayout id="intro">
      <div className="relative mx-auto my-4 max-w-md sm:my-8" aria-hidden="true">
        <LiftItem
          order={3}
          className="rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-indigo-900/5 sm:p-5"
        >
          <DemoGrid renderCell={(day, row) => <HeatCell day={day} row={row} members={joined} />} />
        </LiftItem>
        {CHIPS.map((chip, i) => (
          <FloatingChip key={chip.className} index={i} member={DEMO_MEMBERS[i]} {...chip}>
            {formatSlot(DEMO_MEMBERS[i].slots.find((slot) => slot.day === THURSDAY))}
          </FloatingChip>
        ))}
      </div>
    </ScreenLayout>
  );
}

export default IntroScreen;
