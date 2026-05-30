import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, User, LogOut, CheckCircle, Shield } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  userName: string;
  userEmail: string;
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function AccountModal({ isOpen, onClose, onLogout, userName, userEmail }: AccountModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-[70] backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', duration: 0.4, bounce: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-sm px-4"
          >
            <div
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.09)' }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-1 h-5 rounded-full bg-[#FF0000]" />
                  <span
                    className="text-white uppercase tracking-widest"
                    style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.78rem' }}
                  >
                    Mi Cuenta
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="px-5 py-6">
                {/* Avatar */}
                <div className="flex flex-col items-center mb-6">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, type: 'spring', duration: 0.5 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-3"
                    style={{
                      background: 'linear-gradient(135deg, #FF0000, #CC0000)',
                      boxShadow: '0 0 32px rgba(255,0,0,0.28)',
                    }}
                  >
                    <span
                      className="text-white"
                      style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.6rem' }}
                    >
                      {getInitials(userName)}
                    </span>
                  </motion.div>

                  <p
                    className="text-white uppercase tracking-wide"
                    style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.05rem' }}
                  >
                    {userName}
                  </p>
                  <p
                    className="text-white/40 mt-0.5"
                    style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.78rem' }}
                  >
                    {userEmail}
                  </p>
                </div>

                {/* Info card */}
                <div
                  className="rounded-xl p-4 mb-5 space-y-3"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={13} style={{ color: '#00C896' }} />
                      <span
                        className="text-white/45 uppercase tracking-wide"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
                      >
                        Estado
                      </span>
                    </div>
                    <span
                      className="uppercase tracking-wider"
                      style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.68rem', color: '#00C896' }}
                    >
                      Activo
                    </span>
                  </div>

                  <div className="h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User size={13} className="text-white/30" />
                      <span
                        className="text-white/45 uppercase tracking-wide"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
                      >
                        Tipo
                      </span>
                    </div>
                    <span
                      className="text-white/60 uppercase tracking-wider"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
                    >
                      Estándar
                    </span>
                  </div>

                  <div className="h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail size={13} className="text-white/30" />
                      <span
                        className="text-white/45 uppercase tracking-wide"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
                      >
                        Correo
                      </span>
                    </div>
                    <span
                      className="text-white/60 truncate max-w-[170px]"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.72rem' }}
                    >
                      {userEmail}
                    </span>
                  </div>

                  <div className="h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield size={13} className="text-white/30" />
                      <span
                        className="text-white/45 uppercase tracking-wide"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
                      >
                        Seguridad
                      </span>
                    </div>
                    <span
                      className="text-white/60 uppercase tracking-wider"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
                    >
                      Protegida
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onLogout}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white uppercase tracking-wider"
                    style={{ background: '#FF0000', fontFamily: 'Archivo Black, sans-serif', fontSize: '0.78rem' }}
                  >
                    <LogOut size={15} />
                    Cerrar Sesión
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={onClose}
                    className="w-full py-3 rounded-xl text-white/55 hover:text-white uppercase tracking-wider transition-colors"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      fontFamily: 'Roboto, sans-serif',
                      fontWeight: 600,
                      fontSize: '0.73rem',
                    }}
                  >
                    Volver
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
