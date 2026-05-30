import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartDrawer } from './CartDrawer';
import { CheckoutView } from './CheckoutView';
import { ConfirmationView } from './ConfirmationView';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'cart' | 'checkout' | 'confirmation';

const springTransition = { type: 'spring', stiffness: 380, damping: 38 } as const;

export function CartModal({ isOpen, onClose }: CartModalProps) {
  const { clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<Step>('cart');
  const [finalTotal, setFinalTotal] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);

  const handleClose = () => {
    setCurrentStep('cart');
    setFinalTotal(0);
    setShippingCost(0);
    setShowLeaveConfirm(false);
    onClose();
  };

  const handleConfirmLeave = () => {
    setShowLeaveConfirm(false);
    handleClose();
  };

  const handleCheckoutComplete = (total: number, shipping: number) => {
    setFinalTotal(total);
    setShippingCost(shipping);
    setCurrentStep('confirmation');
  };

  const handleBackdropClick = () => {
    if (currentStep === 'checkout') {
      setShowLeaveConfirm(true);
    } else if (currentStep === 'confirmation') {
      clearCart();
      handleClose();
    } else {
      handleClose();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !isOpen) return;
      if (showLeaveConfirm) {
        setShowLeaveConfirm(false);
        return;
      }
      if (currentStep === 'checkout') {
        setShowLeaveConfirm(true);
      } else if (currentStep === 'confirmation') {
        clearCart();
        handleClose();
      } else {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, currentStep, showLeaveConfirm]);

  return (
    <>
      {/* Backdrop — conditionally rendered */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleBackdropClick}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />
        )}
      </AnimatePresence>

      {/* Panel — always mounted, slides off-screen when closed */}
      <motion.div
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={springTransition}
        className="fixed right-0 top-0 bottom-0 w-full max-w-[400px] bg-[#121212] z-[61] shadow-2xl"
        style={{ willChange: 'transform' }}
      >
        {/* Leave confirmation overlay */}
        <AnimatePresence>
          {showLeaveConfirm && (
            <motion.div
              key="leave-confirm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 z-20 flex items-center justify-center p-6"
              style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(4px)' }}
            >
              <motion.div
                initial={{ scale: 0.92, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 12 }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                className="bg-[#1A1A1A] rounded-2xl p-6 w-full"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div className="flex flex-col items-center text-center mb-5">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                    style={{ background: 'rgba(255,165,0,0.1)', border: '1px solid rgba(255,165,0,0.28)' }}
                  >
                    <AlertTriangle size={24} style={{ color: '#FFA500' }} />
                  </div>
                  <h3
                    className="text-white uppercase mb-2"
                    style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.95rem', letterSpacing: '0.04em' }}
                  >
                    ¿Abandonar el proceso?
                  </h3>
                  <p
                    className="text-white/45 leading-relaxed"
                    style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.82rem', lineHeight: 1.6 }}
                  >
                    Si salís ahora perderás los datos ingresados. Tu carrito se conservará.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleConfirmLeave}
                    className="w-full py-3 rounded-xl text-white/80 uppercase tracking-wider transition-colors"
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      background: 'rgba(220,38,38,0.18)',
                      border: '1px solid rgba(220,38,38,0.32)',
                    }}
                  >
                    Sí, salir
                  </button>
                  <button
                    onClick={() => setShowLeaveConfirm(false)}
                    className="w-full py-3 rounded-xl text-white uppercase tracking-wider transition-colors"
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    No, continuar
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="h-full overflow-hidden">
          {currentStep === 'cart' && (
            <CartDrawer
              onContinue={() => setCurrentStep('checkout')}
              onClose={handleClose}
            />
          )}

          {currentStep === 'checkout' && (
            <CheckoutView
              onBack={() => setCurrentStep('cart')}
              onComplete={handleCheckoutComplete}
            />
          )}

          {currentStep === 'confirmation' && (
            <ConfirmationView
              onClose={handleClose}
              totalPaid={finalTotal}
              shippingCost={shippingCost}
            />
          )}
        </div>
      </motion.div>
    </>
  );
}
