import { Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import GradientButton from '../../components/GradientButton.jsx';

export default function AddressBook() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}><Card><CardContent><Typography variant="h5" mb={2}>Saved Address</Typography><Typography color="text.secondary">221B Commerce Street, Mumbai, MH 400001</Typography></CardContent></Card></Grid>
      <Grid item xs={12} md={6}><Card><CardContent><Typography variant="h5" mb={2}>Add Address</Typography><Stack gap={2}><TextField label="Address title" /><TextField label="Full address" multiline rows={3} /><GradientButton>Save Address</GradientButton></Stack></CardContent></Card></Grid>
    </Grid>
  );
}
