import { motion } from 'motion/react';
import { Plus, Minus, Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface CartViewProps {
  onBack: () => void;
  onContinue: () => void;
}

export function CartView({ onBack, onContinue }: CartViewProps) {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-4 border-b border-white/10">
        <button onClick={onBack} className="text-white p-2 hover:bg-white/10 rounded-lg">
          <ArrowLeft size={20} />
        </button>
        <h2
          className="text-white uppercase tracking-wider"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.5rem' }}
        >
          Mi Carrito
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-white/50" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Tu carrito está vacío
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {cartItems.map(item => (
              <motion.div
                key={item.cartKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#1a1a1a] rounded-lg p-3 flex gap-3"
              >
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />

                <div className="flex-1">
                  <h3
                    className="text-white text-sm mb-1 uppercase"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
                  >
                    {item.name}
                  </h3>

                  {item.size && (
                    <span
                      className="inline-block px-1.5 py-px rounded text-white/55 uppercase mb-1.5"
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

                  <p className="text-white/90 mb-2" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                        className="bg-white/10 text-white p-1 rounded"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-white min-w-[30px] text-center" style={{ fontFamily: 'Roboto, sans-serif' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                        className="bg-white/10 text-white p-1 rounded"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartKey)}
                      className="text-red-500 p-1 hover:bg-white/10 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-white/10 p-4 bg-[#1a1a1a] space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-white uppercase" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
            Total:
          </span>
          <span className="text-white text-2xl" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>
            ${getTotalPrice().toFixed(2)}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          disabled={cartItems.length === 0}
          className="w-full bg-[#FF0000] text-white py-4 rounded-lg disabled:opacity-50 uppercase tracking-wider"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
        >
          Continuar
        </motion.button>
      </div>
    </div>
  );
}
