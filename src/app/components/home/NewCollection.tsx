import { motion } from 'motion/react';
import { Plus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { allProducts, newCollectionIds, type Product } from '../../data/products';

const newItems = allProducts.filter(p => newCollectionIds.includes(p.id));

interface NewCollectionProps {
  onAdd: (product: Product) => void;
}

export function NewCollection({ onAdd }: NewCollectionProps) {
  const navigate = useNavigate();

  return (
    <section className="py-9 bg-[#0E0E0E]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="flex items-end justify-between px-5 mb-5"
      >
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-[3px] h-7 rounded-full bg-[#00C896]" />
            <h2
              className="text-white uppercase"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.25rem', letterSpacing: '0.04em' }}
            >
              Nueva Colección
            </h2>
          </div>
          <p
            className="text-white/30 pl-[14px]"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.75rem' }}
          >
            2026 · Recién llegados
          </p>
        </div>
        <button
          onClick={() => navigate('/catalogo?cat=todos')}
          className="flex items-center gap-1.5 text-white/30 hover:text-[#00C896] transition-colors pb-0.5"
          style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 600, fontSize: '0.7rem' }}
        >
          Ver todo <ArrowRight size={13} />
        </button>
      </motion.div>

      {/* Horizontal scroll */}
      <div
        className="flex gap-3.5 overflow-x-auto pb-1"
        style={{
          scrollbarWidth: 'none',
          scrollSnapType: 'x mandatory',
          paddingLeft: '20px',
          paddingRight: '20px',
        }}
      >
        {newItems.map((p, i) => {
          const discount = p.originalPrice
            ? Math.round((1 - p.price / p.originalPrice) * 100)
            : 0;

          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.28, delay: i * 0.06 }}
              className="relative flex flex-col rounded-2xl overflow-hidden flex-shrink-0"
              style={{
                minWidth: '225px',
                maxWidth: '225px',
                scrollSnapAlign: 'start',
                background: '#1C1C1C',
                border: '1px solid rgba(0,200,150,0.14)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
              }}
            >
              {/* NEW chip */}
              <div
                className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-md text-white uppercase"
                style={{
                  background: '#00C896',
                  fontFamily: 'Archivo Black, sans-serif',
                  fontSize: '0.52rem',
                  letterSpacing: '0.08em',
                }}
              >
                Nuevo
              </div>

              {p.originalPrice && discount > 0 && (
                <div
                  className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded-md text-white"
                  style={{
                    background: 'rgba(255,107,0,0.9)',
                    fontFamily: 'Archivo Black, sans-serif',
                    fontSize: '0.5rem',
                  }}
                >
                  -{discount}%
                </div>
              )}

              {/* Image — 4:5 portrait for apparel */}
              <div className="aspect-[4/5] overflow-hidden bg-[#242424]">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <div className="p-3 flex flex-col gap-2">
                <p
                  className="text-white leading-tight line-clamp-2"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.73rem', letterSpacing: '0.02em' }}
                >
                  {p.name}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span
                      className="text-white"
                      style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.95rem' }}
                    >
                      ${p.price.toFixed(2)}
                    </span>
                    {p.originalPrice && (
                      <span
                        className="text-white/30 line-through leading-none"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.62rem' }}
                      >
                        ${p.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.82 }}
                    onClick={() => onAdd(p)}
                    className="w-8 h-8 flex items-center justify-center rounded-xl flex-shrink-0"
                    style={{ background: '#00C896' }}
                  >
                    <Plus size={14} color="#fff" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
