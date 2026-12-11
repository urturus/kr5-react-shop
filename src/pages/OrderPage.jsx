import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import { useShop } from "../context/useShop";
import { cartTotals, money } from "../utils/productUtils";
import {
  emptyForm,
  cleanDraft,
  validateOrderForm,
} from "../utils/formValidation";
import { readStorage, writeStorage } from "../utils/storage";
import { submitOrder } from "../api/ordersApi";
import FormField from "../components/FormField";
import LoadState from "../components/LoadState";

export default function OrderPage() {
  const { products, cart, promo, clearCart, loading, error, retry } = useShop();
  const [params] = useSearchParams();
  const fromCart = params.get("cart") === "1";
  const totals = cartTotals(cart, products, promo);
  const [form, setForm] = useState(() => ({
    ...readStorage("kr5-order-draft", emptyForm, cleanDraft),
    ...(params.get("product") ? { productId: params.get("product") } : {}),
  }));
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("idle");
  const [receipt, setReceipt] = useState(null);
  const [saveError, setSaveError] = useState(false);
  const errors = submitted
    ? validateOrderForm(form, products, fromCart && totals.count > 0)
    : {};
  useEffect(() => {
    const hasDraft = Object.entries(form).some(
      ([key, value]) => key !== "consent" && Boolean(value),
    );
    const saved = writeStorage(
      "kr5-order-draft",
      status === "success" || !hasDraft ? null : { ...form, consent: false },
    );
    Promise.resolve().then(() => setSaveError(!saved));
  }, [form, status]);
  function handleFieldChange(e) {
    const { name, value, checked, type } = e.target;
    setForm((old) => ({
      ...old,
      [name]: type === "checkbox" ? checked : value,
    }));
    setStatus("idle");
  }
  function clearDraft() {
    setForm({ ...emptyForm });
    setSubmitted(false);
    setStatus("idle");
    setReceipt(null);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    setSubmitted(true);
    const validation = validateOrderForm(
      form,
      products,
      fromCart && totals.count > 0,
    );
    if (Object.keys(validation).length) {
      document.getElementById(`order-${Object.keys(validation)[0]}`)?.focus();
      return;
    }
    if (fromCart && !totals.count) return;
    setStatus("sending");
    try {
      const result = await submitOrder({
        ...form,
        items: fromCart
          ? totals.lines
          : [
              {
                product: products.find((p) => p.id === Number(form.productId)),
                quantity: 1,
              },
            ],
      });
      setReceipt(result);
      setStatus("success");
      setForm({ ...emptyForm });
      setSubmitted(false);
      if (fromCart) clearCart();
    } catch {
      setStatus("error");
    }
  }
  return (
    <>
      <Typography className="eyebrow">ПОЧТИ ГОТОВО</Typography>
      <Typography variant="h1" sx={{ mt: 1, mb: 3 }}>
        Заявка на заказ
      </Typography>
      <LoadState loading={loading} error={error} retry={retry} />
      {status === "success" ? (
        <Paper variant="outlined" className="empty-state">
          <Typography variant="h2">Заявка подготовлена</Typography>
          <Alert severity="success" sx={{ my: 3 }}>
            {receipt.name}, номер вашей учебной заявки: {receipt.id}. Данные
            никуда не отправлены, оплата не требуется.
          </Alert>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться в каталог
          </Button>
        </Paper>
      ) : (
        !loading &&
        !error && (
          <Box className="order-layout">
            <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Форма заявки"
              >
                <Stack spacing={1}>
                  <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
                    Контактные данные
                  </Typography>
                  <FormField
                    name="name"
                    label="Имя"
                    value={form.name}
                    onChange={handleFieldChange}
                    error={errors.name}
                    autoComplete="name"
                    required
                    disabled={status === "sending"}
                    slotProps={{ htmlInput: { maxLength: 150 } }}
                  />
                  <FormField
                    name="email"
                    label="E-mail"
                    type="email"
                    value={form.email}
                    onChange={handleFieldChange}
                    error={errors.email}
                    autoComplete="email"
                    required
                    disabled={status === "sending"}
                    slotProps={{ htmlInput: { maxLength: 150 } }}
                  />
                  <FormField
                    name="phone"
                    label="Телефон"
                    type="tel"
                    value={form.phone}
                    onChange={handleFieldChange}
                    error={errors.phone}
                    autoComplete="tel"
                    required
                    disabled={status === "sending"}
                    slotProps={{ htmlInput: { maxLength: 30 } }}
                  />
                  {!fromCart && (
                    <FormField
                      name="productId"
                      label="Товар"
                      select
                      value={
                        products.some(
                          (p) =>
                            p.isAvailable && String(p.id) === form.productId,
                        )
                          ? form.productId
                          : ""
                      }
                      onChange={handleFieldChange}
                      error={errors.productId}
                      required
                      disabled={status === "sending"}
                    >
                      <MenuItem value="">Выберите товар</MenuItem>
                      {products
                        .filter((p) => p.isAvailable)
                        .map((p) => (
                          <MenuItem key={p.id} value={String(p.id)}>
                            {p.title} · {money(p.price)}
                          </MenuItem>
                        ))}
                    </FormField>
                  )}
                  <FormField
                    name="comment"
                    label="Комментарий"
                    value={form.comment}
                    onChange={handleFieldChange}
                    error={errors.comment}
                    multiline
                    minRows={3}
                    disabled={status === "sending"}
                    slotProps={{ htmlInput: { maxLength: 1000 } }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        id="order-consent"
                        name="consent"
                        checked={form.consent}
                        onChange={handleFieldChange}
                        disabled={status === "sending"}
                        slotProps={{
                          input: {
                            "aria-describedby": errors.consent
                              ? "consent-error"
                              : undefined,
                            "aria-invalid": Boolean(errors.consent),
                          },
                        }}
                      />
                    }
                    label="Согласен на обработку данных учебной заявки"
                  />
                  {errors.consent && (
                    <Typography
                      id="consent-error"
                      color="error"
                      variant="body2"
                    >
                      {errors.consent}
                    </Typography>
                  )}
                  {Object.keys(errors).length > 0 && (
                    <Alert severity="error">Проверьте выделенные поля.</Alert>
                  )}
                  {status === "error" && (
                    <Alert severity="error">
                      Не удалось подготовить заявку. Попробуйте ещё раз.
                    </Alert>
                  )}
                  {saveError && (
                    <Alert severity="warning">
                      Черновик не сохраняется: хранилище браузера недоступно.
                    </Alert>
                  )}
                  <Button
                    variant="contained"
                    type="submit"
                    disabled={
                      status === "sending" || (fromCart && !totals.count)
                    }
                  >
                    {status === "sending"
                      ? "Подготовка заявки…"
                      : "Подготовить заявку"}
                  </Button>
                  <Button onClick={clearDraft} disabled={status === "sending"}>
                    Очистить черновик
                  </Button>
                </Stack>
              </Box>
            </Paper>
            <Box>
              <Paper variant="outlined" sx={{ p: 3 }}>
                <Typography variant="h3" component="h2">
                  {fromCart ? "Состав заказа" : "Удобно продолжить позже"}
                </Typography>
                {fromCart ? (
                  <>
                    {totals.lines.map(({ product, quantity }) => (
                      <Typography key={product.id} sx={{ mt: 2 }}>
                        {product.title} × {quantity}
                      </Typography>
                    ))}
                    <Typography fontWeight={700} sx={{ mt: 3 }}>
                      Итого: {money(totals.total)}
                    </Typography>
                    {!totals.count && (
                      <Alert severity="info" sx={{ mt: 2 }}>
                        Корзина пуста. Добавьте товары в каталоге.
                      </Alert>
                    )}
                  </>
                ) : (
                  <Typography color="text.secondary" sx={{ mt: 2 }}>
                    Черновик автоматически сохраняется в этом браузере. После
                    успешной подготовки заявки он удаляется.
                  </Typography>
                )}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 3 }}
                >
                  Это учебная форма с имитацией отправки. Используйте тестовые
                  контактные данные.
                </Typography>
              </Paper>
            </Box>
          </Box>
        )
      )}
    </>
  );
}
