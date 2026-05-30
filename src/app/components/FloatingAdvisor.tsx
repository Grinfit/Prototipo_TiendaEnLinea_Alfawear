import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, ChevronRight } from 'lucide-react';

export function FloatingAdvisor() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3">

      {/* Popup card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="rounded-2xl overflow-hidden"
            style={{
              background: '#1A1A1A',
              border: '1px solid rgba(255,255,255,0.1)',
              width: '240px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ background: 'rgba(37,211,102,0.12)', borderBottom: '1px solid rgba(37,211,102,0.15)' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span
                  className="text-white"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.78rem' }}
                >
                  Asesor en línea
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/40 hover:text-white transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            {/* Body */}
            <div className="px-4 py-3">
              <p
                className="text-white/80 mb-3"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.8rem', lineHeight: 1.55 }}
              >
                👋 ¿Necesitas ayuda con un producto?
              </p>
              <p
                className="text-white/45 mb-4"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.73rem', lineHeight: 1.5 }}
              >
                Nuestro equipo está listo para orientarte con suplementos, ropa o accesorios.
              </p>

              <a
                href="https://wa.me/50373663177?text=Hola%20AlfaWear%2C%20necesito%20asesor%C3%ADa%20sobre%20un%20producto"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-white transition-all hover:scale-[1.02]"
                style={{ background: '#25D366', fontFamily: 'Archivo Black, sans-serif', fontSize: '0.73rem', letterSpacing: '0.03em' }}
              >
                <span>Chatear por WhatsApp</span>
                <ChevronRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: open ? '#1A1A1A' : '#25D366',
          border: open ? '1px solid rgba(255,255,255,0.15)' : 'none',
          boxShadow: open
            ? '0 4px 20px rgba(0,0,0,0.5)'
            : '0 4px 20px rgba(37,211,102,0.45), 0 0 0 0 rgba(37,211,102,0.3)',
        }}
        aria-label="Contactar asesor"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <X size={22} color="#fff" />
            </motion.span>
          ) : (
            <motion.span key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <MessageCircle size={24} color="#fff" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Online indicator */}
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#121212]" />
        )}
      </motion.button>
    </div>
  );
}
