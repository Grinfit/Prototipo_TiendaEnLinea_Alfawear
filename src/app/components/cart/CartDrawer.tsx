import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, ChevronRight, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface CartDrawerProps {
  onContinue: () => void;
  onClose: () => void;
}

interface CartItem {
  cartKey: string;
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

function CartItemRow({
  item,
  onUpdate,
  onRemove,
  isLast,
}: {
  item: CartItem;
  onUpdate: (cartKey: string, qty: number) => void;
  onRemove: (cartKey: string) => void;
  isLast: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      className="flex gap-3.5 py-4"
      style={isLast ? undefined : { borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#1E1E1E]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
        {/* Name + delete */}
        <div className="flex items-start justify-between gap-2">
          <p
            className="text-white leading-snug line-clamp-2 flex-1"
            style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.72rem', letterSpacing: '0.02em' }}
          >
            {item.name}
          </p>
          <button
            onClick={() => onRemove(item.cartKey)}
            className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <Trash2 size={13} />
          </button>
        </div>

        {/* Size badge */}
        {item.size && (
          <span
            className="self-start px-1.5 py-px rounded text-white/55 uppercase mb-1"
            style={{
              background: 'rgba(0,200,150,0.12)',
              border: '1px solid rgba(0,200,150,0.2)',
              fontFamily: 'Archivo Black, sans-serif',
              fontSize: '0.52rem',
              letterSpacing: '0.07em',
            }}
          >
            Talla {item.size}
          </span>
        )}

        {/* Price + qty */}
        <div className="flex items-center justify-between mt-1.5">
          <span
            className="text-white"
            style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.95rem' }}
          >
            ${(item.price * item.quantity).toFixed(2)}
          </span>

          {/* Qty pill */}
          <div
            className="flex items-center rounded-lg overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.09)' }}
          >
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => onUpdate(item.cartKey, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <Minus size={10} />
            </motion.button>
            <span
              className="text-white min-w-[22px] text-center"
              style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 600, fontSize: '0.8rem' }}
            >
              {item.quantity}
            </span>
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => onUpdate(item.cartKey, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <Plus size={10} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <ShoppingBag size={36} className="text-white/15" />
        </div>
        <h3
          className="text-white uppercase mb-2.5"
          style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1rem', letterSpacing: '0.06em' }}
        >
          Carrito vacío
        </h3>
        <p
          className="text-white/30 mb-9 leading-relaxed"
          style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.82rem', lineHeight: 1.65 }}
        >
          Explorá el catálogo y agregá los productos que más te gusten.
        </p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onClose}
          className="inline-flex items-center gap-2 px-8 py-3.5 text-white uppercase rounded-xl"
          style={{
            background: '#FF0000',
            fontFamily: 'Archivo Black, sans-serif',
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
          }}
        >
          Explorar Catálogo
          <ChevronRight size={15} />
        </motion.button>
      </motion.div>
    </div>
  );
}

export function CartDrawer({ onContinue, onClose }: CartDrawerProps) {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, getTotalItems } = useCart();

  const subtotal = getTotalPrice();
  const isEmpty = cartItems.length === 0;
  const count = getTotalItems();

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 flex-shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-[3px] h-7 rounded-full bg-[#FF0000]" />
          <div>
            <h2
              className="text-white uppercase leading-none"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1rem', letterSpacing: '0.06em' }}
            >
              Mi Carrito
            </h2>
            <p
              className="text-white/25 mt-0.5"
              style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.67rem', letterSpacing: '0.02em' }}
            >
              {isEmpty ? 'Vacío' : `${count} ${count === 1 ? 'producto' : 'productos'}`}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-white/30 hover:text-white hover:bg-white/08 transition-all"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <X size={17} />
        </button>
      </div>

      {/* Content */}
      {isEmpty ? (
        <EmptyState onClose={onClose} />
      ) : (
        <>
          {/* Item list */}
          <div
            className="flex-1 overflow-y-auto px-5"
            style={{ scrollbarWidth: 'none' }}
          >
            <AnimatePresence initial={false}>
              {cartItems.map((item, idx) => (
                <CartItemRow
                  key={item.cartKey}
                  item={item}
                  onUpdate={updateQuantity}
                  onRemove={removeFromCart}
                  isLast={idx === cartItems.length - 1}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div
            className="flex-shrink-0 px-5 pt-4 pb-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)', background: '#0D0D0D' }}
          >
            {/* Subtotal row */}
            <div className="flex justify-between items-center mb-2">
              <span
                className="text-white/40"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.8rem' }}
              >
                Subtotal
              </span>
              <span
                className="text-white/70"
                style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 600, fontSize: '0.88rem' }}
              >
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {/* Shipping row */}
            <div className="flex justify-between items-center mb-4">
              <span
                className="text-white/40"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.8rem' }}
              >
                Envío
              </span>
              <span
                className="text-white/25"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.73rem' }}
              >
                Se calcula al pagar
              </span>
            </div>

            {/* Total */}
            <div
              className="flex justify-between items-baseline py-3.5 mb-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span
                className="text-white uppercase"
                style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.78rem', letterSpacing: '0.06em' }}
              >
                Total
              </span>
              <span
                className="text-white"
                style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.8rem', lineHeight: 1 }}
              >
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{
                scale: 1.02,
                boxShadow: '0 8px 32px rgba(255,0,0,0.4)',
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onContinue}
              className="w-full py-4 text-white uppercase rounded-xl flex items-center justify-center gap-2.5 mb-3"
              style={{
                background: 'linear-gradient(135deg, #FF0000 0%, #CC0000 100%)',
                fontFamily: 'Archivo Black, sans-serif',
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
              }}
            >
              Proceder al Checkout
              <ArrowRight size={16} />
            </motion.button>

            {/* Ghost link */}
            <button
              onClick={onClose}
              className="w-full py-2 flex items-center justify-center gap-1.5 text-white/30 hover:text-white/55 transition-colors"
              style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.77rem' }}
            >
              Seguir comprando
            </button>
          </div>
        </>
      )}
    </div>
  );
}
