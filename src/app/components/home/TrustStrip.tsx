import { Truck, Shield, Headphones, Zap } from 'lucide-react';

const items = [
  { icon: Truck, label: 'Envío rápido' },
  { icon: Shield, label: 'Pago seguro' },
  { icon: Headphones, label: 'Soporte 24/7' },
  { icon: Zap, label: 'Calidad premium' },
];

export function TrustStrip() {
  return (
    <div
      className="flex items-center"
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {items.map(({ icon: Icon, label }, i) => (
        <div
          key={label}
          className="flex-1 flex flex-col items-center gap-2 py-5"
          style={i < items.length - 1 ? { borderRight: '1px solid rgba(255,255,255,0.05)' } : undefined}
        >
          <Icon size={18} style={{ color: '#FF0000' }} />
          <span
            className="text-white/50 text-center"
            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.67rem', whiteSpace: 'nowrap', fontWeight: 500 }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
