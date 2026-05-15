import { Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import PageShell from '../../components/PageShell.jsx';
import GradientButton from '../../components/GradientButton.jsx';

export default function ForgotPassword() {
  return (
    <PageShell maxWidth="sm">
      <Card><CardContent sx={{ p: 4 }}>
        <Typography variant="h4" mb={1}>Forgot Password</Typography>
        <Typography color="text.secondary" mb={3}>Request an OTP to reset your password.</Typography>
        <Stack gap={2}>
          <TextField label="Email" type="email" />
          <GradientButton>Send OTP</GradientButton>
        </Stack>
      </CardContent></Card>
    </PageShell>
  );
}
