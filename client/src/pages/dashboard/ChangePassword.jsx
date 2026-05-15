import { Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import GradientButton from '../../components/GradientButton.jsx';

export default function ChangePassword() {
  return (
    <Card><CardContent sx={{ maxWidth: 560 }}><Typography variant="h4" mb={3}>Change Password</Typography><Stack gap={2}><TextField label="Current password" type="password" /><TextField label="New password" type="password" /><TextField label="Confirm password" type="password" /><GradientButton>Update Password</GradientButton></Stack></CardContent></Card>
  );
}
