import { ProductCard } from './ProductCard';
import { useCart } from '../context/CartContext';
import { allProducts, featuredIds } from '../data/products';

interface ProductGridProps {
  onAddToCart: () => void;
}

const products = allProducts.filter(p => featuredIds.includes(p.id));

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
    onAddToCart();
  };

  return (
    <section id="productos" className="px-4 py-16 bg-[#121212]">
      <h2
        className="text-white text-center mb-12 uppercase tracking-widest"
        style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '2rem', letterSpacing: '0.1em' }}
      >
        Los Destacados
      </h2>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {products.map(product => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={`$${product.price.toFixed(2)}`}
            image={product.image}
            onAddToCart={() => handleAddToCart(product)}
          />
        ))}
      </div>
    </section>
  );
}
