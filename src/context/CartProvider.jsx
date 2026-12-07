import { useEffect, useCallback, useMemo, useState } from "react";
import { CartContext } from "./cart-context.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useAuth } from "../hooks/useAuth.js";
import { toggleFavourite as toggleFavouriteState } from "../features.js";
import {
  subscribeToFavourites,
  addFavourite,
  removeFavourite,
} from "../services/favourites.js";

export function CartProvider({ children }) {
  const { user } = useAuth();

  const [cart, setCart] = useLocalStorage("campuseats-cart", []);
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    setFavourites([]);

    if (!user) return;

    const unsubscribe = subscribeToFavourites(user.uid, setFavourites, (err) =>
      console.error("Favourites error:", err),
    );

    return unsubscribe;
  }, [user?.uid]);

  // useCallback: keep the same function between renders
  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existing = prev.find((line) => line.item.id === item.id);

        if (existing) {
          return prev.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }

        return [...prev, { item, qty: 1 }];
      });
    },
    [setCart],
  );

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [setCart],
  );

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId));
    },
    [setCart],
  );

  // Clear cart after placing an order
  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  // Toggle Favourite Items
  const toggleFavourite = useCallback(
    async (itemId) => {
      if (!user) return;

      try {
        const updatedFavourites = toggleFavouriteState(favourites, itemId);

        if (updatedFavourites.includes(itemId)) {
          await addFavourite(user.uid, itemId);
        } else {
          await removeFavourite(user.uid, itemId);
        }
      } catch (error) {
        console.error("Could not update favourite:", error);
      }
    },
    [user, favourites],
  );
  // useMemo: create a new value only when dependencies change
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0,
    );

    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      favourites: user ? favourites : [],
      toggleFavourite,
    };
  }, [
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    favourites,
    user,
    toggleFavourite,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
