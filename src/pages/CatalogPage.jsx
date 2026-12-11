import { Box, Typography, Pagination, Stack } from "@mui/material";
import { useParams, useSearchParams } from "react-router-dom";
import { useShop } from "../context/useShop";
import { categoryNames, selectProducts, money } from "../utils/productUtils";
import ProductList from "../components/ProductList";
import CatalogControls from "../components/CatalogControls";
import LoadState from "../components/LoadState";
import NotFoundPage from "./NotFoundPage";

export default function CatalogPage({ favoritesOnly = false }) {
  const { categoryId } = useParams();
  const [params, setParams] = useSearchParams();
  const { products, favorites, loading, error, retry } = useShop();
  if (categoryId && !Object.hasOwn(categoryNames, categoryId))
    return <NotFoundPage />;
  const requestedCategory = params.get("category") ?? categoryId ?? "";
  const requestedSort = params.get("sort") || "default";
  const filters = {
    search: params.get("search") || "",
    category: Object.hasOwn(categoryNames, requestedCategory)
      ? requestedCategory
      : "",
    sort: ["default", "cheap", "expensive", "name"].includes(requestedSort)
      ? requestedSort
      : "default",
    available: params.get("available") === "true",
    favoritesOnly: favoritesOnly || params.get("favoritesOnly") === "true",
  };
  const selected = selectProducts(products, filters, favorites);
  const totalPages = Math.max(1, Math.ceil(selected.length / 6));
  const requestedPage = Number(params.get("page")) || 1;
  const page = Math.min(totalPages, Math.max(1, Math.trunc(requestedPage)));
  function change(key, value) {
    setParams(
      (old) => {
        const next = new URLSearchParams(old);
        next.set(key, String(value));
        next.delete("page");
        return next;
      },
      { replace: true },
    );
  }
  return (
    <>
      <Typography className="eyebrow">SHOPPROJECT / КОЛЛЕКЦИЯ</Typography>
      <Typography variant="h1" sx={{ mt: 1, mb: 3 }}>
        {favoritesOnly
          ? "Избранное"
          : categoryNames[categoryId] || "Каталог товаров"}
      </Typography>
      <Box className="catalog-layout">
        <Box component="aside" aria-label="Фильтры">
          <CatalogControls
            filters={filters}
            onChange={change}
            onReset={() => setParams({})}
            favoritesOnly={favoritesOnly}
          />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Stack
            direction="row"
            className="catalog-summary"
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Typography aria-live="polite">
              Найдено: {selected.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Средняя цена:{" "}
              {selected.length
                ? money(
                    selected.reduce((sum, p) => sum + p.price, 0) /
                      selected.length,
                  )
                : "—"}
            </Typography>
          </Stack>
          <LoadState loading={loading} error={error} retry={retry} />
          {!loading && !error && (
            <>
              <ProductList
                products={selected.slice((page - 1) * 6, page * 6)}
              />
              {totalPages > 1 && (
                <Pagination
                  aria-label="Страницы каталога"
                  count={totalPages}
                  page={page}
                  color="primary"
                  sx={{ mt: 4 }}
                  getItemAriaLabel={(type, n) =>
                    type === "page"
                      ? `Страница ${n}`
                      : type === "next"
                        ? "Следующая страница"
                        : "Предыдущая страница"
                  }
                  onChange={(_, n) =>
                    setParams((old) => {
                      const next = new URLSearchParams(old);
                      next.set("page", String(n));
                      return next;
                    })
                  }
                />
              )}
            </>
          )}
        </Box>
      </Box>
    </>
  );
}
