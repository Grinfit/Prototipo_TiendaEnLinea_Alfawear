import { Menu, ShoppingCart } from 'lucide-react';
import newLogoImg from '../../imports/WhatsApp_Image_2026-04-24_at_11.17.16_AM.jpeg';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router';

interface HeaderProps {
  onMenuClick: () => void;
  onCartClick: () => void;
}

export function Header({ onMenuClick, onCartClick }: HeaderProps) {
  const { getTotalItems } = useCart();
  const itemCount = getTotalItems();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(18,18,18,0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="flex items-center justify-between px-3 h-14">

        {/* Left — hamburger */}
        <button
          onClick={onMenuClick}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/08 transition-all"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          aria-label="Menú"
        >
          <Menu size={20} />
        </button>

        {/* Center — logo + wordmark */}
        <Link to="/" className="flex items-center gap-2.5 absolute left-1/2 -translate-x-1/2">
          <div
            className="rounded-xl overflow-hidden flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.95)', padding: '3px 7px' }}
          >
            <img
              src={newLogoImg}
              alt="AlfaWear"
              className="h-7 w-auto object-contain block"
            />
          </div>
          <span
            className="text-white uppercase tracking-widest"
            style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.95rem', letterSpacing: '0.07em' }}
          >
            ALFA<span style={{ color: '#FF0000' }}>WEAR</span>
          </span>
        </Link>

        {/* Right — cart */}
        <button
          onClick={onCartClick}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/08 transition-all relative"
          style={{ background: 'rgba(255,255,255,0.05)' }}
          aria-label="Carrito"
        >
          <ShoppingCart size={20} />
          {itemCount > 0 && (
            <span
              className="absolute -top-1 -right-1 bg-[#FF0000] text-white flex items-center justify-center rounded-full"
              style={{
                width: '18px',
                height: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 800,
                fontSize: '0.58rem',
              }}
            >
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
