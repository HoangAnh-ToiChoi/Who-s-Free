import { useEffect, useState } from "react";
import { DEMO_MEMBERS } from "../constants/demoSchedule";
import { autoDragFrame, dragToSlot, mergeSlot, pointToCell } from "../utils/schedule";

const SCRIPT = DEMO_MEMBERS[0].slots;
const SCRIPT_TICKS = SCRIPT.reduce((sum, s) => sum + s.end - s.start, 0);
const TICK_MS = 190;
const PAUSE_TICKS = 8;

function cellFromEvent(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  return pointToCell({
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
    width: rect.width,
    height: rect.height,
  });
}

/** Lưới tự kéo minh hoạ lặp lại; khách chạm vào thì dừng hẳn và nhường cho họ tự kéo. */
export function useDragDemo(reduceMotion) {
  const [tick, setTick] = useState(0);
  const [manual, setManual] = useState(null); // null = đang tự chạy, ngược lại = các khung khách đã kéo
  const [drag, setDrag] = useState(null);
  const isAuto = manual === null;

  useEffect(() => {
    if (!isAuto || reduceMotion) return undefined;
    const timer = setInterval(() => setTick((n) => (n + 1) % (SCRIPT_TICKS + PAUSE_TICKS)), TICK_MS);
    return () => clearInterval(timer);
  }, [isAuto, reduceMotion]);

  const handlers = {
    onPointerDown: (event) => {
      if (event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      const from = cellFromEvent(event);
      setManual((slots) => slots ?? []);
      setDrag({ from, row: from.row });
    },
    onPointerMove: (event) => {
      if (!drag) return;
      const { row } = cellFromEvent(event);
      if (row !== drag.row) setDrag({ ...drag, row });
    },
    onPointerUp: () => {
      if (!drag) return;
      setManual((slots) => mergeSlot(slots ?? [], dragToSlot(drag.from, drag.row)));
      setDrag(null);
    },
    onPointerCancel: () => setDrag(null),
  };

  if (isAuto) return { ...autoDragFrame(SCRIPT, reduceMotion ? SCRIPT_TICKS : tick), isAuto, handlers };
  const slots = drag ? mergeSlot(manual, dragToSlot(drag.from, drag.row)) : manual;
  return { slots, cursor: null, isAuto, handlers };
}
