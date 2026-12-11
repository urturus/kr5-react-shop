import { Alert, Button, Box, Skeleton } from "@mui/material";
export default function LoadState({ loading, error, retry }) {
  if (error)
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={retry}>
            Повторить
          </Button>
        }
      >
        {error}
      </Alert>
    );
  if (loading)
    return (
      <Box role="status" aria-label="Загрузка товаров" className="product-grid">
        {[1, 2, 3].map((id) => (
          <Skeleton key={id} variant="rounded" height={360} />
        ))}
      </Box>
    );
  return null;
}
