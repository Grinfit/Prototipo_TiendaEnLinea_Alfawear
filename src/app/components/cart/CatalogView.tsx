import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { allProducts, badgeColor } from '../../data/products';

interface CatalogViewProps {
  onContinue: () => void;
}

export function CatalogView({ onContinue }: CatalogViewProps) {
  const { addToCart, getTotalItems } = useCart();

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-3 py-4" style={{ scrollbarWidth: 'none' }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-6 rounded-full bg-[#FF0000]" />
          <h2
            className="text-white uppercase"
            style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1rem', letterSpacing: '0.06em' }}
          >
            Selecciona productos
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {allProducts.map(product => {
            const discount = product.originalPrice
              ? Math.round((1 - product.price / product.originalPrice) * 100)
              : 0;

            return (
              <motion.div
                key={product.id}
                whileHover={{ y: -2 }}
                className="relative bg-[#1a1a1a] rounded-xl overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {product.badge && (
                  <div
                    className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded text-white"
                    style={{
                      background: badgeColor[product.badge] ?? '#FF0000',
                      fontFamily: 'Archivo Black, sans-serif',
                      fontSize: '0.5rem',
                      letterSpacing: '0.07em',
                    }}
                  >
                    {product.badge}
                  </div>
                )}
                {product.promo && discount > 0 && (
                  <div
                    className="absolute top-1.5 right-1.5 z-10 px-1.5 py-0.5 rounded text-white"
                    style={{
                      background: 'rgba(255,107,0,0.92)',
                      fontFamily: 'Archivo Black, sans-serif',
                      fontSize: '0.48rem',
                    }}
                  >
                    -{discount}%
                  </div>
                )}
                <div className="aspect-[3/4] overflow-hidden bg-[#242424]">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-2.5">
                  <h3
                    className="text-white text-xs mb-1.5 line-clamp-2 leading-tight"
                    style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.67rem', letterSpacing: '0.02em' }}
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex flex-col">
                      <span className="text-white" style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.8rem' }}>
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-white/30 line-through leading-none" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.6rem' }}>
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
                      className="bg-[#FF0000] text-white p-1.5 rounded-lg flex-shrink-0"
                    >
                      <Plus size={14} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-white/10 p-4 bg-[#1a1a1a]">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          disabled={getTotalItems() === 0}
          className="w-full bg-[#FF0000] text-white py-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
        >
          Ver Carrito ({getTotalItems()})
        </motion.button>
      </div>
    </div>
  );
}
