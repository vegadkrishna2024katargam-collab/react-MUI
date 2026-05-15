import { Card, CardContent, Chip, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { orders } from '../../utils/data.js';

export default function Orders() {
  const columns = [
    { field: 'id', headerName: 'Order ID', flex: 1 },
    { field: 'total', headerName: 'Total', flex: 1, valueFormatter: ({ value }) => `$${value}` },
    { field: 'status', headerName: 'Status', flex: 1, renderCell: ({ value }) => <Chip label={value} color="secondary" /> },
    { field: 'payment', headerName: 'Payment', flex: 1 }
  ];

  return <Card><CardContent><Typography variant="h4" mb={3}>Order History</Typography><DataGrid rows={orders} columns={columns} autoHeight disableRowSelectionOnClick sx={{ border: 0 }} /></CardContent></Card>;
}
