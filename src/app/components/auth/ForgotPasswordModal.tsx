import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Lock } from 'lucide-react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WA_LINK =
  'https://wa.me/50373663177?text=Hola%20AlfaWear%2C%20necesito%20ayuda%20para%20recuperar%20mi%20contrase%C3%B1a';

export function ForgotPasswordModal({ isOpen, onClose }: ForgotPasswordModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 z-[80] backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', duration: 0.4, bounce: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[80] w-full max-w-sm px-4"
          >
            <div
              className="rounded-2xl p-6 shadow-2xl"
              style={{
                background: 'rgba(20,20,20,0.97)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.10)',
              }}
            >
              {/* Close */}
              <div className="flex justify-end mb-1">
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white/35 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Icon */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: 'spring', duration: 0.5 }}
                className="flex justify-center mb-5"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'rgba(255,0,0,0.10)',
                    border: '1px solid rgba(255,0,0,0.22)',
                    color: '#FF0000',
                  }}
                >
                  <Lock size={30} strokeWidth={1.6} />
                </div>
              </motion.div>

              {/* Title */}
              <h2
                className="text-white text-center uppercase mb-1"
                style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.15rem', letterSpacing: '0.04em' }}
              >
                Recuperar Contraseña
              </h2>

              {/* Divider */}
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(255,0,0,0.5)' }} />
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
              </div>

              {/* Body */}
              <p
                className="text-center leading-relaxed mb-7"
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '0.85rem',
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.55)',
                }}
              >
                La recuperación de acceso se realiza a través de nuestro equipo de soporte.{' '}
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>Escríbenos por WhatsApp</span>{' '}
                y te ayudaremos a recuperar tu cuenta en minutos.
              </p>

              {/* Actions */}
              <div className="space-y-2.5">
                <motion.a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-white uppercase tracking-wider"
                  style={{
                    background: '#25D366',
                    fontFamily: 'Archivo Black, sans-serif',
                    fontSize: '0.78rem',
                    display: 'flex',
                    textDecoration: 'none',
                  }}
                >
                  <MessageCircle size={17} />
                  Contactar por WhatsApp
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={onClose}
                  className="w-full py-3 rounded-xl uppercase tracking-wider transition-colors"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    fontFamily: 'Roboto, sans-serif',
                    fontWeight: 600,
                    fontSize: '0.73rem',
                    color: 'rgba(255,255,255,0.50)',
                  }}
                >
                  Volver al inicio de sesión
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
