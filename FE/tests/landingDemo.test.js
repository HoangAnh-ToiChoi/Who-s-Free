import assert from "node:assert/strict";
import { test } from "node:test";
import { DEMO_DAYS, DEMO_MEMBERS, DEMO_ROWS, DEMO_SUGGESTIONS } from "../src/pages/Landing/constants/demoSchedule.js";
import { isWheelInertia } from "../src/pages/Landing/utils/wheel.js";
import { autoDragFrame, dragToSlot, formatSlot, mergeSlot, pointToCell, splitByAvailability } from "../src/pages/Landing/utils/schedule.js";

test("gợi ý đầu là khung duy nhất cả nhóm cùng rảnh", () => {
  const full = [];
  for (let day = 0; day < DEMO_DAYS; day++)
    for (let row = 0; row < DEMO_ROWS; row++)
      if (splitByAvailability(DEMO_MEMBERS, { day, start: row, end: row + 1 }).absent.length === 0) full.push([day, row]);
  const best = DEMO_SUGGESTIONS[0];
  assert.deepEqual(full, [[3, 2], [3, 3], [3, 4]]);
  assert.deepEqual([best.day, best.start, best.end], [3, 2, 5]);
  assert.equal(formatSlot(best), "19:00 – 20:30");
});

test("kéo lên hay kéo xuống ra cùng khung giờ", () => {
  assert.deepEqual(dragToSlot({ day: 1, row: 2 }, 4), { day: 1, start: 2, end: 5 });
  assert.deepEqual(dragToSlot({ day: 1, row: 4 }, 2), { day: 1, start: 2, end: 5 });
});

test("gộp khung chồng nhau cùng ngày, giữ nguyên ngày khác", () => {
  const slots = [{ day: 0, start: 0, end: 2 }, { day: 1, start: 0, end: 2 }];
  assert.deepEqual(mergeSlot(slots, { day: 0, start: 1, end: 4 }), [{ day: 1, start: 0, end: 2 }, { day: 0, start: 0, end: 4 }]);
  assert.equal(mergeSlot(slots, { day: 0, start: 5, end: 6 }).length, 3);
});

test("con trỏ ra ngoài lưới thì lấy ô sát mép", () => {
  assert.deepEqual(pointToCell({ x: -10, y: 900, width: 500, height: 800 }), { day: 0, row: DEMO_ROWS - 1 });
  assert.deepEqual(pointToCell({ x: 500, y: 0, width: 500, height: 800 }), { day: DEMO_DAYS - 1, row: 0 });
});

test("cảnh tự kéo: mỗi nhịp thêm một ô, xong hết thì ẩn con trỏ", () => {
  const script = [{ day: 0, start: 1, end: 3 }, { day: 2, start: 0, end: 1 }];
  assert.deepEqual(autoDragFrame(script, 0), { slots: [{ day: 0, start: 1, end: 2 }], cursor: { day: 0, row: 1 } });
  assert.deepEqual(autoDragFrame(script, 2).cursor, { day: 2, row: 0 });
  assert.deepEqual(autoDragFrame(script, 3), { slots: script, cursor: null });
});

test("phân biệt quán tính trackpad với lăn tiếp", () => {
  const check = (delta, lastDelta, gapMs = 16) => isWheelInertia({ delta, lastDelta, gapMs, idleMs: 120 });
  assert.equal(check(30, 34), true); // yếu dần
  assert.equal(check(4, 4), true); // đuôi quán tính
  assert.equal(check(100, 100), false); // nấc chuột bi đều tay
  assert.equal(check(60, 20), false); // vuốt thêm một cú mới
  assert.equal(check(-20, 30), false); // đổi chiều
  assert.equal(check(30, 34, 200), false); // đã ngừng một lúc
});
