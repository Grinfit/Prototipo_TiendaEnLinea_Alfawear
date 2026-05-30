import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      className="px-5 py-14 relative overflow-hidden"
      style={{ background: '#0A0A0A', borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Decorative red glow top-left */}
      <div
        className="absolute -top-16 -left-16 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,0,0,0.12) 0%, transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-5 h-0.5 bg-[#FF0000]" />
          <span
            className="text-[#FF0000] uppercase tracking-widest"
            style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 600, fontSize: '0.65rem' }}
          >
            Newsletter
          </span>
        </div>

        {/* Headline */}
        <h2
          className="text-white uppercase leading-none mb-3"
          style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '2.2rem', letterSpacing: '-0.015em' }}
        >
          PRIMERO EN<br />
          <span style={{ color: '#FF0000' }}>ENTERARTE</span>
        </h2>

        <p
          className="text-white/40 mb-8"
          style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.86rem', lineHeight: 1.65 }}
        >
          Lanzamientos, ofertas exclusivas y tips de entrenamiento directo en tu correo.
        </p>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="flex items-center gap-3 px-4 py-4 rounded-2xl"
              style={{ background: 'rgba(0,200,150,0.1)', border: '1px solid rgba(0,200,150,0.22)' }}
            >
              <CheckCircle size={20} style={{ color: '#00C896', flexShrink: 0 }} />
              <div>
                <p
                  className="text-white"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.82rem' }}
                >
                  ¡Te sumaste al club!
                </p>
                <p
                  className="text-white/45"
                  style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.73rem' }}
                >
                  Te avisamos en cada lanzamiento.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="flex-1 px-4 py-3 rounded-xl text-white placeholder-white/25 outline-none transition-all focus:ring-1 focus:ring-[#FF0000]/50"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '0.85rem',
                }}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex-shrink-0 flex items-center gap-1.5 px-4 py-3 rounded-xl text-white uppercase"
                style={{
                  background: '#FF0000',
                  fontFamily: 'Archivo Black, sans-serif',
                  fontSize: '0.72rem',
                  letterSpacing: '0.06em',
                }}
              >
                <Send size={13} />
                Unirme
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        <p
          className="text-white/20 mt-4"
          style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.68rem' }}
        >
          Sin spam. Cancelá cuando quieras.
        </p>
      </motion.div>
    </section>
  );
}
