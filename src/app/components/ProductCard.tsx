import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  onAddToCart: () => void;
}

export function ProductCard({ name, price, image, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-[#1a1a1a] rounded-lg overflow-hidden shadow-lg"
    >
      <motion.div
        className="relative overflow-hidden aspect-[3/4]"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="p-4">
        <h3
          className="text-white mb-2 uppercase tracking-wide"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.95rem' }}
        >
          {name}
        </h3>

        <div className="flex items-center justify-between">
          <span
            className="text-white"
            style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 500, fontSize: '1.25rem' }}
          >
            {price}
          </span>

          <motion.button
            whileHover={{ backgroundColor: '#CC0000' }}
            whileTap={{ scale: 0.9 }}
            onClick={onAddToCart}
            className="bg-[#FF0000] text-white p-2 rounded-lg"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
