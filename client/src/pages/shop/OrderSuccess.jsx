import { Card, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PageShell from '../../components/PageShell.jsx';
import GradientButton from '../../components/GradientButton.jsx';

export default function OrderSuccess() {
  return (
    <PageShell maxWidth="sm">
      <Card><CardContent sx={{ p: 5, textAlign: 'center' }}><Typography variant="h3">Order Confirmed</Typography><Typography color="text.secondary" my={2}>Your order has been placed successfully.</Typography><GradientButton component={Link} to="/dashboard/orders">View Orders</GradientButton></CardContent></Card>
    </PageShell>
  );
}
