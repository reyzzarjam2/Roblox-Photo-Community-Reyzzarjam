import { motion } from "motion/react";

export default function Page({ className = "", children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex-1 ${className}`}
    >
      {children}
    </motion.main>
  );
}