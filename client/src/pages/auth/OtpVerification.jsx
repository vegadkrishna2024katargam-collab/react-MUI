import { Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import PageShell from '../../components/PageShell.jsx';
import GradientButton from '../../components/GradientButton.jsx';

export default function OtpVerification() {
  return (
    <PageShell maxWidth="sm">
      <Card><CardContent sx={{ p: 4 }}>
        <Typography variant="h4" mb={1}>OTP Verification</Typography>
        <Typography color="text.secondary" mb={3}>Enter the 6-digit code sent to your email.</Typography>
        <Stack gap={2}>
          <TextField label="OTP Code" inputProps={{ maxLength: 6 }} />
          <TextField label="New Password" type="password" />
          <GradientButton>Verify & Reset</GradientButton>
        </Stack>
      </CardContent></Card>
    </PageShell>
  );
}
