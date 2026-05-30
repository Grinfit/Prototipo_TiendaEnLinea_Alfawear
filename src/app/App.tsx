import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthScreen } from './pages/AuthScreen';
import { Toast } from './components/Toast';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [hasSeenAuth, setHasSeenAuth] = useState(false);
  const [showLogoutToast, setShowLogoutToast] = useState(false);
  const [prevAuthState, setPrevAuthState] = useState(isAuthenticated);

  useEffect(() => {
    if (prevAuthState && !isAuthenticated) {
      setShowLogoutToast(true);
      setHasSeenAuth(false);
    }
    setPrevAuthState(isAuthenticated);
  }, [isAuthenticated, prevAuthState]);

  useEffect(() => {
    if (showLogoutToast) {
      const timer = setTimeout(() => {
        setShowLogoutToast(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showLogoutToast]);

  if (!isAuthenticated && !hasSeenAuth) {
    return (
      <>
        <AuthScreen onAuthComplete={() => setHasSeenAuth(true)} />
        <Toast isVisible={showLogoutToast} message="Sesión cerrada correctamente" />
      </>
    );
  }

  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}