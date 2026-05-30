import { useState, useEffect, Fragment } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Plus, X as XIcon, ChevronRight, Zap, Check } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { allProducts, badgeColor, getProductSizes, type FilterType, type Product } from '../data/products';

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function ShirtIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z" />
    </svg>
  );
}
function ShakerIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2h8l1 5H7L8 2z" /><rect x="6" y="7" width="12" height="13" rx="2" /><path d="M10 11h4M10 14h4M7 7h10" />
    </svg>
  );
}
function DumbbellIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 5v14M18 5v14M4 8h4M16 8h4M4 16h4M16 16h4M8 11h8" />
    </svg>
  );
}

// ─── Category meta ────────────────────────────────────────────────────────────
const categoryCards = [
  { id: 'ropa' as const,        label: 'Ropa Deportiva',         description: 'Outfits y equipamiento deportivo',     icon: ShirtIcon,    accent: '#FF0000' },
  { id: 'suplementos' as const, label: 'Suplementos Deportivos', description: 'Proteínas, creatina y pre-entrenos',  icon: ShakerIcon,   accent: '#ffffff' },
  { id: 'accesorios' as const,  label: 'Accesorios Fitness',     description: 'Mancuernas, bandas y accesorios',     icon: DumbbellIcon, accent: '#ffffff' },
];

const filters: { key: FilterType; label: string }[] = [
  { key: 'todos',       label: 'Todos' },
  { key: 'ropa',        label: 'Ropa' },
  { key: 'suplementos', label: 'Suplementos' },
  { key: 'accesorios',  label: 'Accesorios' },
  { key: 'promos',      label: 'Promos' },
];

const COLS = 3;

// ─── Accordion Panel ──────────────────────────────────────────────────────────
function AccordionPanel({
  product,
  onAdded,
  onClose,
}: {
  product: Product;
  onAdded: () => void;
  onClose: () => void;
}) {
  const { addToCart } = useCart();
  const sizes = getProductSizes(product);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (sizes && !selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1800);
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize ?? undefined,
    });
    setAdded(true);
    setTimeout(() => {
      onAdded();
      onClose();
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      className="col-span-3 overflow-hidden"
    >
      <div
        className="px-3 py-3"
        style={{
          background: '#181818',
          border: '1px solid rgba(255,255,255,0.07)',
          borderTop: '2px solid #FF0000',
          borderRadius: '12px',
        }}
      >
        {/* Header row: name + price + close */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex-1 min-w-0">
            <p
              className="text-white leading-tight line-clamp-1 mb-0.5"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.68rem', letterSpacing: '0.02em' }}
            >
              {product.name}
            </p>
            <span
              className="text-white"
              style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}
            >
              ${product.price.toFixed(2)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-lg mt-0.5"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          >
            <XIcon size={12} color="rgba(255,255,255,0.4)" />
          </button>
        </div>

        {/* Size selector (only for sized products) */}
        {sizes && (
          <div className="mb-2.5">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="text-white/40 uppercase"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.57rem', letterSpacing: '0.08em' }}
              >
                Talla
              </span>
              <AnimatePresence>
                {sizeError && (
                  <motion.span
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.57rem', color: '#FF6060' }}
                  >
                    — elige una talla
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {sizes.map(size => {
                const active = selectedSize === size;
                return (
                  <motion.button
                    key={size}
                    whileTap={{ scale: 0.84 }}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className="min-w-[36px] px-2.5 py-1.5 rounded-lg uppercase"
                    style={{
                      fontFamily: 'Archivo Black, sans-serif',
                      fontSize: '0.6rem',
                      letterSpacing: '0.05em',
                      background: active
                        ? '#00C896'
                        : sizeError
                          ? 'rgba(255,68,68,0.08)'
                          : 'rgba(255,255,255,0.05)',
                      border: `1.5px solid ${active ? '#00C896' : sizeError ? 'rgba(255,68,68,0.4)' : 'rgba(255,255,255,0.09)'}`,
                      color: active ? '#fff' : sizeError ? 'rgba(255,130,130,0.85)' : 'rgba(255,255,255,0.45)',
                      boxShadow: active ? '0 0 10px rgba(0,200,150,0.28)' : 'none',
                      transition: 'all 0.13s',
                    }}
                  >
                    {size}
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}

        {/* Add to cart button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAdd}
          className="w-full py-2.5 rounded-xl text-white uppercase flex items-center justify-center gap-1.5"
          style={{
            background: added ? '#00C896' : 'linear-gradient(135deg, #FF0000 0%, #CC0000 100%)',
            fontFamily: 'Archivo Black, sans-serif',
            fontSize: '0.68rem',
            letterSpacing: '0.07em',
            boxShadow: added ? '0 4px 14px rgba(0,200,150,0.3)' : '0 4px 14px rgba(255,0,0,0.22)',
            transition: 'background 0.2s, box-shadow 0.2s',
          }}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span
                key="done"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-1.5"
              >
                <Check size={12} /> ¡Agregado!
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-1.5"
              >
                <Plus size={12} /> Agregar al Carrito
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({
  product,
  isExpanded,
  onToggle,
}: {
  product: Product;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ duration: 0.18 }}
      className="relative flex flex-col rounded-xl overflow-hidden"
      style={{
        background: '#1C1C1C',
        border: isExpanded
          ? '1px solid rgba(255,0,0,0.45)'
          : '1px solid rgba(255,255,255,0.06)',
        boxShadow: isExpanded
          ? '0 4px 18px rgba(255,0,0,0.12)'
          : '0 4px 16px rgba(0,0,0,0.35)',
        transition: 'border-color 0.18s, box-shadow 0.18s',
      }}
    >
      {/* Badge */}
      {product.badge && (
        <div
          className="absolute top-2 left-2 z-10 px-1.5 py-0.5 rounded text-white"
          style={{
            background: badgeColor[product.badge] ?? '#FF0000',
            fontFamily: 'Archivo Black, sans-serif',
            fontSize: '0.55rem',
            letterSpacing: '0.08em',
          }}
        >
          {product.badge}
        </div>
      )}

      {/* Discount chip */}
      {product.promo && discount > 0 && (
        <div
          className="absolute top-2 right-2 z-10 px-1.5 py-0.5 rounded text-white"
          style={{
            background: 'rgba(255,107,0,0.92)',
            fontFamily: 'Archivo Black, sans-serif',
            fontSize: '0.52rem',
            letterSpacing: '0.05em',
          }}
        >
          -{discount}%
        </div>
      )}

      {/* Image */}
      <div className="aspect-[4/5] overflow-hidden bg-[#242424]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="p-2 flex flex-col gap-1">
        <p
          className="text-white leading-tight line-clamp-2"
          style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.7rem', letterSpacing: '0.02em' }}
        >
          {product.name}
        </p>
        <div className="flex items-center justify-between gap-1">
          <div className="flex flex-col">
            <span
              className="text-white"
              style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700, fontSize: '0.82rem' }}
            >
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span
                className="text-white/30 line-through leading-none"
                style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.62rem' }}
              >
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Toggle button */}
          <motion.button
            whileTap={{ scale: 0.82 }}
            onClick={onToggle}
            className="w-7 h-7 flex items-center justify-center rounded-lg flex-shrink-0 overflow-hidden"
            style={{
              background: isExpanded ? 'rgba(255,255,255,0.1)' : '#FF0000',
              transition: 'background 0.18s',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isExpanded ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <XIcon size={13} color="rgba(255,255,255,0.6)" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <Plus size={14} color="#fff" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
interface CatalogoProps {
  onAddToCart: () => void;
}

export function Catalogo({ onAddToCart }: CatalogoProps) {
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterType>('todos');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat === 'ropa' || cat === 'suplementos' || cat === 'accesorios') {
      setActiveFilter(cat);
      setTimeout(() => document.getElementById('grid-anchor')?.scrollIntoView({ behavior: 'smooth' }), 200);
    } else if (cat === 'promos') {
      setActiveFilter('promos');
      setTimeout(() => document.getElementById('grid-anchor')?.scrollIntoView({ behavior: 'smooth' }), 200);
    }
  }, [searchParams]);

  // Close accordion when filter changes
  useEffect(() => {
    setExpandedId(null);
  }, [activeFilter]);

  const toggle = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const filtered = activeFilter === 'todos'
    ? allProducts
    : activeFilter === 'promos'
      ? allProducts.filter(p => p.promo)
      : allProducts.filter(p => p.category === activeFilter);

  // Split products into rows of COLS for accordion placement
  const rows: Product[][] = [];
  for (let i = 0; i < filtered.length; i += COLS) {
    rows.push(filtered.slice(i, i + COLS));
  }

  return (
    <div className="min-h-screen bg-[#121212] pb-16">

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="px-4 pt-8 pb-5"
      >
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-1 h-9 rounded-full" style={{ background: '#FF0000' }} />
          <div>
            <h1
              className="text-white uppercase leading-none"
              style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.9rem', letterSpacing: '0.04em' }}
            >
              Catálogo
            </h1>
            <p className="text-white/35 mt-0.5" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.78rem' }}>
              Tu tienda fitness completa · {allProducts.length} productos
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Category Cards ── */}
      <div className="px-4 mb-5 space-y-2.5">
        {categoryCards.map((card, i) => {
          const count = allProducts.filter(p => p.category === card.id).length;
          const isActive = activeFilter === card.id;
          const IconComp = card.icon;
          return (
            <motion.button
              key={card.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.07 }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                setActiveFilter(card.id);
                setTimeout(() => document.getElementById('grid-anchor')?.scrollIntoView({ behavior: 'smooth' }), 80);
              }}
              className="w-full flex items-center gap-3.5 p-3.5 rounded-xl transition-all"
              style={{
                background: isActive ? 'rgba(255,0,0,0.08)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isActive ? 'rgba(255,0,0,0.35)' : 'rgba(255,255,255,0.07)'}`,
                boxShadow: isActive ? '0 0 18px rgba(255,0,0,0.08)' : 'none',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${card.accent}12`, border: `1px solid ${card.accent}20`, color: card.accent }}
              >
                <IconComp size={24} />
              </div>
              <div className="flex-1 text-left">
                <p
                  className="text-white uppercase"
                  style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.82rem', letterSpacing: '0.04em' }}
                >
                  {card.label}
                </p>
                <p className="text-white/40 mt-0.5" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.72rem' }}>
                  {card.description}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Zap size={10} style={{ color: card.accent, opacity: 0.75 }} />
                  <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.65rem', color: card.accent, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    {count} productos
                  </span>
                </div>
              </div>
              <ChevronRight size={18} style={{ color: isActive ? '#FF0000' : 'rgba(255,255,255,0.18)', flexShrink: 0 }} />
            </motion.button>
          );
        })}
      </div>

      {/* ── Filters ── */}
      <div id="grid-anchor" className="px-4 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {filters.map(f => {
            const active = activeFilter === f.key;
            return (
              <motion.button
                key={f.key}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveFilter(f.key)}
                className="flex-shrink-0 px-4 py-2 rounded-xl transition-all"
                style={{
                  background: active ? '#FF0000' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${active ? '#FF0000' : 'rgba(255,255,255,0.08)'}`,
                  fontFamily: 'Archivo Black, sans-serif',
                  fontSize: '0.72rem',
                  letterSpacing: '0.06em',
                  color: active ? '#fff' : 'rgba(255,255,255,0.45)',
                  textTransform: 'uppercase',
                }}
              >
                {f.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Count row ── */}
      <div className="px-4 mb-3 flex items-center justify-between">
        <span
          className="text-white/25 uppercase tracking-widest"
          style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.65rem' }}
        >
          {filtered.length} artículos
        </span>
        {activeFilter !== 'todos' && (
          <button
            onClick={() => setActiveFilter('todos')}
            className="text-white/35 uppercase tracking-wider transition-colors hover:text-[#FF0000]"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.65rem' }}
          >
            Ver todos
          </button>
        )}
      </div>

      {/* ── Grid with accordion ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="px-3"
        >
          <div className="grid grid-cols-3 gap-2.5">
            {rows.map((row, rowIdx) => (
              <Fragment key={`row-${rowIdx}`}>
                {/* Cards */}
                {row.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isExpanded={expandedId === product.id}
                    onToggle={() => toggle(product.id)}
                  />
                ))}

                {/* Empty placeholders to complete last row */}
                {Array.from({ length: COLS - row.length }).map((_, i) => (
                  <div key={`ph-${i}`} />
                ))}

                {/* Accordion panel — spans full row width */}
                <AnimatePresence>
                  {expandedId !== null && row.some(p => p.id === expandedId) && (
                    <AccordionPanel
                      key={`panel-${expandedId}`}
                      product={row.find(p => p.id === expandedId)!}
                      onAdded={onAddToCart}
                      onClose={() => setExpandedId(null)}
                    />
                  )}
                </AnimatePresence>
              </Fragment>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
