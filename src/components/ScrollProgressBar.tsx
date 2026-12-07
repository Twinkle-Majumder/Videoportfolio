import { motion, useScroll } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-[#D95D24] pointer-events-none"
    />
  );
}
