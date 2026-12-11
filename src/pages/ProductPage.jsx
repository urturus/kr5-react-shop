import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  Stack,
  Breadcrumbs,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import { useShop } from "../context/useShop";
import { categoryNames, money, imageUrl } from "../utils/productUtils";
import LoadState from "../components/LoadState";
import NotFoundPage from "./NotFoundPage";

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const { addToCart, favorites, toggleFavorite } = useShop();
  useEffect(() => {
    const controller = new AbortController();
    Promise.resolve().then(() => {
      if (controller.signal.aborted) return;
      setLoading(true);
      setError("");
      getProductById(productId, { signal: controller.signal })
        .then((data) => {
          if (!controller.signal.aborted) setProduct(data);
        })
        .catch((err) => {
          if (!controller.signal.aborted) setError(err.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    });
    return () => controller.abort();
  }, [productId, attempt]);
  if (loading || error)
    return (
      <>
        <Typography variant="h1" sx={{ mb: 3 }}>
          Товар
        </Typography>
        <LoadState
          loading={loading}
          error={error}
          retry={() => setAttempt((n) => n + 1)}
        />
      </>
    );
  if (!product) return <NotFoundPage product />;
  return (
    <>
      <Breadcrumbs aria-label="Навигационная цепочка" sx={{ mb: 3 }}>
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <Typography>{product.title}</Typography>
      </Breadcrumbs>
      <Box className="product-detail">
        <Box className="detail-image">
          <img
            src={imageUrl(product.image.replace("-480", "-960"))}
            alt={product.title}
            width="960"
            height="720"
          />
        </Box>
        <Box>
          <Typography className="eyebrow">
            {categoryNames[product.category]}
          </Typography>
          <Typography variant="h1" sx={{ my: 2 }}>
            {product.title}
          </Typography>
          <Stack direction="row" gap={2} alignItems="center" sx={{ mb: 3 }}>
            <Chip
              label={product.isAvailable ? "В наличии" : "Нет в наличии"}
              color={product.isAvailable ? "success" : "default"}
              variant="outlined"
            />
            <Typography>★ {product.rating} / 5</Typography>
          </Stack>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {product.description}
          </Typography>
          <Typography variant="h2" component="p" sx={{ mb: 3 }}>
            {money(product.price)}
          </Typography>
          <Stack spacing={1.5}>
            <Button
              variant="contained"
              size="large"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product)}
            >
              В корзину
            </Button>
            <Button
              component={Link}
              to={`/order?product=${product.id}`}
              variant="outlined"
              disabled={!product.isAvailable}
            >
              Оформить заявку
            </Button>
            <Button
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={favorites.includes(product.id)}
            >
              {favorites.includes(product.id)
                ? "Убрать из избранного"
                : "В избранное"}
            </Button>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
            Учебный магазин. Заказы и оплата не отправляются.
          </Typography>
        </Box>
      </Box>
    </>
  );
}
