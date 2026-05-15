import { Box, Button, Container, Stack, TextField, Typography } from '@mui/material';
import { Send } from '@mui/icons-material';

export default function NewsletterSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: '#0B1020',
        py: { xs: 5, md: 7 },
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 0%, rgba(6,182,212,0.16), transparent 34%), radial-gradient(circle at 78% 24%, rgba(59,130,246,0.16), transparent 30%)',
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative' }}>
        <Box
          className="glass"
          sx={{
            p: { xs: 2.5, sm: 3, md: 4 },
            borderRadius: 4,
            background: 'linear-gradient(145deg, rgba(17,24,39,0.82), rgba(30,41,59,0.72))',
            boxShadow: '0 24px 70px rgba(2,6,23,0.42)',
            textAlign: 'center'
          }}
        >
          <Typography variant="h5" fontWeight={900}>Join the newsletter</Typography>
          <Typography color="rgba(255,255,255,0.68)" sx={{ mt: 1, mb: 2.5, lineHeight: 1.65, maxWidth: 560, mx: 'auto' }}>
            Get product drops, exclusive offers, and premium shopping updates.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ maxWidth: 560, mx: 'auto' }}>
            <TextField
              fullWidth
              placeholder="Email address"
              type="email"
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  bgcolor: 'rgba(11,16,32,0.62)'
                }
              }}
            />
            <Button
              endIcon={<Send />}
              sx={{
                minHeight: 42,
                px: 3,
                color: '#fff',
                borderRadius: 3,
                whiteSpace: 'nowrap',
                background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
                boxShadow: '0 16px 34px rgba(59,130,246,0.28)'
              }}
            >
              Subscribe
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
