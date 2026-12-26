import { createContext, useContext } from "react";
import { buildLiftVariants } from "../utils/lift";

/** Dùng chung cho mọi mảng trên trang: hướng bay, chuyển màn, và khung giờ đang chọn ở màn chốt lịch (màn mail đọc lại). */
export const LandingContext = createContext(null);

export const useLanding = () => useContext(LandingContext);

export function useLiftVariants(order) {
  const { direction, viewportHeight, reduceMotion } = useLanding();
  return buildLiftVariants({ order, direction, viewportHeight, reduceMotion });
}
