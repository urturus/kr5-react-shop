import {
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  Stack,
} from "@mui/material";
import { categoryNames } from "../utils/productUtils";
export default function CatalogControls({
  filters,
  onChange,
  onReset,
  favoritesOnly,
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Stack spacing={2.5}>
        <TextField
          label="Поиск по названию"
          value={filters.search}
          onChange={(e) => onChange("search", e.target.value)}
          type="search"
        />
        <FormControl size="small" fullWidth>
          <InputLabel id="category-label">Категория</InputLabel>
          <Select
            labelId="category-label"
            label="Категория"
            value={filters.category}
            onChange={(e) => onChange("category", e.target.value)}
          >
            <MenuItem value="">Все категории</MenuItem>
            {Object.entries(categoryNames).map(([id, name]) => (
              <MenuItem key={id} value={id}>
                {name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" fullWidth>
          <InputLabel id="sort-label">Сортировка</InputLabel>
          <Select
            labelId="sort-label"
            label="Сортировка"
            value={filters.sort}
            onChange={(e) => onChange("sort", e.target.value)}
          >
            <MenuItem value="default">По умолчанию</MenuItem>
            <MenuItem value="cheap">Сначала дешевле</MenuItem>
            <MenuItem value="expensive">Сначала дороже</MenuItem>
            <MenuItem value="name">По названию</MenuItem>
          </Select>
        </FormControl>
        <FormControlLabel
          control={
            <Checkbox
              checked={filters.available}
              onChange={(e) => onChange("available", e.target.checked)}
            />
          }
          label="Только в наличии"
        />
        {!favoritesOnly && (
          <FormControlLabel
            control={
              <Checkbox
                checked={filters.favoritesOnly}
                onChange={(e) => onChange("favoritesOnly", e.target.checked)}
              />
            }
            label="Только избранное"
          />
        )}
        <Button variant="outlined" onClick={onReset}>
          Сбросить фильтры
        </Button>
      </Stack>
    </Paper>
  );
}
