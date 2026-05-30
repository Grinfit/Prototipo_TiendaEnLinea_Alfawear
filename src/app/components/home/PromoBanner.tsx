import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';

export function PromoBanner() {
  const navigate = useNavigate();

  return (
    <section className="px-4 pt-2 pb-10 bg-[#121212]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative rounded-2xl overflow-hidden"
        style={{ minHeight: '250px' }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800)',
          }}
        />

        {/* Overlay — dark left, red hint right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.72) 55%, rgba(140,0,0,0.38) 100%)',
          }}
        />

        {/* Red accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF0000] via-[#FF0000]/60 to-transparent" />

        {/* Content */}
        <div className="relative z-10 px-6 py-9 flex flex-col justify-end h-full" style={{ minHeight: '250px' }}>
          {/* Badge */}
          <div
            className="self-start px-2 py-0.5 rounded mb-3 text-white uppercase tracking-widest"
            style={{
              background: 'rgba(255,107,0,0.9)',
              fontFamily: 'Archivo Black, sans-serif',
              fontSize: '0.52rem',
              letterSpacing: '0.12em',
            }}
          >
            Tiempo limitado
          </div>

          {/* Headline */}
          <h3
            className="text-white leading-none mb-2"
            style={{
              fontFamily: 'Archivo Black, sans-serif',
              fontSize: '2.8rem',
              letterSpacing: '-0.02em',
            }}
          >
            HASTA{' '}
            <span style={{ color: '#FF0000' }}>40%</span>
            <br />
            DESCUENTO
          </h3>

          {/* Subtitle */}
          <p
            className="text-white/45 mb-5"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.78rem' }}
          >
            Suplementos, ropa y accesorios seleccionados
          </p>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 6px 24px rgba(255,0,0,0.4)' }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate('/catalogo?cat=promos')}
            className="self-start flex items-center gap-2 px-5 py-2.5 rounded-xl text-white uppercase"
            style={{
              background: '#FF0000',
              fontFamily: 'Archivo Black, sans-serif',
              fontSize: '0.75rem',
              letterSpacing: '0.07em',
            }}
          >
            Ver Ofertas
            <ArrowRight size={14} />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
