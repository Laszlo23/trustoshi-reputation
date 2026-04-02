"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function OrdinalBurst({
  open,
  title,
  onClose,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="ordinal-burst-title"
            className="relative max-w-sm rounded-2xl border-2 border-[#ffd700]/50 bg-card p-8 text-center shadow-[0_0_60px_rgba(247,147,26,0.35)]"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              className="mx-auto mb-4 flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-bitcoin to-[#ffd700] text-3xl font-bold text-black"
              animate={{ boxShadow: ["0 0 20px #f7931a", "0 0 48px #ffd700", "0 0 20px #f7931a"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ₿
            </motion.div>
            <p id="ordinal-burst-title" className="font-heading text-lg font-bold text-gradient-btc">
              Ordinal path unlocked
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{title}</p>
            <p className="mt-3 text-xs text-bitcoin">Bitcoin inscription queues next — proof is forever.</p>
            <Button className="mt-6 w-full bg-bitcoin text-primary-foreground" onClick={onClose}>
              Continue
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
