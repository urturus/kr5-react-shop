import {
  AppBar,
  Toolbar,
  Button,
  Badge,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import {
  ShoppingBagOutlined,
  FavoriteBorder,
  DarkModeOutlined,
  LightModeOutlined,
} from "@mui/icons-material";
import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/useShop";
import { cartTotals } from "../utils/productUtils";

export default function Header() {
  const { cart, products, promo, mode, setMode } = useShop();
  const { count } = cartTotals(cart, products, promo);
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar
        className="header-inner"
        sx={{ gap: 2, flexWrap: "wrap", py: 1 }}
      >
        <Typography component={Link} to="/" className="brand" variant="h6">
          <Box component="span" className="brand-mark">
            S
          </Box>
          ShopProject
          <Box
            component="span"
            sx={{ color: "text.secondary", fontWeight: 400 }}
          >
            {" "}
            / 05
          </Box>
        </Typography>
        <Box
          component="nav"
          aria-label="Главная навигация"
          className="header-nav"
        >
          <Button component={NavLink} to="/" end>
            Главная
          </Button>
          <Button component={NavLink} to="/catalog">
            Каталог
          </Button>
          <Button component={NavLink} to="/order">
            Заявка
          </Button>
        </Box>
        <Box className="header-actions">
          <IconButton component={Link} to="/favorites" aria-label="Избранное">
            <FavoriteBorder />
          </IconButton>
          <IconButton
            aria-label={
              mode === "light"
                ? "Включить тёмную тему"
                : "Включить светлую тему"
            }
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
          >
            {mode === "light" ? <DarkModeOutlined /> : <LightModeOutlined />}
          </IconButton>
          <Button
            component={Link}
            to="/cart"
            aria-label={`Корзина, товаров: ${count}`}
            startIcon={
              <Badge badgeContent={count} color="primary">
                <ShoppingBagOutlined />
              </Badge>
            }
          >
            Корзина
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
