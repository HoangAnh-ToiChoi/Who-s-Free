// Mỗi màn đúng một khung nhìn. Chữ nằm ở locales: landing.screens.<id>
export const SCREEN_IDS = ["intro", "drag", "overlap", "finalize", "mail", "invite"];

// Nhịp chuyển màn (giây). lockMs: bỏ qua mọi lăn/vuốt trong khoảng này để không nhảy nhiều màn một lúc
export const LIFT_TIMING = {
  exit: 0.32,
  enter: 0.42,
  enterDelay: 0.16,
  stagger: 0.03,
  exitDelayMax: 0.06, // mảng cuối phải rời đi trước khi màn mới trồi vào
  lockMs: 420,
  idleMs: 120,
  reduced: 0.2,
};

export const LIFT_EASE = { exit: [0.55, 0, 0.8, 0.2], enter: [0.16, 1, 0.3, 1] };
export const LIFT_TRAVEL = { exitVh: 1.25, enterPx: 56, tiltDeg: 3.5 };

// Trackpad bắn nhiều sự kiện nhỏ nên cộng dồn deltaY tới ngưỡng mới tính một nhịp
export const WHEEL_STEP_PX = 40;
export const SWIPE_STEP_PX = 50;
