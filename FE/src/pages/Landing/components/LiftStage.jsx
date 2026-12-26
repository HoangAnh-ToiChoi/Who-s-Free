import { AnimatePresence, motion } from "framer-motion";

// Màn đang bay đi nằm trên màn mới và không nhận chuột, để nút của màn mới bấm được ngay
const SECTION_VARIANTS = {
  initial: { zIndex: 0 },
  center: { zIndex: 0, pointerEvents: "auto" },
  exit: { zIndex: 1, pointerEvents: "none", transition: { duration: 0 } },
};

function LiftStage({ id, label, Screen }) {
  return (
    <AnimatePresence initial={false}>
      <motion.section
        key={id}
        aria-label={label}
        variants={SECTION_VARIANTS}
        initial="initial"
        animate="center"
        exit="exit"
        className="absolute inset-0"
      >
        <Screen />
      </motion.section>
    </AnimatePresence>
  );
}

export default LiftStage;
