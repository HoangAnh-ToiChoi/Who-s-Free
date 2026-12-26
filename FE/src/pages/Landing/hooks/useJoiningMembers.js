import { useEffect, useState } from "react";
import { DEMO_MEMBERS } from "../constants/demoSchedule";

const BEAT_MS = 1300;
const HOLD_BEATS = 3; // giữ lưới đầy đủ một lúc rồi mới lặp lại

/** Từng thành viên lần lượt nộp giờ rảnh rồi lặp lại. Tắt chuyển động thì hiện luôn cả nhóm. */
export function useJoiningMembers(reduceMotion) {
  const [beat, setBeat] = useState(0);
  const total = DEMO_MEMBERS.length;

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => setBeat((n) => (n + 1) % (total + HOLD_BEATS)), BEAT_MS);
    return () => clearInterval(timer);
  }, [reduceMotion, total]);

  const joinedCount = reduceMotion ? total : Math.min(total, beat + 1);
  return { joined: DEMO_MEMBERS.slice(0, joinedCount), joinedCount, isComplete: joinedCount === total };
}
