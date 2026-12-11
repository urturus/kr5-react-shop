import { useEffect, useState } from "react";
import { ShopContext } from "./useShop";
import {
  readStorage,
  writeStorage,
  cleanCart,
  cleanFavorites,
} from "../utils/storage";
import useProducts from "../hooks/useProducts";

export function ShopProvider({ children }) {
  const data = useProducts();
  const [cart, setCart] = useState(() =>
    readStorage("kr5-cart", {}, cleanCart),
  );
  const [favorites, setFavorites] = useState(() =>
    readStorage("kr5-favorites", [], cleanFavorites),
  );
  const [promo, setPromo] = useState(() =>
    readStorage("kr5-promo", "", (v) => (v === "START10" ? v : "")),
  );
  const [mode, setMode] = useState(() =>
    readStorage("kr5-theme", "light", (v) => (v === "dark" ? v : "light")),
  );
  const [notice, setNotice] = useState("");
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const results = [
      writeStorage("kr5-cart", cart),
      writeStorage("kr5-favorites", favorites),
      writeStorage("kr5-promo", promo),
      writeStorage("kr5-theme", mode),
    ];
    Promise.resolve().then(() => setStorageError(results.some((ok) => !ok)));
  }, [cart, favorites, promo, mode]);
  function addToCart(product) {
    if (!product.isAvailable) return;
    setCart((old) => ({
      ...old,
      [product.id]: Math.min(99, (old[product.id] || 0) + 1),
    }));
    setNotice(`${product.title} — в корзине`);
  }
  function setQuantity(id, quantity) {
    setCart((old) => {
      const next = { ...old };
      if (quantity <= 0) delete next[id];
      else next[id] = Math.min(99, Math.max(1, Math.trunc(quantity) || 1));
      return next;
    });
  }
  function toggleFavorite(id) {
    setFavorites((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  }
  return (
    <ShopContext.Provider
      value={{
        ...data,
        cart,
        favorites,
        promo,
        setPromo,
        mode,
        setMode,
        notice,
        setNotice,
        storageError,
        addToCart,
        setQuantity,
        toggleFavorite,
        clearCart: () => {
          setCart({});
          setPromo("");
        },
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
