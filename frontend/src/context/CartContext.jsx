import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1, personalization = null) => {
    setCart(prev => {
      const key = personalization ? product._id + JSON.stringify(personalization) : product._id;
      const existing = prev.find(i => i._cartKey === key);
      if (existing) {
        return prev.map(i => i._cartKey === key ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, { ...product, quantity: qty, personalization, _cartKey: key }];
    });
  };

  const removeFromCart = (cartKey) => {
    setCart(prev => prev.filter(i => i._cartKey !== cartKey));
  };

  const updateQty = (cartKey, qty) => {
    if (qty < 1) { removeFromCart(cartKey); return; }
    setCart(prev => prev.map(i => i._cartKey === cartKey ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
