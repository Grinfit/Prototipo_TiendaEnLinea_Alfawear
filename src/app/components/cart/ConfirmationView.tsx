import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface ConfirmationViewProps {
  onClose: () => void;
  totalPaid: number;
  shippingCost: number;
}

export function ConfirmationView({ onClose, totalPaid, shippingCost }: ConfirmationViewProps) {
  const { clearCart, getTotalPrice } = useCart();
  const orderNumber = Math.floor(Math.random() * 900000) + 100000;
  const subtotal = getTotalPrice();

  const handleClose = () => {
    clearCart();
    onClose();
  };

  return (
    <div className="flex flex-col h-full items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="text-center"
      >
        <div className="bg-[#FF0000] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={60} className="text-white" />
        </div>

        <h2
          className="text-white mb-3 uppercase tracking-wider"
          style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '2rem' }}
        >
          ¡Pago Exitoso!
        </h2>

        <p
          className="text-white/80 mb-6"
          style={{ fontFamily: 'Roboto, sans-serif', fontSize: '1rem' }}
        >
          Tu pedido ha sido procesado correctamente
        </p>

        <div className="bg-[#1a1a1a] rounded-lg p-6 mb-6">
          <div className="space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-white/60" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Número de orden:
              </span>
              <span className="text-white" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
                #{orderNumber}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Productos:
              </span>
              <span className="text-white/80" style={{ fontFamily: 'Roboto, sans-serif' }}>
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/60" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Envío:
              </span>
              <span className="text-white/80" style={{ fontFamily: 'Roboto, sans-serif' }}>
                {shippingCost === 0 ? 'Gratis' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10">
              <span className="text-white" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
                Total pagado:
              </span>
              <span className="text-white text-lg" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>
                ${totalPaid.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10">
              <span className="text-white/60" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Estado:
              </span>
              <span className="text-green-400" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
                Confirmado
              </span>
            </div>
          </div>
        </div>

        <p
          className="text-white/70 text-sm mb-8"
          style={{ fontFamily: 'Roboto, sans-serif' }}
        >
          Recibirás un correo con los detalles de tu pedido
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleClose}
          className="w-full bg-[#FF0000] text-white py-4 rounded-lg uppercase tracking-wider"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
        >
          Volver al Inicio
        </motion.button>
      </motion.div>
    </div>
  );
}
