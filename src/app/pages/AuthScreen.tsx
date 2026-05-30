import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';
import { WelcomeScreen } from '../components/auth/WelcomeScreen';
import { ForgotPasswordModal } from '../components/auth/ForgotPasswordModal';
import logoImg from '../../imports/WhatsApp_Image_2026-04-22_at_10.35.04_AM.jpeg';

interface AuthScreenProps {
  onAuthComplete: () => void;
}

export function AuthScreen({ onAuthComplete }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleAuthSuccess = () => {
    setShowWelcome(true);
  };

  return (
    <>
      <div className="min-h-screen bg-[#121212] flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/80 to-[#FF0000]/20" />
        </div>

        <div className="relative z-10 w-full max-w-md px-6">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1
              className="text-white mb-2 uppercase tracking-wider"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '2.5rem', letterSpacing: '0.1em' }}
            >
              ALFAWEAR
            </h1>

            <p
              className="text-white/70 text-lg"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Entrena con pasión, viste con estilo
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#121212]/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/10"
          >
            <div className="flex gap-2 mb-6 bg-white/5 rounded-lg p-1">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  isLogin
                    ? 'bg-[#FF0000] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  !isLogin
                    ? 'bg-[#FF0000] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
              >
                Registrarse
              </button>
            </div>

            <AnimatePresence mode="wait">
              {isLogin ? (
                <LoginForm
                  key="login"
                  onSwitchToRegister={() => setIsLogin(false)}
                  onSuccess={handleAuthSuccess}
                  onForgotPassword={() => setShowForgotModal(true)}
                />
              ) : (
                <RegisterForm
                  key="register"
                  onSwitchToLogin={() => setIsLogin(true)}
                  onSuccess={handleAuthSuccess}
                />
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-6"
          >
            <button
              onClick={onAuthComplete}
              className="text-white/50 hover:text-white/80 text-sm underline"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Continuar como invitado
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF0000] to-transparent" />
      </div>

      {showWelcome && <WelcomeScreen onComplete={onAuthComplete} />}
      <ForgotPasswordModal isOpen={showForgotModal} onClose={() => setShowForgotModal(false)} />
    </>
  );
}
