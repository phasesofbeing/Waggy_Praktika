import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => setCart([]);

  const removeSelected = (ids) => {
    setCart(prev => prev.filter(item => !ids.includes(item.id)));
  };

  const getTotalPrice = () => {
    return cart
      .reduce((sum, item) => sum + parseFloat(item.price.slice(1)) * item.quantity, 0)
      .toFixed(2);
  };

  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartCount = getTotalItems();

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        removeSelected,
        getTotalPrice,
        getTotalItems,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};