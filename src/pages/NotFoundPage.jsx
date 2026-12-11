import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
export default function NotFoundPage({ product = false }) {
  return (
    <Box className="empty-state">
      <Typography className="eyebrow">404</Typography>
      <Typography variant="h1" sx={{ my: 2 }}>
        {product ? "Товар не найден" : "Страница не найдена"}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Возможно, адрес изменился. В каталоге найдётся что-то интересное.
      </Typography>
      <Button variant="contained" component={Link} to="/catalog">
        В каталог
      </Button>
    </Box>
  );
}
