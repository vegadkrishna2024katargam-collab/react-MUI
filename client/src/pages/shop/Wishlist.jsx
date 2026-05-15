import { Grid, Typography } from '@mui/material';
import PageShell from '../../components/PageShell.jsx';
import ProductCard from '../../components/ProductCard.jsx';
import { featuredProducts } from '../../utils/data.js';

export default function Wishlist() {
  return (
    <PageShell>
      <Typography variant="h3" mb={3}>Wishlist</Typography>
      <Grid container spacing={3}>{featuredProducts.slice(0, 3).map((product) => <Grid item xs={12} sm={6} md={4} key={product._id}><ProductCard product={product} /></Grid>)}</Grid>
    </PageShell>
  );
}
