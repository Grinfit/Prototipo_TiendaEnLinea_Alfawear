import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Smartphone, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface CheckoutViewProps {
  onBack: () => void;
  onComplete: (total: number, shippingCost: number) => void;
}

type PaymentMethod = 'card' | 'digital' | 'cash';
type ShippingMethod = 'pickup' | 'delivery';

export function CheckoutView({ onBack, onComplete }: CheckoutViewProps) {
  const { getTotalPrice } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('pickup');
  const [deliveryService, setDeliveryService] = useState('pedidosya');
  const [cardData, setCardData] = useState({
    name: '',
    number: '',
    expiry: '',
    cvv: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      onComplete(total, shippingCost);
    }, 2000);
  };

  const subtotal = getTotalPrice();
  const shippingCost = shippingMethod === 'delivery' ? 5.00 : 0.00;
  const total = subtotal + shippingCost;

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
          Checkout
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-6">
          <div>
            <h3
              className="text-white mb-3 uppercase tracking-wide"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              Método de Envío
            </h3>

            <div className="space-y-2">
              <label className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${shippingMethod === 'pickup' ? 'bg-[#FF0000]/20 border border-[#FF0000]' : 'bg-[#1a1a1a]'}`}>
                <input
                  type="radio"
                  name="shipping"
                  value="pickup"
                  checked={shippingMethod === 'pickup'}
                  onChange={(e) => setShippingMethod(e.target.value as ShippingMethod)}
                  className="accent-[#FF0000]"
                />
                <Truck size={20} className="text-white" />
                <span className="text-white" style={{ fontFamily: 'Roboto, sans-serif' }}>Retiro en Tienda</span>
              </label>

              <label className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${shippingMethod === 'delivery' ? 'bg-[#FF0000]/20 border border-[#FF0000]' : 'bg-[#1a1a1a]'}`}>
                <input
                  type="radio"
                  name="shipping"
                  value="delivery"
                  checked={shippingMethod === 'delivery'}
                  onChange={(e) => setShippingMethod(e.target.value as ShippingMethod)}
                  className="accent-[#FF0000]"
                />
                <Truck size={20} className="text-white" />
                <span className="text-white" style={{ fontFamily: 'Roboto, sans-serif' }}>Envío a Domicilio</span>
              </label>
            </div>

            {shippingMethod === 'delivery' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3"
              >
                <select
                  value={deliveryService}
                  onChange={(e) => setDeliveryService(e.target.value)}
                  className="w-full bg-[#1a1a1a] text-white p-3 rounded-lg border border-white/10"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  <option value="pedidosya">PedidosYa</option>
                  <option value="ubereats">Uber Eats</option>
                  <option value="rappi">Rappi</option>
                  <option value="glovo">Glovo</option>
                </select>
              </motion.div>
            )}
          </div>

          <div>
            <h3
              className="text-white mb-3 uppercase tracking-wide"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              Método de Pago
            </h3>

            <div className="space-y-2">
              <label className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${paymentMethod === 'card' ? 'bg-[#FF0000]/20 border border-[#FF0000]' : 'bg-[#1a1a1a]'}`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="accent-[#FF0000]"
                />
                <CreditCard size={20} className="text-white" />
                <span className="text-white" style={{ fontFamily: 'Roboto, sans-serif' }}>Tarjeta Crédito/Débito</span>
              </label>

              <label className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${paymentMethod === 'digital' ? 'bg-[#FF0000]/20 border border-[#FF0000]' : 'bg-[#1a1a1a]'}`}>
                <input
                  type="radio"
                  name="payment"
                  value="digital"
                  checked={paymentMethod === 'digital'}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="accent-[#FF0000]"
                />
                <Smartphone size={20} className="text-white" />
                <span className="text-white" style={{ fontFamily: 'Roboto, sans-serif' }}>Billetera Digital</span>
              </label>

              <label className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${paymentMethod === 'cash' ? 'bg-[#FF0000]/20 border border-[#FF0000]' : 'bg-[#1a1a1a]'}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="accent-[#FF0000]"
                />
                <span className="text-white text-lg">💵</span>
                <span className="text-white" style={{ fontFamily: 'Roboto, sans-serif' }}>Pago Contra Entrega</span>
              </label>
            </div>
          </div>

          {paymentMethod === 'card' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <input
                type="text"
                placeholder="Nombre del titular"
                value={cardData.name}
                onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                required
                className="w-full bg-[#1a1a1a] text-white p-3 rounded-lg border border-white/10 placeholder:text-white/40"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              />

              <input
                type="text"
                placeholder="Número de tarjeta"
                value={cardData.number}
                onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                required
                maxLength={19}
                className="w-full bg-[#1a1a1a] text-white p-3 rounded-lg border border-white/10 placeholder:text-white/40"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/AA"
                  value={cardData.expiry}
                  onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                  required
                  maxLength={5}
                  className="bg-[#1a1a1a] text-white p-3 rounded-lg border border-white/10 placeholder:text-white/40"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cardData.cvv}
                  onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                  required
                  maxLength={3}
                  className="bg-[#1a1a1a] text-white p-3 rounded-lg border border-white/10 placeholder:text-white/40"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                />
              </div>
            </motion.div>
          )}
        </div>
      </form>

      <div className="border-t border-white/10 p-4 bg-[#1a1a1a] space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between text-white/80 text-sm">
            <span style={{ fontFamily: 'Roboto, sans-serif' }}>Subtotal:</span>
            <span style={{ fontFamily: 'Roboto, sans-serif' }}>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-white/80 text-sm">
            <span style={{ fontFamily: 'Roboto, sans-serif' }}>Envío:</span>
            <span style={{ fontFamily: 'Roboto, sans-serif' }}>
              {shippingMethod === 'pickup' ? 'Gratis' : `$${shippingCost.toFixed(2)}`}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-white/10">
          <span className="text-white uppercase" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
            Total a Pagar:
          </span>
          <span className="text-white text-2xl" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>
            ${total.toFixed(2)}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={isProcessing}
          className="w-full bg-[#FF0000] text-white py-4 rounded-lg uppercase tracking-wider disabled:opacity-50"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
        >
          {isProcessing ? 'Procesando...' : 'Confirmar Pago'}
        </motion.button>
      </div>
    </div>
  );
}
