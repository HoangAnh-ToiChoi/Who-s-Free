const NOTCH_PX = 80; // một nấc chuột bi thường từ 100px, trackpad hiếm khi giữ đều mức này

/**
 * Sự kiện lăn này là quán tính trackpad còn sót (bắn dày và yếu dần) hay người dùng đang lăn tiếp?
 * Lăn mạnh hơn hẳn lần trước, hoặc nấc chuột bi đều tay, là lăn tiếp.
 */
export function isWheelInertia({ delta, lastDelta, gapMs, idleMs }) {
  if (gapMs >= idleMs) return false;
  const size = Math.abs(delta);
  const lastSize = Math.abs(lastDelta);
  if (Math.sign(delta) !== Math.sign(lastDelta)) return false;
  if (size >= NOTCH_PX && size >= lastSize) return false;
  return size <= lastSize * 1.3;
}
