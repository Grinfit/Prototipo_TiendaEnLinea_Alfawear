import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle } from 'lucide-react';

interface ToastProps {
  isVisible: boolean;
  message: string;
}

export function Toast({ isVisible, message }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-[#FF0000] text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3"
        >
          <CheckCircle size={24} />
          <span
            className="uppercase tracking-wide"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
