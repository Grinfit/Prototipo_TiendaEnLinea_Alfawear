import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { getProductSizes, type Product } from '../data/products';
import { HeroSection } from '../components/HeroSection';
import { TrustStrip } from '../components/home/TrustStrip';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { NewCollection } from '../components/home/NewCollection';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { PromoBanner } from '../components/home/PromoBanner';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { ProductDetailSheet } from '../components/ProductDetailSheet';

interface HomeProps {
  onAddToCart: () => void;
}

export function Home({ onAddToCart }: HomeProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  const handleAdd = (product: Product) => {
    if (getProductSizes(product)) {
      setDetailProduct(product);
    } else {
      addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
      onAddToCart();
    }
  };

  return (
    <>
      <HeroSection onCTAClick={() => navigate('/catalogo')} />
      <TrustStrip />
      <CategoryGrid />
      <NewCollection onAdd={handleAdd} />
      <FeaturedProducts onAdd={handleAdd} />
      <PromoBanner />
      <NewsletterSection />

      <ProductDetailSheet
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAdded={onAddToCart}
      />
    </>
  );
}
