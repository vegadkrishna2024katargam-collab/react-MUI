import { InputAdornment, MenuItem, Stack, TextField } from '@mui/material';
import { Category, Search, Sort } from '@mui/icons-material';
import { shopCategories } from '../data/products.js';

export default function FilterBar({ filters, onChange }) {
  const update = (key) => (event) => onChange({ ...filters, [key]: event.target.value });

  return (
    <Stack
      className="glass"
      direction={{ xs: 'column', md: 'row' }}
      gap={2}
      sx={{
        p: { xs: 2, sm: 2.5, md: 3 },
        borderRadius: 4,
        boxShadow: '0 24px 70px rgba(2, 6, 23, 0.42)',
        position: 'relative',
        zIndex: 2
      }}
    >
      <TextField
        fullWidth
        label="Search products"
        value={filters.search}
        onChange={update('search')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search color="secondary" />
            </InputAdornment>
          )
        }}
      />
      <TextField
        select
        fullWidth
        label="Category"
        value={filters.category}
        onChange={update('category')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Category color="secondary" />
            </InputAdornment>
          )
        }}
      >
        <MenuItem value="">All Categories</MenuItem>
        {shopCategories.map((category) => (
          <MenuItem key={category} value={category}>{category}</MenuItem>
        ))}
      </TextField>
      <TextField
        select
        fullWidth
        label="Sort"
        value={filters.sort}
        onChange={update('sort')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Sort color="secondary" />
            </InputAdornment>
          )
        }}
      >
        <MenuItem value="newest">Newest</MenuItem>
        <MenuItem value="price-asc">Price Low to High</MenuItem>
        <MenuItem value="price-desc">Price High to Low</MenuItem>
        <MenuItem value="rating">Top Rated</MenuItem>
      </TextField>
    </Stack>
  );
}
