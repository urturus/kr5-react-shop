export const categoryNames = {
  audio: "Аудио",
  work: "Периферия",
  desk: "Рабочее место",
};
export const money = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
export const imageUrl = (image) => `${import.meta.env.BASE_URL}${image}`;

export function selectProducts(
  products,
  {
    search = "",
    category = "",
    sort = "default",
    available = false,
    favoritesOnly = false,
  },
  favorites = [],
) {
  const query = search.trim().toLocaleLowerCase("ru");
  const selected = products.filter(
    (p) =>
      p.title.toLocaleLowerCase("ru").includes(query) &&
      (!category || p.category === category) &&
      (!available || p.isAvailable) &&
      (!favoritesOnly || favorites.includes(p.id)),
  );
  const sorts = {
    cheap: (a, b) => a.price - b.price,
    expensive: (a, b) => b.price - a.price,
    name: (a, b) => a.title.localeCompare(b.title, "ru"),
  };
  return sorts[sort] ? selected.sort(sorts[sort]) : selected;
}

export function cartTotals(cart, products, promo) {
  const lines = products
    .filter((p) => p.isAvailable && cart[p.id])
    .map((product) => ({ product, quantity: cart[product.id] }));
  const subtotal = lines.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0,
  );
  const discount = promo === "START10" ? Math.round(subtotal * 0.1) : 0;
  return {
    lines,
    subtotal,
    discount,
    total: subtotal - discount,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
  };
}
