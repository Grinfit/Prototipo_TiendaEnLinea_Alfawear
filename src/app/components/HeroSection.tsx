import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onCTAClick: () => void;
}

export function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative h-[90vh] flex flex-col justify-end overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080)',
        }}
      />

      {/* Cinematic gradient — bottom-heavy so text is always readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.72) 28%, rgba(0,0,0,0.28) 58%, rgba(0,0,0,0.06) 100%)',
        }}
      />

      {/* Subtle left accent */}
      <div className="absolute left-0 top-1/3 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#FF0000]/50 to-transparent" />

      {/* Content — anchored to bottom, centered */}
      <div className="relative z-10 w-full px-7 pb-12 flex flex-col items-center text-center">

        {/* Eyebrow with flanking lines */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-3 mb-5"
        >
          <div className="w-8 h-px bg-[#FF0000]/60" />
          <span
            className="text-[#FF0000] uppercase tracking-widest"
            style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 600, fontSize: '0.65rem' }}
          >
            Nueva Colección 2026
          </span>
          <div className="w-8 h-px bg-[#FF0000]/60" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.1 }}
          className="text-white leading-none mb-4"
          style={{
            fontFamily: 'Archivo Black, sans-serif',
            fontSize: '3.8rem',
            letterSpacing: '-0.025em',
          }}
        >
          DOMINA<br />
          <span style={{ color: '#FF0000' }}>EL</span> JUEGO
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="text-white/55 mb-8 max-w-xs"
          style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.9rem', lineHeight: 1.65 }}
        >
          Ropa, suplementos y accesorios fitness para atletas que no se conforman con menos.
        </motion.p>

        {/* CTA buttons — centered */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.34 }}
          className="flex items-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 10px 32px rgba(255,0,0,0.5)' }}
            whileTap={{ scale: 0.96 }}
            onClick={onCTAClick}
            className="flex items-center gap-2 px-7 py-3.5 text-white uppercase"
            style={{
              background: '#FF0000',
              fontFamily: 'Archivo Black, sans-serif',
              fontSize: '0.8rem',
              letterSpacing: '0.08em',
            }}
          >
            Ver Colección
            <ChevronRight size={16} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, borderColor: 'rgba(255,255,255,0.5)' }}
            whileTap={{ scale: 0.96 }}
            onClick={onCTAClick}
            className="px-5 py-3.5 text-white/70 uppercase border border-white/25 transition-colors"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontWeight: 600,
              fontSize: '0.75rem',
              letterSpacing: '0.07em',
            }}
          >
            Explorar
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
