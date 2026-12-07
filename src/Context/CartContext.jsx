import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

// smallest quantity allowed for a product
export const minQty = (p) => Math.max(10, Number(p.moq) || 0);

// safe read: broken or blocked storage will not crash the site
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function CartProvider({ children }) {
  // 1. The guest cart: { productId: quantity }
  const [cart, setCart] = useState(() => read("cart", {}));

  // 2. Products the customer has already seen in the cart page
  const [seen, setSeen] = useState(() => read("cartSeen", []));

  // 3. Save both in the browser, so refresh does not lose them
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("cartSeen", JSON.stringify(seen));
    } catch {
      // storage not available: the cart still works until refresh
    }
  }, [cart, seen]);

  // 4. Add to Cart button
  const addToCart = (p) => setCart((c) => ({ ...c, [p.id]: minQty(p) }));

  // 5. + and - buttons: below the minimum means remove the product
  const changeQty = (p, delta) =>
    setCart((c) => {
      const next = (c[p.id] || 0) + delta;
      const copy = { ...c };
      if (next < minQty(p)) delete copy[p.id];
      else copy[p.id] = next;
      return copy;
    });

  const removeFromCart = (p) =>
    setCart((c) => {
      const copy = { ...c };
      delete copy[p.id];
      return copy;
    });

  const clearCart = () => {
    setCart({});
    setSeen([]);
  };

  // 6. Numbers
  const cartCount = Object.keys(cart).length;
  const unseenCount = Object.keys(cart).filter((id) => !seen.includes(id)).length;

  // 7. Called when the cart page opens: everything is now "seen"
  const markCartSeen = () => setSeen(Object.keys(cart));

  return (
    <CartContext.Provider
      value={{ cart, addToCart, changeQty, removeFromCart, clearCart, cartCount, unseenCount, markCartSeen }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);