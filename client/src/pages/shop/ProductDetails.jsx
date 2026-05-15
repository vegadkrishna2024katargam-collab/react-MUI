import { Box, Card, CardContent, Grid, Rating, Stack, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import PageShell from '../../components/PageShell.jsx';
import ProductCard from '../../components/ProductCard.jsx';
import GradientButton from '../../components/GradientButton.jsx';
import SectionHeader from '../../components/SectionHeader.jsx';
import { addToCart } from '../../redux/cartSlice.js';
import { featuredProducts } from '../../utils/data.js';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = featuredProducts.find((item) => item._id === id) || featuredProducts[0];

  const add = () => {
    dispatch(addToCart(product));
    toast.success('Added to cart');
  };

  return (
    <PageShell>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}><Box className="product-media" sx={{ minHeight: 460, borderRadius: 5, display: 'grid', placeItems: 'center' }}><Typography variant="h3">{product.brand}</Typography></Box></Grid>
        <Grid item xs={12} md={6}>
          <Card><CardContent sx={{ p: 4 }}>
            <Typography color="secondary" fontWeight={800}>{product.category}</Typography>
            <Typography variant="h3" my={1}>{product.name}</Typography>
            <Rating value={product.rating} readOnly precision={0.1} />
            <Typography color="text.secondary" my={3}>{product.description}</Typography>
            <Typography variant="h4" mb={3}>${product.price}</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} gap={2}><GradientButton onClick={add}>Add To Cart</GradientButton><GradientButton sx={{ background: 'rgba(255,255,255,0.08)' }}>Add To Wishlist</GradientButton></Stack>
          </CardContent></Card>
        </Grid>
      </Grid>
      <Box mt={6}>
        <SectionHeader eyebrow="RELATED" title="Related Products" />
        <Grid container spacing={3}>{featuredProducts.filter((item) => item._id !== product._id).map((item) => <Grid item xs={12} sm={6} md={3} key={item._id}><ProductCard product={item} /></Grid>)}</Grid>
      </Box>
    </PageShell>
  );
}
