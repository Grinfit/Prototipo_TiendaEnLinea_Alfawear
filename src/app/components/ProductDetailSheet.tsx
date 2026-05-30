import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { badgeColor, getProductSizes, type Product } from '../data/products';

interface Props {
  product: Product | null;
  onClose: () => void;
  onAdded: () => void;
}

interface SizeModalProps {
  sizes: string[];
  onConfirm: (size: string) => void;
  onCancel: () => void;
}

function SizeModal({ sizes, onConfirm, onCancel }: SizeModalProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <>
      {/* Modal backdrop */}
      <motion.div
        key="size-modal-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-[60]"
        style={{ background: 'rgba(0,0,0,0.55)' }}
        onClick={onCancel}
      />

      {/* Modal card */}
      <motion.div
        key="size-modal-card"
        initial={{ opacity: 0, scale: 0.88, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 24 }}
        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
        className="fixed z-[61] left-5 right-5"
        style={{
          bottom: '14%',
          background: '#1C1C1C',
          borderRadius: '22px',
          border: '1px solid rgba(255,255,255,0.09)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
          padding: '22px 20px 20px',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-[3px] h-5 rounded-full bg-[#FF0000]" />
            <span
              className="text-white uppercase"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.82rem', letterSpacing: '0.07em' }}
            >
              Selecciona una talla
            </span>
          </div>
          <button
            onClick={onCancel}
            className="w-7 h-7 flex items-center justify-center rounded-full"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            <X size={14} color="rgba(255,255,255,0.45)" />
          </button>
        </div>

        {/* Size pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {sizes.map(size => {
            const active = selected === size;
            return (
              <motion.button
                key={size}
                whileTap={{ scale: 0.86 }}
                onClick={() => setSelected(size)}
                className="min-w-[52px] px-4 py-2.5 rounded-xl uppercase"
                style={{
                  fontFamily: 'Archivo Black, sans-serif',
                  fontSize: '0.78rem',
                  letterSpacing: '0.06em',
                  background: active ? '#00C896' : 'rgba(255,255,255,0.05)',
                  border: `1.5px solid ${active ? '#00C896' : 'rgba(255,255,255,0.1)'}`,
                  color: active ? '#fff' : 'rgba(255,255,255,0.5)',
                  boxShadow: active ? '0 0 14px rgba(0,200,150,0.35)' : 'none',
                  transition: 'background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s',
                }}
              >
                {size}
              </motion.button>
            );
          })}
        </div>

        {/* Confirm button */}
        <motion.button
          whileTap={{ scale: selected ? 0.97 : 1 }}
          onClick={() => selected && onConfirm(selected)}
          className="w-full py-3.5 rounded-2xl text-white uppercase flex items-center justify-center gap-2"
          style={{
            fontFamily: 'Archivo Black, sans-serif',
            fontSize: '0.82rem',
            letterSpacing: '0.08em',
            background: selected
              ? 'linear-gradient(135deg, #FF0000 0%, #CC0000 100%)'
              : 'rgba(255,255,255,0.06)',
            color: selected ? '#fff' : 'rgba(255,255,255,0.2)',
            border: `1px solid ${selected ? 'transparent' : 'rgba(255,255,255,0.07)'}`,
            boxShadow: selected ? '0 6px 24px rgba(255,0,0,0.3)' : 'none',
            transition: 'background 0.2s, box-shadow 0.2s, color 0.2s',
            cursor: selected ? 'pointer' : 'default',
          }}
        >
          <Check size={15} />
          Confirmar talla {selected ? `— ${selected}` : ''}
        </motion.button>
      </motion.div>
    </>
  );
}

export function ProductDetailSheet({ product, onClose, onAdded }: Props) {
  const { addToCart } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [added, setAdded] = useState(false);

  const sizes = product ? getProductSizes(product) : undefined;

  useEffect(() => {
    setShowModal(false);
    setAdded(false);
  }, [product?.id]);

  const handleAddClick = () => {
    if (!product) return;
    if (sizes) {
      setShowModal(true);
    } else {
      confirmAdd();
    }
  };

  const confirmAdd = (size?: string) => {
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
    });
    setShowModal(false);
    setAdded(true);
    setTimeout(() => {
      onAdded();
      onClose();
    }, 520);
  };

  const discount = product?.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Sheet backdrop */}
          <motion.div
            key="detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(2px)' }}
            onClick={() => { if (!showModal) onClose(); }}
          />

          {/* Sheet */}
          <motion.div
            key="detail-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 40 }}
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden"
            style={{
              background: '#161616',
              maxHeight: '92dvh',
              border: '1px solid rgba(255,255,255,0.06)',
              borderBottom: 'none',
            }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-0">
              <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            >
              <X size={16} color="rgba(255,255,255,0.55)" />
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(92dvh - 28px)', scrollbarWidth: 'none' }}>

              {/* Product image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1E1E1E]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, #161616 0%, transparent 60%)' }}
                />

                {/* Badges */}
                <div className="absolute top-3.5 left-3.5 flex gap-1.5">
                  {product.badge && (
                    <span
                      className="px-2 py-0.5 rounded-md text-white uppercase"
                      style={{
                        background: badgeColor[product.badge] ?? '#FF0000',
                        fontFamily: 'Archivo Black, sans-serif',
                        fontSize: '0.55rem',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {product.badge}
                    </span>
                  )}
                  {product.originalPrice && discount > 0 && (
                    <span
                      className="px-2 py-0.5 rounded-md text-white"
                      style={{
                        background: 'rgba(255,107,0,0.9)',
                        fontFamily: 'Archivo Black, sans-serif',
                        fontSize: '0.52rem',
                      }}
                    >
                      -{discount}%
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="px-5 pt-3 pb-10">

                {/* Name */}
                <h2
                  className="text-white uppercase leading-tight mb-2"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.15rem', letterSpacing: '0.03em' }}
                >
                  {product.name}
                </h2>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-7">
                  <span
                    className="text-white"
                    style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '1.5rem' }}
                  >
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span
                      className="text-white/30 line-through"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.9rem' }}
                    >
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Size hint (only for sized products, pre-selection) */}
                {sizes && (
                  <div
                    className="flex items-center gap-2 mb-6 px-3.5 py-2.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <span
                      className="text-white/35 flex-1"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.78rem' }}
                    >
                      Disponible en: {sizes.join(' · ')}
                    </span>
                  </div>
                )}

                <div className="h-px mb-6" style={{ background: 'rgba(255,255,255,0.06)' }} />

                {/* CTA */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddClick}
                  className="w-full py-4 rounded-2xl text-white uppercase flex items-center justify-center gap-2.5"
                  style={{
                    background: added
                      ? '#00C896'
                      : 'linear-gradient(135deg, #FF0000 0%, #CC0000 100%)',
                    fontFamily: 'Archivo Black, sans-serif',
                    fontSize: '0.85rem',
                    letterSpacing: '0.08em',
                    boxShadow: added
                      ? '0 0 24px rgba(0,200,150,0.4)'
                      : '0 0 24px rgba(255,0,0,0.25)',
                    transition: 'background 0.25s, box-shadow 0.25s',
                  }}
                >
                  <AnimatePresence mode="wait">
                    {added ? (
                      <motion.span
                        key="done"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-2.5"
                      >
                        <Check size={17} /> ¡Agregado al carrito!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2.5"
                      >
                        <Plus size={17} /> Agregar al Carrito
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Size selection modal */}
          <AnimatePresence>
            {showModal && sizes && (
              <SizeModal
                sizes={sizes}
                onConfirm={(size) => confirmAdd(size)}
                onCancel={() => setShowModal(false)}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
