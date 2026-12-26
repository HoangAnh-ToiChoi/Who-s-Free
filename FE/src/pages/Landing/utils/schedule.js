import { DEMO_DAYS, DEMO_ROWS, DEMO_START_MINUTES } from "../constants/demoSchedule.js";

/** Giờ bắt đầu của ô thứ `row`, vd 2 → "19:00". */
export function rowToTime(row) {
  const minutes = DEMO_START_MINUTES + row * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

export const formatSlot = ({ start, end }) => `${rowToTime(start)} – ${rowToTime(end)}`;

/** Chia thành viên thành có mặt / vắng trong trọn khung giờ. */
export function splitByAvailability(members, { day, start, end }) {
  const isFree = (member) => member.slots.some((s) => s.day === day && s.start <= start && s.end >= end);
  return { present: members.filter(isFree), absent: members.filter((m) => !isFree(m)) };
}

/** Thêm một khung giờ, gộp với các khung chạm hoặc chồng lên nó trong cùng ngày. */
export function mergeSlot(slots, slot) {
  const touching = slots.filter((s) => s.day === slot.day && s.start <= slot.end && s.end >= slot.start);
  const merged = {
    day: slot.day,
    start: Math.min(slot.start, ...touching.map((s) => s.start)),
    end: Math.max(slot.end, ...touching.map((s) => s.end)),
  };
  return [...slots.filter((s) => !touching.includes(s)), merged];
}

const clampIndex = (value, count) => Math.min(count - 1, Math.max(0, Math.floor(value)));

/** Toạ độ con trỏ trong lưới → ô { day, row }; ra ngoài mép thì lấy ô sát mép. */
export function pointToCell({ x, y, width, height }) {
  return { day: clampIndex((x / width) * DEMO_DAYS, DEMO_DAYS), row: clampIndex((y / height) * DEMO_ROWS, DEMO_ROWS) };
}

/** Khung giờ khi kéo từ ô `from` tới `row` (kéo lên hay xuống đều được). */
export const dragToSlot = (from, row) => ({
  day: from.day,
  start: Math.min(from.row, row),
  end: Math.max(from.row, row) + 1,
});

/**
 * Cảnh tự kéo tại nhịp `tick`: mỗi nhịp kéo thêm một ô, xong khung này sang khung kế.
 * @returns {{ slots: object[], cursor: { day: number, row: number } | null }} cursor null khi đã kéo xong hết
 */
export function autoDragFrame(script, tick) {
  const slots = [];
  let left = tick;
  for (const slot of script) {
    const size = slot.end - slot.start;
    if (left < size) {
      const end = slot.start + left + 1;
      return { slots: [...slots, { ...slot, end }], cursor: { day: slot.day, row: end - 1 } };
    }
    slots.push(slot);
    left -= size;
  }
  return { slots, cursor: null };
}
