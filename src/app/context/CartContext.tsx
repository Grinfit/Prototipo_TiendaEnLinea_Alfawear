import { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  cartKey: string;   // unique: `${id}_${size ?? 'ns'}`
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: { id: number; name: string; price: number; image: string; size?: string }) => void;
  removeFromCart: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function makeKey(id: number, size?: string) {
  return `${id}_${size ?? 'ns'}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: { id: number; name: string; price: number; image: string; size?: string }) => {
    const key = makeKey(item.id, item.size);
    setCartItems(prev => {
      const existing = prev.find(i => i.cartKey === key);
      if (existing) {
        return prev.map(i => i.cartKey === key ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, cartKey: key, quantity: 1 }];
    });
  };

  const removeFromCart = (cartKey: string) => {
    setCartItems(prev => prev.filter(i => i.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setCartItems(prev => prev.map(i => i.cartKey === cartKey ? { ...i, quantity } : i));
  };

  const clearCart = () => setCartItems([]);

  const getTotalItems = () => cartItems.reduce((t, i) => t + i.quantity, 0);

  const getTotalPrice = () => cartItems.reduce((t, i) => t + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getTotalItems, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
