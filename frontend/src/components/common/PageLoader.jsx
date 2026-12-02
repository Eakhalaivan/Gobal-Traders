import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Globe } from "lucide-react";

function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#091122] text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D6A84F]/40 bg-[#101C35] shadow-2xl shadow-[#D6A84F]/20">
              <Globe size={32} className="text-[#D6A84F]" />
              <motion.span
                initial={{ scale: 0.8, opacity: 0.7 }}
                animate={{ scale: 1.4, opacity: 0 }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl border border-[#D6A84F]"
              />
            </div>

            <div className="text-center">
              <p className="font-editorial text-2xl font-semibold tracking-wider text-white">
                GLOBAL<span className="text-[#D6A84F]">TRADE</span>
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.35em] text-slate-400">
                International Supply Chain
              </p>
            </div>

            <div className="mt-2 h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#244B80] via-[#D6A84F] to-[#E4C076]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PageLoader;
