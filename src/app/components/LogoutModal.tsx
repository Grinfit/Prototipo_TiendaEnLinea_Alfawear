import { motion, AnimatePresence } from 'motion/react';
import { LogOut } from 'lucide-react';

interface LogoutModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function LogoutModal({ isOpen, onConfirm, onCancel }: LogoutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-black/70 z-[70] backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-sm mx-4"
          >
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/10 shadow-2xl">
              <div className="flex justify-center mb-4">
                <div className="bg-[#FF0000]/20 p-4 rounded-full">
                  <LogOut size={32} className="text-[#FF0000]" />
                </div>
              </div>

              <h2
                className="text-white text-center mb-2 uppercase tracking-wide"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.25rem' }}
              >
                ¿Estás seguro?
              </h2>

              <p
                className="text-white/70 text-center mb-6"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                ¿Deseas cerrar sesión y salir de tu cuenta?
              </p>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onConfirm}
                  className="w-full bg-[#FF0000] text-white py-3 rounded-lg uppercase tracking-wider"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
                >
                  Sí, cerrar sesión
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onCancel}
                  className="w-full bg-white/10 text-white py-3 rounded-lg uppercase tracking-wide border border-white/20"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
                >
                  No, continuar navegando
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
