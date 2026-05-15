import { Card, CardContent, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PageShell from '../../components/PageShell.jsx';
import GradientButton from '../../components/GradientButton.jsx';
import { clearCart } from '../../redux/cartSlice.js';

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = () => {
    dispatch(clearCart());
    navigate('/order-success');
  };

  return (
    <PageShell>
      <Typography variant="h3" mb={3}>Checkout</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}><Card><CardContent><Stack gap={2}><TextField label="Full name" /><TextField label="Address" multiline rows={3} /><TextField label="City" /><TextField label="Postal code" /><TextField select label="Payment method" defaultValue="card"><MenuItem value="card">Credit/Debit Card</MenuItem><MenuItem value="upi">UPI</MenuItem><MenuItem value="cod">Cash on Delivery</MenuItem></TextField></Stack></CardContent></Card></Grid>
        <Grid item xs={12} md={5}><Card><CardContent><Typography variant="h5">Payment UI</Typography><Typography color="text.secondary" my={2}>Items: {items.length}</Typography><Typography variant="h4" mb={3}>${total}</Typography><GradientButton fullWidth onClick={placeOrder}>Place Order</GradientButton></CardContent></Card></Grid>
      </Grid>
    </PageShell>
  );
}
