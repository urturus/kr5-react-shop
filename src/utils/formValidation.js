export const emptyForm = {
  name: "",
  email: "",
  phone: "",
  productId: "",
  comment: "",
  consent: false,
};
export function cleanDraft(value) {
  if (!value || typeof value !== "object") return { ...emptyForm };
  return Object.fromEntries(
    Object.entries(emptyForm).map(([key, fallback]) => [
      key,
      key === "consent"
        ? false
        : typeof value[key] === "string"
          ? value[key].slice(0, key === "comment" ? 1000 : 150)
          : fallback,
    ]),
  );
}
export function validateOrderForm(form, products, hasCart = false) {
  const errors = {};
  if (form.name.trim().length < 2)
    errors.name = "Введите имя: минимум 2 символа.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Введите e-mail, например name@example.com.";
  const digits = form.phone.replace(/\D/g, "");
  if (
    !/^\+?[\d\s()-]+$/.test(form.phone) ||
    digits.length < 10 ||
    digits.length > 15
  )
    errors.phone = "Введите телефон: от 10 до 15 цифр.";
  if (
    !hasCart &&
    !products.some((p) => p.id === Number(form.productId) && p.isAvailable)
  )
    errors.productId = "Выберите товар в наличии.";
  if (form.comment.length > 1000) errors.comment = "Не больше 1000 символов.";
  if (!form.consent) errors.consent = "Подтвердите согласие.";
  return errors;
}
