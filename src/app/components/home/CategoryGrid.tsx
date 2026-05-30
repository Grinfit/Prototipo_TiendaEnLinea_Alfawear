import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ChevronRight, Tag } from 'lucide-react';

function ShirtIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z"/>
    </svg>
  );
}

function ShakerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h8l1 5H7L8 2z"/><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M10 11h4M10 14h4M7 7h10"/>
    </svg>
  );
}

function DumbbellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 5v14M18 5v14M4 8h4M16 8h4M4 16h4M16 16h4M8 11h8"/>
    </svg>
  );
}

const categories = [
  {
    id: 'ropa',
    label: 'Ropa',
    sub: 'Outfits premium',
    icon: ShirtIcon,
    image: 'https://images.unsplash.com/photo-1575898311302-0d04de38c259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    accent: '#FF0000',
  },
  {
    id: 'suplementos',
    label: 'Suplementos',
    sub: 'Nutrición avanzada',
    icon: ShakerIcon,
    image: 'https://images.unsplash.com/photo-1693996045300-521e9d08cabc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    accent: '#00C896',
  },
  {
    id: 'accesorios',
    label: 'Accesorios',
    sub: 'Equipamiento fit',
    icon: DumbbellIcon,
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    accent: '#7B61FF',
  },
  {
    id: 'promos',
    label: 'Ofertas',
    sub: 'Hasta -40% off',
    icon: Tag,
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    accent: '#FF6B00',
  },
];

export function CategoryGrid() {
  const navigate = useNavigate();

  return (
    <section className="px-4 py-8 bg-[#121212]">
      <div className="grid grid-cols-2 gap-3">
        {categories.map((cat, i) => {
          const IconComp = cat.icon;
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              whileHover={{ y: -4, boxShadow: `0 14px 36px rgba(0,0,0,0.5), 0 0 0 1.5px ${cat.accent}55` }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(`/catalogo?cat=${cat.id}`)}
              className="group relative rounded-2xl overflow-hidden text-left"
              style={{ height: '180px' }}
            >
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                />
              </div>
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }}
              />
              <div
                className="absolute top-3 left-3 z-10 w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: `${cat.accent}18`,
                  border: `1px solid ${cat.accent}45`,
                  color: cat.accent,
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                }}
              >
                <IconComp />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-end px-4 pb-4">
                <p
                  className="text-white uppercase"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.95rem', letterSpacing: '0.03em' }}
                >
                  {cat.label}
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-4 h-px" style={{ background: cat.accent }} />
                  <span
                    className="uppercase tracking-widest"
                    style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.57rem', color: 'rgba(255,255,255,0.4)' }}
                  >
                    Ver productos
                  </span>
                  <ChevronRight size={9} style={{ color: cat.accent }} />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
