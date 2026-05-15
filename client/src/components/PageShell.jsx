import { Container } from '@mui/material';

export default function PageShell({ children, maxWidth = 'xl', sx }) {
  return (
    <Container maxWidth={maxWidth} sx={{ py: { xs: 4, md: 6 }, ...sx }}>
      {children}
    </Container>
  );
}
