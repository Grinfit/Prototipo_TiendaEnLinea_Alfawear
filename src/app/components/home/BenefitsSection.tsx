import { motion } from 'motion/react';
import { Truck, Star, Headphones, CreditCard } from 'lucide-react';

const benefits = [
  {
    icon: Truck,
    title: 'Envíos Rápidos',
    desc: 'Entrega express a todo El Salvador',
    accent: '#FF0000',
  },
  {
    icon: Star,
    title: 'Calidad Premium',
    desc: 'Productos seleccionados de alto rendimiento',
    accent: '#FFD700',
  },
  {
    icon: Headphones,
    title: 'Soporte 24/7',
    desc: 'Asesoría personalizada vía WhatsApp',
    accent: '#25D366',
  },
  {
    icon: CreditCard,
    title: 'Pagos Seguros',
    desc: 'Múltiples métodos de pago protegidos',
    accent: '#7B61FF',
  },
];

export function BenefitsSection() {
  return (
    <section className="px-4 py-12 bg-[#121212]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-2.5 mb-6"
      >
        <div className="w-1 h-7 rounded-full bg-[#FF0000]" />
        <h2
          className="text-white uppercase"
          style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.25rem', letterSpacing: '0.05em' }}
        >
          Por Qué Elegirnos
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        {benefits.map((b, i) => {
          const IconComp = b.icon;
          return (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="p-4 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${b.accent}15`, border: `1px solid ${b.accent}25` }}
              >
                <IconComp size={20} style={{ color: b.accent }} />
              </div>
              <p
                className="text-white mb-1 uppercase"
                style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.78rem', letterSpacing: '0.04em' }}
              >
                {b.title}
              </p>
              <p
                className="text-white/40"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.72rem', lineHeight: 1.5 }}
              >
                {b.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
