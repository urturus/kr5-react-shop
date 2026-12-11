import { Box, Button, Typography, Stack, Paper } from "@mui/material";
import {
  ArrowForward,
  HeadphonesOutlined,
  KeyboardOutlined,
  LightOutlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useShop } from "../context/useShop";
import ProductList from "../components/ProductList";
import LoadState from "../components/LoadState";
import { imageUrl } from "../utils/productUtils";

export default function HomePage() {
  const { products, loading, error, retry } = useShop();
  return (
    <>
      <Box className="hero">
        <Box className="hero-copy">
          <Typography className="eyebrow">ТЕХНИКА ДЛЯ ВАШЕГО РИТМА</Typography>
          <Typography variant="h1" sx={{ my: 2 }}>
            Меньше лишнего.
            <br />
            Больше удобства.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 430, mb: 3 }}>
            Звук, периферия и детали рабочего места. Соберите пространство, в
            котором приятно быть собой.
          </Typography>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
          >
            Смотреть каталог
          </Button>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
            09 товаров · 03 категории · один удобный магазин
          </Typography>
        </Box>
        <Box className="hero-visual">
          <img
            src={imageUrl("images/product-1-960.webp")}
            alt="Наушники Air Studio"
            width="960"
            height="720"
          />
          <Box className="hero-caption">
            <Typography variant="caption">В ФОКУСЕ</Typography>
            <Typography component="p" variant="h6">
              Air Studio
            </Typography>
            <Typography variant="body2">
              Ваше пространство. Ваш звук.
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box className="category-grid" sx={{ my: 4 }}>
        {[
          [
            "audio",
            "Аудио",
            "Музыка без отвлечений",
            <HeadphonesOutlined key="audio" />,
          ],
          [
            "work",
            "Периферия",
            "Каждое движение — точнее",
            <KeyboardOutlined key="work" />,
          ],
          [
            "desk",
            "Рабочее место",
            "Порядок в деталях",
            <LightOutlined key="desk" />,
          ],
        ].map(([id, title, caption, icon]) => (
          <Paper
            component={Link}
            to={`/category/${id}`}
            key={id}
            className="category-tile"
            variant="outlined"
          >
            {icon}
            <Box>
              <Typography variant="h3" component="h2">
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {caption}
              </Typography>
            </Box>
            <ArrowForward />
          </Paper>
        ))}
      </Box>
      <Stack
        direction="row"
        className="section-title"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography className="eyebrow">ПОДБОРКА МАГАЗИНА</Typography>
          <Typography variant="h2">Начните с главного</Typography>
        </Box>
        <Button component={Link} to="/catalog" endIcon={<ArrowForward />}>
          Все товары
        </Button>
      </Stack>
      <LoadState loading={loading} error={error} retry={retry} />
      {!loading && !error && <ProductList products={products.slice(0, 3)} />}
    </>
  );
}
