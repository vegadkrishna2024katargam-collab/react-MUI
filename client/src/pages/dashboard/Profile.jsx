import { Avatar, Card, CardContent, Grid, Stack, TextField, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import GradientButton from '../../components/GradientButton.jsx';

export default function Profile() {
  const user = useSelector((state) => state.auth.user) || { name: 'Nova User', email: 'user@example.com' };
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}><Card><CardContent sx={{ textAlign: 'center', p: 4 }}><Avatar sx={{ width: 96, height: 96, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>{user.name?.[0]}</Avatar><Typography variant="h5">{user.name}</Typography><Typography color="text.secondary">{user.email}</Typography></CardContent></Card></Grid>
      <Grid item xs={12} md={8}><Card><CardContent><Typography variant="h5" mb={3}>Edit Profile</Typography><Stack gap={2}><TextField label="Name" defaultValue={user.name} /><TextField label="Email" defaultValue={user.email} /><TextField label="Phone" /><GradientButton>Save Changes</GradientButton></Stack></CardContent></Card></Grid>
    </Grid>
  );
}
