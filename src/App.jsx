import { useEffect, useMemo } from "react";
import { HashRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Box,
  Typography,
  Alert,
  Snackbar,
} from "@mui/material";
import { ShopProvider } from "./context/ShopContext";
import { useShop } from "./context/useShop";
import { muiTheme } from "./theme/muiTheme";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

function RouteFocus() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus();
    document.title = `ShopProject — ${pathname === "/" ? "Техника для вашего ритма" : pathname.startsWith("/catalog") ? "Каталог" : pathname === "/cart" ? "Корзина" : pathname === "/order" ? "Заявка" : pathname === "/favorites" ? "Избранное" : "Магазин"}`;
  }, [pathname]);
  return null;
}

function Layout() {
  const { mode, notice, setNotice, storageError } = useShop();
  const theme = useMemo(() => muiTheme(mode), [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <a
          className="skip-link"
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("main-content")?.focus();
          }}
        >
          К содержимому
        </a>
        <Header />
        <RouteFocus />
        <Container
          component="main"
          id="main-content"
          tabIndex={-1}
          maxWidth="lg"
          sx={{ py: { xs: 3, md: 5 }, minHeight: "75vh" }}
        >
          {storageError && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              Хранилище браузера недоступно. Изменения сохраняются только до
              перезагрузки.
            </Alert>
          )}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/category/:categoryId" element={<CatalogPage />} />
            <Route path="/favorites" element={<CatalogPage favoritesOnly />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
        <Box
          component="footer"
          sx={{ borderTop: 1, borderColor: "divider", py: 4 }}
        >
          <Container maxWidth="lg" className="row">
            <Box>
              <Typography fontWeight={700}>ShopProject</Typography>
              <Typography variant="body2" color="text.secondary">
                Учебный магазин техники и аксессуаров
              </Typography>
            </Box>
            <Typography component={Link} to="/catalog" variant="body2">
              Открыть каталог →
            </Typography>
          </Container>
        </Box>
        <Snackbar
          open={Boolean(notice)}
          autoHideDuration={3500}
          onClose={() => setNotice("")}
        >
          <Alert severity="success" onClose={() => setNotice("")}>
            {notice}
          </Alert>
        </Snackbar>
      </HashRouter>
    </ThemeProvider>
  );
}
export default function App() {
  return (
    <ShopProvider>
      <Layout />
    </ShopProvider>
  );
}
