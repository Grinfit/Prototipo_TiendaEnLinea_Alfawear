import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X, Home, Grid3x3, MessageCircle, User, LogOut,
  Tag, ChevronRight, Instagram
} from 'lucide-react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { LogoutModal } from './LogoutModal';
import { AccountModal } from './AccountModal';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function ShirtIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z" />
    </svg>
  );
}

function ShakerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h8l1 5H7L8 2z" />
      <rect x="6" y="7" width="12" height="13" rx="2" />
      <path d="M10 11h4M10 14h4" />
      <path d="M7 7h10" />
    </svg>
  );
}

function DumbbellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 5v14M18 5v14M4 8h4M16 8h4M4 16h4M16 16h4M8 11h8" />
    </svg>
  );
}

const mainItems = [
  { icon: Home, label: 'Inicio', href: '/', isRoute: true },
  { icon: Grid3x3, label: 'Catálogo', href: '/catalogo', isRoute: true },
];

const categoryItems = [
  { icon: ShirtIcon, label: 'Ropa Deportiva', href: '/catalogo?cat=ropa', isRoute: true },
  { icon: ShakerIcon, label: 'Suplementos Deportivos', href: '/catalogo?cat=suplementos', isRoute: true },
  { icon: DumbbellIcon, label: 'Accesorios Fitness', href: '/catalogo?cat=accesorios', isRoute: true },
  { icon: Tag, label: 'Promociones', href: '/catalogo?cat=promos', isRoute: true },
];

const socialItems = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.me/50373663177?text=Hola%20AlfaWear,%20estoy%20interesado%20en%20sus%20productos',
    isRoute: false,
    color: '#25D366'
  },
  {
    icon: Instagram,
    label: '@alfawear2026',
    href: 'https://instagram.com/alfawear2026',
    isRoute: false,
    color: '#E1306C'
  },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  const handleLogout = () => {
    logout();
    setShowLogoutModal(false);
    onClose();
  };

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
              className="fixed left-0 top-0 bottom-0 w-[300px] z-50 flex flex-col overflow-hidden"
              style={{ background: 'linear-gradient(180deg, #181818 0%, #111111 100%)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-6 bg-[#FF0000] rounded-full" />
                  <span
                    className="text-white uppercase tracking-[0.2em]"
                    style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.85rem' }}
                  >
                    Menú
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* User Profile */}
              {isAuthenticated && user && (
                <div className="px-5 py-4 border-b border-white/[0.07]">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #FF0000, #CC0000)' }}
                    >
                      <span
                        className="text-white"
                        style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.9rem' }}
                      >
                        {getInitials(user.name)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-white truncate"
                        style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.85rem', letterSpacing: '0.05em' }}
                      >
                        {user.name}
                      </p>
                      <p
                        className="text-white/40 truncate"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.75rem' }}
                      >
                        {user.email}
                      </p>
                    </div>
                    <User size={16} className="text-white/30 flex-shrink-0" />
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto">
                {/* Main Navigation */}
                <nav className="px-3 pt-4 pb-2">
                  {mainItems.map((item, i) => (
                    <Link
                      key={i}
                      to={item.href}
                      onClick={onClose}
                      className="group flex items-center gap-3 px-3 py-3 rounded-xl mb-1 transition-all hover:bg-[#FF0000]/10"
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.06] group-hover:bg-[#FF0000]/20 transition-colors">
                        <item.icon size={17} className="text-white/70 group-hover:text-[#FF0000] transition-colors" />
                      </div>
                      <span
                        className="flex-1 text-white/80 group-hover:text-white uppercase tracking-wide transition-colors"
                        style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.82rem' }}
                      >
                        {item.label}
                      </span>
                      <ChevronRight size={14} className="text-white/20 group-hover:text-[#FF0000]/60 transition-colors" />
                    </Link>
                  ))}
                </nav>

                {/* Separator */}
                <div className="mx-5 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-white/[0.06]" />
                    <span
                      className="text-white/25 uppercase tracking-widest"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.6rem' }}
                    >
                      Categorías
                    </span>
                    <div className="flex-1 h-px bg-white/[0.06]" />
                  </div>
                </div>

                {/* Categories */}
                <nav className="px-3 pb-2">
                  {categoryItems.map((item, i) => {
                    const IconComp = item.icon;
                    return (
                      <Link
                        key={i}
                        to={item.href}
                        onClick={onClose}
                        className="group flex items-center gap-3 px-3 py-3 rounded-xl mb-1 transition-all hover:bg-[#FF0000]/10"
                      >
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.06] group-hover:bg-[#FF0000]/20 transition-colors text-white/60 group-hover:text-[#FF0000]">
                          <IconComp />
                        </div>
                        <span
                          className="flex-1 text-white/70 group-hover:text-white uppercase tracking-wide transition-colors"
                          style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: '0.82rem' }}
                        >
                          {item.label}
                        </span>
                        <ChevronRight size={14} className="text-white/20 group-hover:text-[#FF0000]/60 transition-colors" />
                      </Link>
                    );
                  })}
                </nav>

                {/* Separator */}
                <div className="mx-5 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-white/[0.06]" />
                    <span
                      className="text-white/25 uppercase tracking-widest"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.6rem' }}
                    >
                      Contacto
                    </span>
                    <div className="flex-1 h-px bg-white/[0.06]" />
                  </div>
                </div>

                {/* Social Links */}
                <nav className="px-3 pb-4">
                  {socialItems.map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="group flex items-center gap-3 px-3 py-3 rounded-xl mb-1 transition-all hover:bg-white/[0.06]"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                        style={{ background: `${item.color}20` }}
                      >
                        <item.icon size={17} style={{ color: item.color }} />
                      </div>
                      <span
                        className="flex-1 text-white/70 group-hover:text-white uppercase tracking-wide transition-colors"
                        style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: '0.82rem' }}
                      >
                        {item.label}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Bottom Actions */}
              <div className="px-3 py-3 border-t border-white/[0.07] space-y-1">
                <button onClick={() => setShowAccountModal(true)} className="group w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all hover:bg-white/[0.06]">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.06] group-hover:bg-white/10 transition-colors">
                    <User size={17} className="text-white/60" />
                  </div>
                  <span
                    className="flex-1 text-left text-white/70 group-hover:text-white uppercase tracking-wide transition-colors"
                    style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: '0.82rem' }}
                  >
                    Mi Cuenta
                  </span>
                </button>

                {isAuthenticated && (
                  <button
                    onClick={() => setShowLogoutModal(true)}
                    className="group w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all hover:bg-[#FF0000]/10"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#FF0000]/10 group-hover:bg-[#FF0000]/20 transition-colors">
                      <LogOut size={17} className="text-[#FF0000]" />
                    </div>
                    <span
                      className="text-[#FF0000] uppercase tracking-wide"
                      style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.82rem' }}
                    >
                      Cerrar Sesión
                    </span>
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AccountModal
        isOpen={showAccountModal}
        onClose={() => setShowAccountModal(false)}
        onLogout={() => { setShowAccountModal(false); handleLogout(); }}
        userName={user?.name ?? ''}
        userEmail={user?.email ?? ''}
      />

      <LogoutModal
        isOpen={showLogoutModal}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutModal(false)}
      />
    </>
  );
}
