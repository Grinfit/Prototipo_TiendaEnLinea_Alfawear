import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import { allProducts, badgeColor, featuredIds, type Product } from '../../data/products';

const featured = featuredIds
  .map(id => allProducts.find(p => p.id === id))
  .filter((p): p is Product => Boolean(p));

interface FeaturedProductsProps {
  onAdd: (product: Product) => void;
}

export function FeaturedProducts({ onAdd }: FeaturedProductsProps) {
  const navigate = useNavigate();

  return (
    <section id="productos" className="px-4 py-8 bg-[#111111]">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between mb-5"
      >
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-[3px] h-6 rounded-full bg-[#FF0000]" />
            <h2
              className="text-white uppercase"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.15rem', letterSpacing: '0.05em' }}
            >
              Más Vendidos
            </h2>
          </div>
          <p
            className="text-white/30 pl-3.5"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.72rem' }}
          >
            Los favoritos de nuestros atletas
          </p>
        </div>
        <button
          onClick={() => navigate('/catalogo')}
          className="text-white/25 hover:text-[#FF0000] transition-colors uppercase tracking-wider"
          style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 600, fontSize: '0.65rem' }}
        >
          Ver todo →
        </button>
      </motion.div>

      {/* 3 × 2 grid */}
      <div className="grid grid-cols-3 gap-2.5">
        {featured.map((p, i) => {
          const discount = p.originalPrice
            ? Math.round((1 - p.price / p.originalPrice) * 100)
            : 0;

          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.93 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.24, delay: i * 0.055 }}
              className="relative flex flex-col rounded-2xl overflow-hidden"
              style={{
                background: '#1C1C1C',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 4px 18px rgba(0,0,0,0.55)',
              }}
            >
              {/* Badge */}
              {p.badge && !p.promo && (
                <div
                  className="absolute top-2 left-2 z-10 px-1.5 py-px rounded-md text-white"
                  style={{
                    background: badgeColor[p.badge]!,
                    fontFamily: 'Archivo Black, sans-serif',
                    fontSize: '0.44rem',
                    letterSpacing: '0.07em',
                  }}
                >
                  {p.badge}
                </div>
              )}

              {/* Discount chip */}
              {p.promo && discount > 0 && (
                <div
                  className="absolute top-2 right-2 z-10 px-1.5 py-px rounded-md text-white"
                  style={{
                    background: '#FF6B00',
                    fontFamily: 'Archivo Black, sans-serif',
                    fontSize: '0.44rem',
                    letterSpacing: '0.04em',
                  }}
                >
                  -{discount}%
                </div>
              )}

              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden bg-[#242424]">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <div className="p-2 flex flex-col gap-1.5">
                <p
                  className="text-white leading-tight line-clamp-2"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.6rem', letterSpacing: '0.02em' }}
                >
                  {p.name}
                </p>
                <div className="flex items-center justify-between gap-0.5">
                  <div className="flex flex-col leading-none">
                    <span
                      className="text-white"
                      style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.82rem' }}
                    >
                      ${p.price.toFixed(2)}
                    </span>
                    {p.originalPrice && (
                      <span
                        className="text-white/30 line-through"
                        style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.54rem' }}
                      >
                        ${p.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.78 }}
                    onClick={() => onAdd(p)}
                    className="w-6 h-6 flex items-center justify-center rounded-lg flex-shrink-0"
                    style={{ background: '#FF0000' }}
                  >
                    <Plus size={11} color="#fff" />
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
