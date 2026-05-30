import { useState, useEffect } from 'react';
import { Outlet } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileMenu } from '../components/MobileMenu';
import { Toast } from '../components/Toast';
import { CartModal } from '../components/cart/CartModal';
import { FloatingAdvisor } from '../components/FloatingAdvisor';

export function RootLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="min-h-screen bg-[#121212]">
      <Header
        onMenuClick={() => setIsMenuOpen(true)}
        onCartClick={() => setIsCartOpen(true)}
      />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <main className="pt-16">
        <Outlet context={{ onAddToCart: handleAddToCart }} />
      </main>

      <Footer />
      <FloatingAdvisor />
      <Toast isVisible={showToast} message="¡Producto añadido al carrito!" />
    </div>
  );
}
