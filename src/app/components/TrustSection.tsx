import { Truck, Award, MessageCircle } from 'lucide-react';

export function TrustSection() {
  const features = [
    { icon: Truck, text: 'Envíos a todo el país' },
    { icon: Award, text: 'Telas Premium' },
    { icon: MessageCircle, text: 'Soporte 24/7' }
  ];

  return (
    <section className="px-4 py-12 bg-[#1a1a1a]">
      <div className="max-w-md mx-auto grid grid-cols-3 gap-4">
        {features.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-3">
              <div className="bg-[#FF0000] p-3 rounded-lg">
                <feature.icon size={24} className="text-white" />
              </div>
            </div>
            <p
              className="text-white/90 text-xs leading-tight"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
