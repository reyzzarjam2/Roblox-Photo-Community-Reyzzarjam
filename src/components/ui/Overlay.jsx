import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Overlay({ open, onClose, align = "center", children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const end = align === "end";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          onClick={onClose}
          className={`fixed inset-0 z-[200] flex bg-scrim backdrop-blur-[6px] ${end ? "justify-end" : "items-center justify-center p-4"}`}
        >
          <motion.div
            initial={{ y: 4 }}
            animate={{ y: 0 }}
            exit={{ y: 4 }}
            transition={{ duration: 0.12 }}
            onClick={(e) => e.stopPropagation()}
            className={`pointer-events-none [&>*]:pointer-events-auto ${end ? "h-full" : "flex w-full justify-center"}`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}