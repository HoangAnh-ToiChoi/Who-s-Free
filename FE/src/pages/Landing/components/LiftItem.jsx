import { motion } from "framer-motion";
import { useLiftVariants } from "../hooks/useLift";

/** Một mảng bay cùng màn. Phần nào của màn không bọc trong LiftItem sẽ đứng yên và đè lên màn kế tiếp. */
function LiftItem({ order = 0, as = "div", children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag variants={useLiftVariants(order)} {...rest}>
      {children}
    </Tag>
  );
}

export default LiftItem;
