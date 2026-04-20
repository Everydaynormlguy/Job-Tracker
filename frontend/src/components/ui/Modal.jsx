import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./Button.jsx";

export const Modal = ({ title, open, onClose, children }) => (
  <AnimatePresence>
    {open ? (
      <motion.div
        className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="glass-panel max-h-[90vh] w-full max-w-2xl overflow-auto rounded-lg p-5"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button variant="ghost" className="h-10 w-10 p-0" onClick={onClose} aria-label="Close">
              <X size={18} />
            </Button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);
