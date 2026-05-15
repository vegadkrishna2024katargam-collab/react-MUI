import { Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';
import { DataGrid } from '@mui/x-data-grid';
import { AttachMoney, People, Receipt, ShoppingBag } from '@mui/icons-material';
import { orders } from '../../utils/data.js';

const stats = [
  ['Revenue', '$84.2K', AttachMoney],
  ['Orders', '1,248', Receipt],
  ['Customers', '18.4K', People],
  ['Products', '426', ShoppingBag]
];

export default function AdminDashboard() {
  return (
    <Stack gap={3}>
      <Typography variant="h3">Analytics Dashboard</Typography>
      <Grid container spacing={3}>{stats.map(([label, value, Icon]) => <Grid item xs={12} sm={6} md={3} key={label}><Card><CardContent><Stack direction="row" justifyContent="space-between"><div><Typography color="text.secondary">{label}</Typography><Typography variant="h4">{value}</Typography></div><Icon color="secondary" /></Stack></CardContent></Card></Grid>)}</Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}><Card><CardContent><Typography variant="h5" mb={2}>Sales Graph</Typography><LineChart height={300} series={[{ data: [12, 18, 16, 28, 35, 42, 51], label: 'Revenue' }]} xAxis={[{ scaleType: 'point', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }]} /></CardContent></Card></Grid>
        <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h5">Revenue Stats</Typography><Typography variant="h3" my={3}>+28%</Typography><Typography color="text.secondary">Growth versus previous period.</Typography></CardContent></Card></Grid>
      </Grid>
      <Card><CardContent><Typography variant="h5" mb={2}>Recent Orders</Typography><DataGrid rows={orders} columns={[{ field: 'id', headerName: 'Order', flex: 1 }, { field: 'customer', headerName: 'Customer', flex: 1 }, { field: 'total', headerName: 'Total', flex: 1 }, { field: 'status', headerName: 'Status', flex: 1 }]} autoHeight sx={{ border: 0 }} /></CardContent></Card>
    </Stack>
  );
}
