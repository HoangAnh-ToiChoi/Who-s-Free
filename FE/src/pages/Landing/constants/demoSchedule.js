// Lịch mẫu dùng chung cho mọi màn để cả trang kể một câu chuyện: 5 người, thứ Hai–thứ Sáu, 18:00–22:00.
// start/end là số thứ tự ô 30 phút (0 = 18:00), end không tính. Cả nhóm chỉ trùng nhau tối thứ Năm 19:00–20:30.
export const DEMO_START_MINUTES = 18 * 60;
export const DEMO_DAYS = 5;
export const DEMO_ROWS = 8;

export const DEMO_MEMBERS = [
  {
    name: "Lan",
    color: "bg-teal-100 text-teal-800",
    slots: [{ day: 0, start: 0, end: 4 }, { day: 3, start: 1, end: 6 }, { day: 4, start: 4, end: 8 }],
  },
  {
    name: "Minh",
    color: "bg-amber-100 text-amber-800",
    slots: [{ day: 0, start: 2, end: 6 }, { day: 1, start: 0, end: 3 }, { day: 3, start: 2, end: 8 }],
  },
  {
    name: "Huy",
    color: "bg-sky-100 text-sky-800",
    slots: [{ day: 1, start: 1, end: 5 }, { day: 3, start: 2, end: 5 }, { day: 4, start: 2, end: 6 }],
  },
  {
    name: "Trang",
    color: "bg-rose-100 text-rose-800",
    slots: [{ day: 0, start: 1, end: 4 }, { day: 2, start: 3, end: 7 }, { day: 3, start: 0, end: 5 }],
  },
  {
    name: "Nam",
    color: "bg-purple-100 text-purple-800",
    slots: [{ day: 2, start: 2, end: 6 }, { day: 3, start: 2, end: 6 }, { day: 4, start: 3, end: 8 }],
  },
];

export const DEMO_SUGGESTIONS = [
  { day: 3, start: 2, end: 5 },
  { day: 4, start: 4, end: 6 },
  { day: 0, start: 2, end: 4 },
];
