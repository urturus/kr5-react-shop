const endpoint =
  import.meta.env?.VITE_PRODUCTS_URL ||
  `${import.meta.env?.BASE_URL || "/"}products.json`;

export function validateProducts(data) {
  const ids = new Set();
  if (
    !Array.isArray(data) ||
    data.some((p) => {
      if (
        !p ||
        !Number.isSafeInteger(p.id) ||
        p.id < 1 ||
        ids.has(p.id) ||
        typeof p.title !== "string" ||
        !p.title.trim() ||
        typeof p.description !== "string" ||
        !["audio", "work", "desk"].includes(p.category) ||
        !Number.isFinite(p.price) ||
        p.price < 0 ||
        typeof p.isAvailable !== "boolean" ||
        !Number.isFinite(p.rating) ||
        p.rating < 0 ||
        p.rating > 5 ||
        typeof p.image !== "string" ||
        !/^images\/[\w.-]+\.(webp|png|jpg)$/.test(p.image)
      )
        return true;
      ids.add(p.id);
      return false;
    })
  )
    throw new Error("Получены некорректные данные каталога.");
  return data;
}

export async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok)
    throw new Error(`Не удалось загрузить каталог (${response.status}).`);
  return response.json();
}

export async function getProducts(options) {
  return validateProducts(await requestJson(endpoint, options));
}

export async function getProductById(productId, options) {
  if (!/^[1-9]\d*$/.test(String(productId))) return null;
  return (
    (await getProducts(options)).find((p) => p.id === Number(productId)) ?? null
  );
}
