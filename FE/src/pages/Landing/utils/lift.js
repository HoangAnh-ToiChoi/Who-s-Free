import { LIFT_EASE, LIFT_TIMING, LIFT_TRAVEL } from "../constants/screens.js";

/**
 * Chuyển động của một mảng trên màn. Bay ra: vượt hẳn mép màn hình, nghiêng xen kẽ. Trồi vào: từ phía ngược lại.
 * order: thứ tự bay. direction: 1 đi xuống, -1 đi ngược.
 */
export function buildLiftVariants({ order, direction, viewportHeight, reduceMotion }) {
  if (reduceMotion) {
    const transition = { duration: LIFT_TIMING.reduced };
    return { initial: { opacity: 0 }, center: { opacity: 1, transition }, exit: { opacity: 0, transition } };
  }
  const tilt = (order % 2 === 0 ? -1 : 1) * LIFT_TRAVEL.tiltDeg;
  const delay = order * LIFT_TIMING.stagger;
  return {
    initial: { y: direction * LIFT_TRAVEL.enterPx, opacity: 0, rotate: 0 },
    center: {
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { duration: LIFT_TIMING.enter, ease: LIFT_EASE.enter, delay: LIFT_TIMING.enterDelay + delay },
    },
    exit: {
      y: -direction * viewportHeight * LIFT_TRAVEL.exitVh,
      opacity: 0,
      rotate: tilt * direction,
      transition: { duration: LIFT_TIMING.exit, ease: LIFT_EASE.exit, delay: Math.min(delay, LIFT_TIMING.exitDelayMax) },
    },
  };
}
