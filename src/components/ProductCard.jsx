import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import { Favorite, FavoriteBorder, ArrowForward } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useShop } from "../context/useShop";
import { categoryNames, imageUrl, money } from "../utils/productUtils";

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart } = useShop();
  const saved = favorites.includes(product.id);
  return (
    <Card component="article" className="product-card">
      <Box className="product-media">
        <Link to={`/catalog/${product.id}`} tabIndex={-1} aria-hidden="true">
          <img
            src={imageUrl(product.image)}
            alt=""
            loading="lazy"
            width="480"
            height="360"
          />
        </Link>
        <IconButton
          className="favorite-button"
          aria-label={`${saved ? "Убрать из избранного" : "В избранное"}: ${product.title}`}
          aria-pressed={saved}
          onClick={() => toggleFavorite(product.id)}
        >
          {saved ? <Favorite color="primary" /> : <FavoriteBorder />}
        </IconButton>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box className="row" sx={{ mb: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {categoryNames[product.category]}
          </Typography>
          <Typography variant="caption">★ {product.rating}</Typography>
        </Box>
        <Typography component="h3" variant="h3">
          <Link className="product-title" to={`/catalog/${product.id}`}>
            {product.title}
          </Link>
        </Typography>
        <Typography
          color="text.secondary"
          variant="body2"
          sx={{ mt: 1, mb: 2 }}
        >
          {product.description}
        </Typography>
        <Box className="row">
          <Typography component="p" variant="h6" fontWeight={700}>
            {money(product.price)}
          </Typography>
          <Chip
            label={product.isAvailable ? "В наличии" : "Нет в наличии"}
            size="small"
            variant="outlined"
            color={product.isAvailable ? "success" : "default"}
          />
        </Box>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          fullWidth
          variant="contained"
          disabled={!product.isAvailable}
          onClick={() => addToCart(product)}
        >
          В корзину
        </Button>
        <IconButton
          component={Link}
          to={`/catalog/${product.id}`}
          aria-label={`Подробнее: ${product.title}`}
        >
          <ArrowForward />
        </IconButton>
      </CardActions>
    </Card>
  );
}
