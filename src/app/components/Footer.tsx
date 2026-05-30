import { useState } from 'react';
import { Link } from 'react-router';
import { Instagram, Music, MessageCircle, Mail, ChevronRight, Shield, FileText, HelpCircle } from 'lucide-react';
import { InfoModal, type InfoType } from './InfoModal';

export function Footer() {
  const [infoModal, setInfoModal] = useState<InfoType | null>(null);

  return (
    <>
      <footer className="bg-[#0D0D0D]" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Brand + Social */}
        <div
          className="flex items-center justify-between px-5 py-6"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1 h-5 rounded-full bg-[#FF0000]" />
              <span
                className="text-white uppercase"
                style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.1rem', letterSpacing: '0.08em' }}
              >
                ALFA<span style={{ color: '#FF0000' }}>WEAR</span>
              </span>
            </div>
            <p
              className="text-white/35 pl-3 mt-0.5"
              style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.75rem' }}
            >
              Tu tienda fitness de confianza · El Salvador
            </p>
          </div>

          {/* Social icons */}
          <div className="flex gap-2">
            <a
              href="https://instagram.com/alfawear2026"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(225,48,108,0.1)', border: '1px solid rgba(225,48,108,0.18)' }}
              aria-label="Instagram"
            >
              <Instagram size={16} style={{ color: '#E1306C' }} />
            </a>
            <a
              href="https://wa.me/50373663177"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.18)' }}
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} style={{ color: '#25D366' }} />
            </a>
            <a
              href="https://www.tiktok.com/@alfawear2026"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              aria-label="TikTok"
            >
              <Music size={16} className="text-white/60" />
            </a>
          </div>
        </div>

        {/* Links + Contact */}
        <div
          className="grid grid-cols-2 gap-4 px-5 py-5"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          {/* Navigation */}
          <div>
            <p
              className="text-white/40 uppercase tracking-widest mb-3"
              style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.58rem' }}
            >
              Tienda
            </p>
            {[
              ['Inicio', '/'],
              ['Catálogo', '/catalogo'],
              ['Ropa', '/catalogo?cat=ropa'],
              ['Suplementos', '/catalogo?cat=suplementos'],
              ['Accesorios', '/catalogo?cat=accesorios'],
              ['Promociones', '/catalogo?cat=promos'],
            ].map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="flex items-center gap-1 text-white/35 hover:text-white transition-colors mb-1.5 group"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.77rem' }}
              >
                <ChevronRight size={10} className="text-[#FF0000]/40 group-hover:text-[#FF0000] transition-colors" />
                {label}
              </Link>
            ))}
          </div>

          {/* Info + Contact */}
          <div>
            <p
              className="text-white/40 uppercase tracking-widest mb-3"
              style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.58rem' }}
            >
              Info
            </p>
            {([
              [HelpCircle, 'FAQ', 'faq'],
              [Shield, 'Privacidad', 'privacy'],
              [FileText, 'Términos', 'terms'],
              [Shield, 'Envíos', 'shipping'],
            ] as const).map(([Icon, label, type]) => (
              <button
                key={label}
                onClick={() => setInfoModal(type)}
                className="flex items-center gap-1.5 text-white/35 hover:text-white transition-colors mb-1.5 group w-full text-left"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.77rem' }}
              >
                <Icon size={11} className="text-white/20 group-hover:text-[#FF0000] transition-colors flex-shrink-0" />
                {label}
              </button>
            ))}

            {/* Quick contact */}
            <div className="mt-4 space-y-2">
              <a
                href="https://wa.me/50373663177?text=Hola%20AlfaWear"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-white/35 hover:text-white transition-colors"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.77rem' }}
              >
                <MessageCircle size={11} style={{ color: '#25D366' }} />
                +503 7366 3177
              </a>
              <div className="flex items-center gap-1.5 text-white/35" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.77rem' }}>
                <Mail size={11} style={{ color: '#FF0000' }} />
                contacto@alfawear.com
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex items-center justify-between px-5 py-4">
          <p
            className="text-white/20"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.65rem' }}
          >
            © 2026 AlfaWear · El Salvador
          </p>
          <div className="flex items-center gap-1">
            <Shield size={10} className="text-[#FF0000]/40" />
            <span className="text-white/20" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.6rem' }}>SSL Seguro</span>
          </div>
        </div>
      </footer>

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </>
  );
}
