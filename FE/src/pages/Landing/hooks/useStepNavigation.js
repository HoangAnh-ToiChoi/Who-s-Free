import { useCallback, useEffect, useRef, useState } from "react";
import { LIFT_TIMING, SWIPE_STEP_PX, WHEEL_STEP_PX } from "../constants/screens";
import { isWheelInertia } from "../utils/wheel";

const KEY_STEPS = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 };

/**
 * Mỗi nhịp lăn / vuốt / phím đi đúng một màn. Quán tính trackpad vẫn bắn sự kiện sau khi tay rời
 * nên bị bỏ qua, còn lăn tiếp thật thì sang màn kế ngay khi hết khoá.
 * Vuốt bắt đầu trong vùng [data-drag-area] là đang kéo chọn giờ, không tính là chuyển màn.
 */
export function useStepNavigation(count) {
  const [state, setState] = useState({ index: 0, direction: 1 });
  const indexRef = useRef(0);
  const lockUntil = useRef(0);

  const goTo = useCallback((target) => {
    const from = indexRef.current;
    const to = Math.min(count - 1, Math.max(0, target));
    if (to === from || performance.now() < lockUntil.current) return;
    indexRef.current = to;
    lockUntil.current = performance.now() + LIFT_TIMING.lockMs;
    setState({ index: to, direction: to > from ? 1 : -1 });
  }, [count]);

  const step = useCallback((delta) => goTo(indexRef.current + delta), [goTo]);
  const next = useCallback(() => step(1), [step]);

  useEffect(() => {
    let wheelSum = 0;
    let lastWheel = { delta: 0, at: 0 };
    let ignoringInertia = false;
    let touchStartY = null;

    const onWheel = (event) => {
      if (event.ctrlKey) return; // Ctrl + lăn là phóng to trang
      event.preventDefault();
      const now = performance.now();
      const inertia = isWheelInertia({
        delta: event.deltaY,
        lastDelta: lastWheel.delta,
        gapMs: now - lastWheel.at,
        idleMs: LIFT_TIMING.idleMs,
      });
      lastWheel = { delta: event.deltaY, at: now };
      if (!inertia) ignoringInertia = false;
      if (now < lockUntil.current || ignoringInertia) {
        wheelSum = 0;
        return;
      }
      wheelSum += event.deltaY;
      if (Math.abs(wheelSum) < WHEEL_STEP_PX) return;
      const delta = Math.sign(wheelSum);
      wheelSum = 0;
      ignoringInertia = true;
      step(delta);
    };

    const onTouchStart = (event) => {
      const isDragging = event.target.closest?.("[data-drag-area]");
      touchStartY = event.touches.length === 1 && !isDragging ? event.touches[0].clientY : null;
    };
    const onTouchEnd = (event) => {
      if (touchStartY === null) return;
      const distance = touchStartY - event.changedTouches[0].clientY;
      touchStartY = null;
      if (Math.abs(distance) >= SWIPE_STEP_PX) step(Math.sign(distance));
    };

    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // Phím cách trên nút/link là bấm nút đó
      if (event.key === " " && event.target.closest?.("button, a")) return;
      if (event.key in KEY_STEPS) step(KEY_STEPS[event.key]);
      else if (event.key === "Home") goTo(0);
      else if (event.key === "End") goTo(count - 1);
      else return;
      event.preventDefault();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [count, goTo, step]);

  return { ...state, goTo, next };
}
