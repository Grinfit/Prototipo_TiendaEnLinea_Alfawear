import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import logoImg from '../../../imports/WhatsApp_Image_2026-04-22_at_10.35.04_AM.jpeg';

interface WelcomeScreenProps {
  onComplete: () => void;
}

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#121212] z-[100] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center px-6"
      >
        <motion.img
          src={logoImg}
          alt="AlfaWear"
          className="h-16 mx-auto mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        />

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-white mb-4"
          style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '3rem', letterSpacing: '0.05em' }}
        >
          BIENVENIDO A<br />ALFAWEAR
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-white/80 text-xl mb-2"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
        >
          {user?.name}
        </motion.p>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-[#FF0000] text-2xl uppercase tracking-wider"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
        >
          Domina el juego.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-8 flex justify-center gap-2"
        >
          <div className="w-2 h-2 bg-[#FF0000] rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-[#FF0000] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-[#FF0000] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </motion.div>
      </motion.div>
    </div>
  );
}
