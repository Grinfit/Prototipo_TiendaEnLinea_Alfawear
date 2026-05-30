import { motion } from 'motion/react';
import { Target, Eye } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="bg-[#111111] px-4 py-12">

      {/* ── Quiénes Somos ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-1 h-7 rounded-full bg-[#FF0000]" />
          <h2
            className="text-white uppercase"
            style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.25rem', letterSpacing: '0.05em' }}
          >
            Quiénes Somos
          </h2>
        </div>

        <div className="rounded-2xl overflow-hidden mb-4" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="h-44 relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1554284126-aa88f22d8b74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
              alt="AlfaWear Team"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(17,17,17,1) 100%)' }} />
            <div className="absolute bottom-3 left-4">
              <span
                className="text-[#FF0000] uppercase tracking-widest"
                style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.62rem' }}
              >
                Est. 2026 · El Salvador
              </span>
            </div>
          </div>

          <div className="p-4">
            <p
              className="text-white/70 leading-relaxed"
              style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.88rem', lineHeight: 1.7 }}
            >
              En <span className="text-white font-bold">AlfaWear</span> impulsamos el rendimiento deportivo ofreciendo ropa fitness, suplementos y accesorios de alta calidad para atletas y apasionados del entrenamiento. Cada producto está seleccionado para ayudarte a alcanzar tu mejor versión.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Misión y Visión ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="space-y-3"
      >
        {/* Misión */}
        <div
          className="p-4 rounded-2xl"
          style={{ background: 'rgba(255,0,0,0.06)', border: '1px solid rgba(255,0,0,0.15)' }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,0,0,0.15)', border: '1px solid rgba(255,0,0,0.25)' }}
            >
              <Target size={18} style={{ color: '#FF0000' }} />
            </div>
            <p
              className="text-white uppercase"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.88rem', letterSpacing: '0.05em' }}
            >
              Misión
            </p>
          </div>
          <p
            className="text-white/60 leading-relaxed pl-12"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.82rem', lineHeight: 1.65 }}
          >
            Brindar productos fitness premium que ayuden a las personas a alcanzar su mejor versión con calidad, estilo y rendimiento garantizado.
          </p>
        </div>

        {/* Visión */}
        <div
          className="p-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <Eye size={18} className="text-white/70" />
            </div>
            <p
              className="text-white uppercase"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.88rem', letterSpacing: '0.05em' }}
            >
              Visión
            </p>
          </div>
          <p
            className="text-white/60 leading-relaxed pl-12"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.82rem', lineHeight: 1.65 }}
          >
            Convertirnos en la tienda fitness líder en innovación, calidad y estilo deportivo, siendo referente de la industria en América Latina.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
