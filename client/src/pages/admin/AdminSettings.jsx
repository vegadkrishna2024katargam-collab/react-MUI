import { Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import GradientButton from '../../components/GradientButton.jsx';

export default function AdminSettings() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}><Card><CardContent><Typography variant="h5" mb={2}>Website Settings</Typography><Stack gap={2}><TextField label="Store name" defaultValue="NovaCart" /><TextField label="Support email" defaultValue="support@novacart.dev" /><GradientButton>Save Settings</GradientButton></Stack></CardContent></Card></Grid>
      <Grid item xs={12} md={6}><Card><CardContent><Typography variant="h5" mb={2}>Admin Profile</Typography><Stack gap={2}><TextField label="Name" defaultValue="Admin" /><TextField label="Email" defaultValue="admin@example.com" /><GradientButton>Update Profile</GradientButton><GradientButton sx={{ background: 'rgba(251,113,133,0.16)' }}>Logout</GradientButton></Stack></CardContent></Card></Grid>
    </Grid>
  );
}
