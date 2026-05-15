import { Card, CardContent, Grid, IconButton, Stack, TextField, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Delete, Edit } from '@mui/icons-material';
import GradientButton from '../../components/GradientButton.jsx';
import { categories } from '../../utils/data.js';

export default function AdminCategories() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h5" mb={2}>Add Category</Typography><Stack gap={2}><TextField label="Category name" /><TextField label="Description" multiline rows={3} /><GradientButton>Save Category</GradientButton></Stack></CardContent></Card></Grid>
      <Grid item xs={12} md={8}><Card><CardContent><Typography variant="h5" mb={2}>Category Management</Typography><DataGrid rows={categories.map((name, index) => ({ id: index + 1, name, products: 24 + index }))} columns={[{ field: 'name', headerName: 'Category', flex: 1 }, { field: 'products', headerName: 'Products', flex: 1 }, { field: 'actions', headerName: 'Actions', flex: 1, renderCell: () => <><IconButton><Edit /></IconButton><IconButton color="error"><Delete /></IconButton></> }]} autoHeight sx={{ border: 0 }} /></CardContent></Card></Grid>
    </Grid>
  );
}
