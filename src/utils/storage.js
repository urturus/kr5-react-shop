export function readStorage(key, fallback, validate = (value) => value) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : validate(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function cleanCart(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      ([id, count]) =>
        /^[1-9]\d*$/.test(id) &&
        Number.isSafeInteger(Number(id)) &&
        Number.isInteger(count) &&
        count >= 1 &&
        count <= 99,
    ),
  );
}
export const cleanFavorites = (value) =>
  Array.isArray(value)
    ? [...new Set(value.filter((id) => Number.isSafeInteger(id) && id > 0))]
    : [];
