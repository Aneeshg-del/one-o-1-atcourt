import React, { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const addItem = (entry) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.name === entry.name);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          name: entry.name,
          price: entry.price,
          priceValue: entry.priceValue,
          category: entry.category || "Menu",
          image: entry.image || null,
          qty: 1,
        },
      ];
    });
  };

  const updateQty = (name, delta) => {
    setItems((prev) =>
      prev
        .map((x) => (x.name === name ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0),
    );
  };

  const removeItem = (name) => {
    setItems((prev) => prev.filter((x) => x.name !== name));
  };

  const clearCart = () => setItems([]);

  const count = useMemo(
    () => items.reduce((sum, x) => sum + x.qty, 0),
    [items],
  );
  const subtotal = useMemo(
    () => items.reduce((sum, x) => sum + x.priceValue * x.qty, 0),
    [items],
  );

  const value = {
    items,
    open,
    setOpen,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    count,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
