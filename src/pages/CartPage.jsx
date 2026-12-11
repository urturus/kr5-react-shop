import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  TextField,
  Stack,
  Alert,
  Divider,
} from "@mui/material";
import { Add, Remove, DeleteOutline } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useShop } from "../context/useShop";
import { cartTotals, money, imageUrl } from "../utils/productUtils";
import LoadState from "../components/LoadState";

export default function CartPage() {
  const {
    cart,
    products,
    promo,
    setPromo,
    setQuantity,
    loading,
    error,
    retry,
  } = useShop();
  const [code, setCode] = useState(promo);
  const [message, setMessage] = useState("");
  const totals = cartTotals(cart, products, promo);
  function applyPromo(e) {
    e.preventDefault();
    const valid = code.trim().toUpperCase() === "START10";
    setPromo(valid ? "START10" : "");
    setMessage(
      valid
        ? "Скидка 10% применена."
        : "Промокод не найден. Попробуйте START10.",
    );
  }
  return (
    <>
      <Typography className="eyebrow">ВАШ ВЫБОР</Typography>
      <Typography variant="h1" sx={{ mt: 1, mb: 4 }}>
        Корзина
      </Typography>
      <LoadState loading={loading} error={error} retry={retry} />
      {!loading &&
        !error &&
        (!totals.lines.length ? (
          <Box className="empty-state">
            <Typography variant="h2">В корзине пока пусто</Typography>
            <Typography sx={{ my: 2 }} color="text.secondary">
              Добавьте то, что сделает ваш день удобнее.
            </Typography>
            <Button component={Link} to="/catalog" variant="contained">
              Перейти в каталог
            </Button>
          </Box>
        ) : (
          <Box className="cart-layout">
            <Stack spacing={2}>
              {totals.lines.map(({ product, quantity }) => (
                <Paper
                  key={product.id}
                  variant="outlined"
                  className="cart-line"
                >
                  <img
                    src={imageUrl(product.image)}
                    alt=""
                    width="120"
                    height="90"
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography component="h2" variant="h3">
                      <Link
                        className="product-title"
                        to={`/catalog/${product.id}`}
                      >
                        {product.title}
                      </Link>
                    </Typography>
                    <Typography color="text.secondary">
                      {money(product.price)} за шт.
                    </Typography>
                    <Stack direction="row" alignItems="center" sx={{ mt: 1 }}>
                      <IconButton
                        aria-label={`Уменьшить количество: ${product.title}`}
                        disabled={quantity <= 1}
                        onClick={() => setQuantity(product.id, quantity - 1)}
                      >
                        <Remove />
                      </IconButton>
                      <Typography
                        aria-label={`Количество: ${product.title}`}
                        sx={{ minWidth: 32, textAlign: "center" }}
                      >
                        {quantity}
                      </Typography>
                      <IconButton
                        aria-label={`Увеличить количество: ${product.title}`}
                        disabled={quantity >= 99}
                        onClick={() => setQuantity(product.id, quantity + 1)}
                      >
                        <Add />
                      </IconButton>
                      <IconButton
                        aria-label={`Удалить: ${product.title}`}
                        onClick={() => setQuantity(product.id, 0)}
                      >
                        <DeleteOutline />
                      </IconButton>
                    </Stack>
                  </Box>
                  <Typography fontWeight={700}>
                    {money(product.price * quantity)}
                  </Typography>
                </Paper>
              ))}
            </Stack>
            <Paper variant="outlined" sx={{ p: 3, alignSelf: "start" }}>
              <Typography variant="h2" component="h2" sx={{ mb: 3 }}>
                Ваш заказ
              </Typography>
              <Box className="row">
                <Typography>Товары ({totals.count})</Typography>
                <Typography>{money(totals.subtotal)}</Typography>
              </Box>
              <Box className="row" sx={{ my: 1 }}>
                <Typography>Скидка</Typography>
                <Typography>−{money(totals.discount)}</Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box className="row">
                <Typography fontWeight={700}>Итого</Typography>
                <Typography component="p" variant="h6" fontWeight={700}>
                  {money(totals.total)}
                </Typography>
              </Box>
              <Box component="form" onSubmit={applyPromo} sx={{ my: 3 }}>
                <TextField
                  label="Промокод"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <Button type="submit" sx={{ mt: 1 }}>
                  Применить
                </Button>
                {message && (
                  <Alert severity={promo ? "success" : "info"}>{message}</Alert>
                )}
              </Box>
              <Button
                component={Link}
                to="/order?cart=1"
                variant="contained"
                fullWidth
              >
                Оформить заявку
              </Button>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 2 }}
              >
                Учебный промокод: START10
              </Typography>
            </Paper>
          </Box>
        ))}
    </>
  );
}
