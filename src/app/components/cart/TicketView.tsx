import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface TicketViewProps {
  onBack: () => void;
  onContinue: () => void;
}

export function TicketView({ onBack, onContinue }: TicketViewProps) {
  const { cartItems, getTotalPrice } = useCart();
  const subtotal = getTotalPrice();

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
          Resumen del Pedido
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="bg-[#1a1a1a] rounded-lg p-4 mb-4">
          <h3
            className="text-white mb-4 uppercase tracking-wide"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
          >
            Productos
          </h3>

          <div className="space-y-3">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-start text-sm">
                <div className="flex-1">
                  <p className="text-white" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {item.name}
                  </p>
                  <p className="text-white/60" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    Cantidad: {item.quantity}
                  </p>
                </div>
                <p className="text-white" style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500 }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-white/80">
              <span style={{ fontFamily: 'Roboto, sans-serif' }}>Subtotal:</span>
              <span style={{ fontFamily: 'Roboto, sans-serif' }}>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-white/60 text-sm">
              <span style={{ fontFamily: 'Roboto, sans-serif' }}>Envío:</span>
              <span style={{ fontFamily: 'Roboto, sans-serif' }}>Se calculará en el siguiente paso</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 p-4 bg-[#1a1a1a] space-y-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          className="w-full bg-[#FF0000] text-white py-4 rounded-lg uppercase tracking-wider"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
        >
          Proceder al Pago
        </motion.button>

        <button
          onClick={onBack}
          className="w-full bg-white/10 text-white py-3 rounded-lg uppercase tracking-wide"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
        >
          Volver y Editar
        </button>
      </div>
    </div>
  );
}
