
// src/Context/CartContext.jsx

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import {
  getCart as fetchCart,
  addToCart as addCartItemApi,
  updateCartItem,
  removeCartItem,
  clearCart as clearCartApi,
} from "../Api/userApi";

const CartContext = createContext();

// Smallest quantity allowed for a product
export const minQty = (p) => Math.max(10, Number(p.moq) || 0);

// Safe localStorage read
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

// Convert backend cart into { productId: quantity }
const mapCartToState = (backendCart, fallback = {}) => {
  if (!backendCart) return fallback;

  const items = Array.isArray(backendCart)
    ? backendCart
    : backendCart.items || backendCart.products || [];

  if (!Array.isArray(items)) return fallback;

  const cartState = {};

  items.forEach((item) => {
    const product =
      item.productId ||
      item.product ||
      item;

    const productId =
      typeof product === "object"
        ? product?._id || product?.id
        : product;

    const quantity = Number(item.quantity || 0);

    if (productId && quantity > 0) {
      cartState[String(productId)] = quantity;
    }
  });

  return cartState;
};

export function CartProvider({ children }) {
  // Cart: { productId: quantity }
  const [cart, setCart] = useState(() => read("cart", {}));

  // Products already seen on cart page
  const [seen, setSeen] = useState(() => read("cartSeen", []));

  // Fetch backend cart when app loads
  useEffect(() => {
    let active = true;

    const loadCart = async () => {
      try {
        const backendCart = await fetchCart();

        if (!active) return;

        const updatedCart = mapCartToState(backendCart, {});

        setCart(updatedCart);
      } catch (error) {
        console.error("Failed to fetch cart:", error);
      }
    };

    loadCart();

    return () => {
      active = false;
    };
  }, []);

  // Save cart and seen products in localStorage
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("cartSeen", JSON.stringify(seen));
    } catch (error) {
      console.error("Failed to save cart data:", error);
    }
  }, [cart, seen]);

  // Add product
  const addToCart = async (product) => {
    const productId = String(product.id || product._id || "");
    const quantity = minQty(product);

    if (!productId) {
      throw new Error("Product ID is missing");
    }

    try {
      const backendCart = await addCartItemApi(
        productId,
        quantity
      );

      setCart((currentCart) => {
        const fallback = {
          ...currentCart,
          [productId]: quantity,
        };

        return mapCartToState(backendCart, fallback);
      });

      // Mark this product as unseen again
      setSeen((prev) =>
        prev.filter((id) => String(id) !== productId)
      );
    } catch (error) {
      console.error("Add to cart API error:", error);
      throw error;
    }
  };

  // Increase or decrease product quantity
  const changeQty = async (product, delta) => {
    const productId = String(product.id || product._id || "");

    if (!productId) {
      throw new Error("Product ID is missing");
    }

    const currentQty = cart[productId] || 0;
    const nextQty = currentQty + delta;

    try {
      // Remove product when quantity goes below MOQ
      if (nextQty < minQty(product)) {
        const backendCart = await removeCartItem(productId);

        setCart((currentCart) => {
          const fallback = { ...currentCart };
          delete fallback[productId];

          return mapCartToState(backendCart, fallback);
        });

        setSeen((prev) =>
          prev.filter((id) => String(id) !== productId)
        );

        return;
      }

      const backendCart = await updateCartItem(
        productId,
        nextQty
      );

      setCart((currentCart) => {
        const fallback = {
          ...currentCart,
          [productId]: nextQty,
        };

        return mapCartToState(backendCart, fallback);
      });
    } catch (error) {
      console.error("Update cart API error:", error);
      throw error;
    }
  };

  // Remove product
  const removeFromCart = async (product) => {
    const productId = String(
      typeof product === "object"
        ? product.id || product._id || ""
        : product || ""
    );

    if (!productId) {
      throw new Error("Product ID is missing");
    }

    try {
      const backendCart = await removeCartItem(productId);

      setCart((currentCart) => {
        const fallback = { ...currentCart };

        delete fallback[productId];

        return mapCartToState(backendCart, fallback);
      });

      // Remove product from seen list
      setSeen((prev) =>
        prev.filter((id) => String(id) !== productId)
      );
    } catch (error) {
      console.error("Remove cart API error:", error);
      throw error;
    }
  };

  // Clear complete cart
  const clearCart = async () => {
    try {
      const backendCart = await clearCartApi();

      setCart(mapCartToState(backendCart, {}));
      setSeen([]);
    } catch (error) {
      console.error("Clear cart API error:", error);
      throw error;
    }
  };

  // Cart numbers
  const cartCount = Object.keys(cart).length;

  const unseenCount = Object.keys(cart).filter(
    (id) => !seen.includes(id)
  ).length;

  // Mark current cart products as seen
  const markCartSeen = useCallback(() => {
    setSeen(Object.keys(cart));
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
        cartCount,
        unseenCount,
        markCartSeen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);