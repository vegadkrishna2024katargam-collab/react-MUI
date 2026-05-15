import { Card, CardContent, Grid, IconButton, Stack, TextField, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Delete, Edit, Upload } from '@mui/icons-material';
import GradientButton from '../../components/GradientButton.jsx';
import { featuredProducts } from '../../utils/data.js';

export default function AdminProducts() {
  const columns = [
    { field: 'name', headerName: 'Product', flex: 1 },
    { field: 'category', headerName: 'Category', flex: 1 },
    { field: 'price', headerName: 'Price', flex: 1 },
    { field: 'actions', headerName: 'Actions', flex: 1, renderCell: () => <><IconButton><Edit /></IconButton><IconButton color="error"><Delete /></IconButton></> }
  ];
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h5" mb={2}>Add / Edit Product</Typography><Stack gap={2}><TextField label="Product name" /><TextField label="Category" /><TextField label="Price" /><TextField label="Stock" /><GradientButton startIcon={<Upload />}>Upload Product Images</GradientButton><GradientButton>Save Product</GradientButton></Stack></CardContent></Card></Grid>
      <Grid item xs={12} md={8}><Card><CardContent><Typography variant="h5" mb={2}>Product Management</Typography><DataGrid rows={featuredProducts.map((p) => ({ ...p, id: p._id }))} columns={columns} autoHeight sx={{ border: 0 }} /></CardContent></Card></Grid>
    </Grid>
  );
}
