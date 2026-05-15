import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import { ArrowForward, AutoAwesome, LocalShipping, Shield } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GradientButton from './GradientButton.jsx';

const heroImage = 'https://www.apple.com/v/macbook-air/z/images/overview/hero/hero_endframe__c67cz35iy9me_large.png';

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        minHeight: { xs: 'calc(100svh - 76px)', sm: 680, md: 760, lg: 820 },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        isolation: 'isolate',
        backgroundColor: '#0F172A',
        px: 0,
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          zIndex: -3,
          backgroundImage: {
            xs: `linear-gradient(180deg, rgba(15,23,42,0.66) 0%, rgba(15,23,42,0.84) 44%, #0F172A 100%), url(${heroImage})`,
            md: `linear-gradient(90deg, rgba(15,23,42,0.96) 0%, rgba(15,23,42,0.76) 42%, rgba(15,23,42,0.24) 72%, rgba(15,23,42,0.84) 100%), url(${heroImage})`
          },
          backgroundRepeat: 'no-repeat',
          backgroundSize: {
            xs: 'min(980px, 235vw) auto',
            sm: 'min(1160px, 175vw) auto',
            md: 'min(1500px, 124vw) auto',
            lg: 'min(1720px, 116vw) auto'
          },
          backgroundPosition: {
            xs: 'center bottom 18%',
            sm: 'center bottom 12%',
            md: 'right 42% center',
            lg: 'right 48% center'
          }
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          zIndex: -2,
          background:
            'radial-gradient(circle at 20% 24%, rgba(139,92,246,0.22), transparent 28%), radial-gradient(circle at 78% 20%, rgba(6,182,212,0.16), transparent 30%), linear-gradient(180deg, transparent 74%, #0F172A 100%)'
        }
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          width: '100%',
          py: { xs: 5, sm: 7, md: 9 },
          px: { xs: 2.25, sm: 3, md: 4 },
          display: 'flex',
          alignItems: 'center',
          minHeight: { xs: 'calc(100svh - 76px)', sm: 680, md: 760, lg: 820 }
        }}
      >
        <Stack
          component={motion.div}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          spacing={{ xs: 2.25, sm: 2.75, md: 3 }}
          sx={{
            width: '100%',
            maxWidth: { xs: 520, sm: 620, md: 690 },
            mx: { xs: 'auto', md: 0 },
            textAlign: { xs: 'center', md: 'left' },
            alignItems: { xs: 'center', md: 'flex-start' },
            pt: { xs: 0, md: 0 }
          }}
        >
          <Stack direction="row" gap={1} flexWrap="wrap" justifyContent={{ xs: 'center', md: 'flex-start' }}>
            <Chip icon={<AutoAwesome />} label="MacBook Air Collection" color="secondary" sx={{ bgcolor: 'rgba(6,182,212,0.14)' }} />
            <Chip icon={<Shield />} label="Secure Checkout" sx={{ bgcolor: 'rgba(255,255,255,0.08)' }} />
          </Stack>

          <Box sx={{ maxWidth: { xs: 500, sm: 600, md: 690 } }}>
            <Typography
              component="h1"
              sx={{
                fontSize: {
                  xs: 'clamp(2.25rem, 10vw, 3.1rem)',
                  sm: 'clamp(3rem, 7vw, 4rem)',
                  md: 'clamp(4rem, 5.7vw, 5.4rem)'
                },
                lineHeight: { xs: 1.06, md: 1 },
                fontWeight: 800,
                maxWidth: 690,
                letterSpacing: 0,
                overflowWrap: 'normal',
                wordBreak: 'normal'
              }}
            >
              MacBook Air for a <span className="gradient-text">premium</span> shopping experience.
            </Typography>
            <Typography
              color="text.secondary"
              sx={{
                mt: { xs: 2, md: 2.5 },
                maxWidth: { xs: 440, sm: 540, md: 590 },
                mx: { xs: 'auto', md: 0 },
                fontSize: { xs: '1rem', sm: '1.06rem', md: '1.16rem' },
                lineHeight: { xs: 1.6, md: 1.68 }
              }}
            >
              A clean dark storefront hero with cinematic overlays, glass details, and a crisp product banner that scales cleanly on every screen.
            </Typography>
          </Box>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            gap={1.5}
            justifyContent={{ xs: 'center', md: 'flex-start' }}
            sx={{ width: { xs: '100%', sm: 'auto' }, maxWidth: { xs: 360, sm: 'none' } }}
          >
            <GradientButton component={Link} to="/products" endIcon={<ArrowForward />} sx={{ minHeight: 50, px: 3 }}>
              Shop MacBook Air
            </GradientButton>
            <GradientButton component={Link} to="/register" sx={{ minHeight: 50, px: 3, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)' }}>
              Create Account
            </GradientButton>
          </Stack>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            gap={1.5}
            sx={{
              pt: { xs: 1, md: 1.5 },
              width: '100%',
              maxWidth: { xs: 360, sm: 620 },
              display: { xs: 'none', sm: 'flex' }
            }}
          >
            {[
              ['0% EMI', 'Flexible payment UI'],
              ['2-day', 'Priority delivery'],
              ['24/7', 'Premium support']
            ].map(([value, label]) => (
              <Box
                key={label}
                className="glass"
                sx={{
                  flex: 1,
                  p: { sm: 1.75, md: 2 },
                  borderRadius: 3,
                  minWidth: 0
                }}
              >
                <Stack direction="row" alignItems="center" gap={1}>
                  <LocalShipping color="secondary" fontSize="small" />
                  <Typography variant="h6">{value}</Typography>
                </Stack>
                <Typography color="text.secondary" variant="body2">{label}</Typography>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
