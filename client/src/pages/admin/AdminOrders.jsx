import { Card, CardContent, MenuItem, TextField, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { orders } from '../../utils/data.js';

export default function AdminOrders() {
  return <Card><CardContent><Typography variant="h4" mb={3}>Order Management</Typography><DataGrid rows={orders} columns={[{ field: 'id', headerName: 'Order', flex: 1 }, { field: 'customer', headerName: 'Customer', flex: 1 }, { field: 'total', headerName: 'Total', flex: 1 }, { field: 'status', headerName: 'Order Status', flex: 1, renderCell: ({ value }) => <TextField select size="small" defaultValue={value}><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Processing">Processing</MenuItem><MenuItem value="Shipped">Shipped</MenuItem><MenuItem value="Delivered">Delivered</MenuItem></TextField> }, { field: 'payment', headerName: 'Payment Status', flex: 1 }]} autoHeight sx={{ border: 0 }} /></CardContent></Card>;
}
