import { useEffect, useState } from "react";
import { getProducts } from "../api/productsApi";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    Promise.resolve().then(() => {
      if (controller.signal.aborted) return;
      setLoading(true);
      setError("");
      getProducts({ signal: controller.signal })
        .then((data) => {
          if (!controller.signal.aborted) setProducts(data);
        })
        .catch((err) => {
          if (!controller.signal.aborted)
            setError(err.message || "Ошибка соединения.");
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    });
    return () => controller.abort();
  }, [attempt]);
  return { products, loading, error, retry: () => setAttempt((n) => n + 1) };
}
