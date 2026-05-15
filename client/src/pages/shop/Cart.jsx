import { Card, CardContent, Grid, IconButton, Stack, Typography } from '@mui/material';
import { Delete } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PageShell from '../../components/PageShell.jsx';
import GradientButton from '../../components/GradientButton.jsx';
import { removeFromCart, updateQuantity } from '../../redux/cartSlice.js';

export default function Cart() {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <PageShell>
      <Typography variant="h3" mb={3}>Shopping Cart</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Stack gap={2}>
            {items.map((item) => (
              <Card key={item._id}><CardContent><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}><Typography fontWeight={800}>{item.name}</Typography><Stack direction="row" gap={2} alignItems="center"><GradientButton onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }))}>-</GradientButton><Typography>{item.quantity}</Typography><GradientButton onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))}>+</GradientButton><Typography>${item.price * item.quantity}</Typography><IconButton onClick={() => dispatch(removeFromCart(item._id))}><Delete /></IconButton></Stack></Stack></CardContent></Card>
            ))}
            {!items.length && <Card><CardContent><Typography color="text.secondary">Your cart is empty.</Typography></CardContent></Card>}
          </Stack>
        </Grid>
        <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h5">Order Summary</Typography><Typography color="text.secondary" my={2}>Subtotal: ${subtotal}</Typography><GradientButton component={Link} to="/checkout" fullWidth disabled={!items.length}>Checkout</GradientButton></CardContent></Card></Grid>
      </Grid>
    </PageShell>
  );
}
