import { motion } from 'motion/react';
import { Plus, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { allProducts } from '../../data/products';

const promos = allProducts.filter(p => p.promo && p.originalPrice);

interface PromoSectionProps {
  onAddToCart: () => void;
}

export function PromoSection({ onAddToCart }: PromoSectionProps) {
  const { addToCart } = useCart();

  const handleAdd = (p: typeof promos[0]) => {
    addToCart({ id: p.id, name: p.name, price: p.price, image: p.image });
    onAddToCart();
  };

  return (
    <section className="px-4 py-12 bg-[#111111]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-1 h-7 rounded-full bg-[#FF6B00]" />
          <h2
            className="text-white uppercase"
            style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.25rem', letterSpacing: '0.05em' }}
          >
            Promociones
          </h2>
        </div>
        <div
          className="flex items-center gap-2 mt-3 px-3 py-2 rounded-xl"
          style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}
        >
          <Zap size={14} style={{ color: '#FF6B00' }} />
          <span
            className="text-white/70"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.75rem' }}
          >
            Ofertas por tiempo limitado · Hasta <span style={{ color: '#FF6B00' }}>-40% OFF</span>
          </span>
        </div>
      </motion.div>

      {/* Products */}
      <div className="grid grid-cols-3 gap-2.5">
        {promos.map((p, i) => {
          const discount = Math.round((1 - p.price / p.originalPrice!) * 100);

          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.32, delay: i * 0.07 }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="relative flex flex-col rounded-xl overflow-hidden"
              style={{ background: '#1C1C1C', border: '1px solid rgba(255,107,0,0.15)', boxShadow: '0 4px 16px rgba(0,0,0,0.35)' }}
            >
              {/* Discount badge */}
              <div
                className="absolute top-2 left-2 z-10 px-1.5 py-0.5 rounded text-white"
                style={{ background: '#FF6B00', fontFamily: 'Archivo Black, sans-serif', fontSize: '0.52rem', letterSpacing: '0.06em' }}
              >
                -{discount}%
              </div>

              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden bg-[#242424]">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
              </div>

              {/* Info */}
              <div className="p-2 flex flex-col gap-1">
                <p
                  className="text-white leading-tight line-clamp-2"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.63rem', letterSpacing: '0.02em' }}
                >
                  {p.name}
                </p>

                {/* Prices */}
                <div className="flex flex-col">
                  <span
                    className="text-white/35 line-through"
                    style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.62rem' }}
                  >
                    ${p.originalPrice!.toFixed(2)}
                  </span>
                  <span
                    style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#FF6B00' }}
                  >
                    ${p.price.toFixed(2)}
                  </span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => handleAdd(p)}
                  className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg text-white"
                  style={{ background: 'rgba(255,107,0,0.9)', fontFamily: 'Archivo Black, sans-serif', fontSize: '0.6rem', letterSpacing: '0.05em' }}
                >
                  <Plus size={11} />
                  AGREGAR
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
