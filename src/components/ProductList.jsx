import { Box, Typography } from "@mui/material";
import ProductCard from "./ProductCard";
export default function ProductList({ products }) {
  return products.length ? (
    <Box className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Box>
  ) : (
    <Box className="empty-state">
      <Typography variant="h3" component="h2">
        Ничего не найдено
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>
        Измените запрос или сбросьте фильтры.
      </Typography>
    </Box>
  );
}
