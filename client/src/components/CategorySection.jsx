import { Box, Grid, Stack, Typography } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function CategorySection({ title, products, total = products.length }) {
  if (!products.length) return null;

  return (
    <Box component="section" sx={{ py: { xs: 3.5, md: 5 } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="end" gap={2} sx={{ mb: 2.5 }}>
        <Box>
          <Typography color="secondary" fontWeight={800} sx={{ letterSpacing: 1, fontSize: 13 }}>
            COLLECTION
          </Typography>
          <Typography variant="h4" sx={{ fontSize: { xs: 27, md: 34 } }}>
            {title}
          </Typography>
        </Box>
        <Typography color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
          Showing {products.length} of {total} products
        </Typography>
      </Stack>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4} key={product._id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
