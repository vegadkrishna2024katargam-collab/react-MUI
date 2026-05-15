import {
  Box,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography
} from '@mui/material';
import {
  Facebook,
  Instagram,
  LinkedIn,
  ShoppingBag,
  Twitter,
  YouTube
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const footerSections = [
  { title: 'Shop', links: ['New Arrivals', 'Best Sellers', 'Trending Products', 'Deals & Offers', 'Gift Cards'] },
  { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'] },
  { title: 'Support', links: ['Help Center', 'FAQs', 'Shipping Info', 'Returns', 'Order Tracking'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms & Conditions', 'Cookies Policy', 'Security'] }
];

const socialLinks = [
  ['Facebook', <Facebook />],
  ['Instagram', <Instagram />],
  ['Twitter/X', <Twitter />],
  ['LinkedIn', <LinkedIn />],
  ['YouTube', <YouTube />]
];

const resolvePath = (label) => {
  if (label.includes('Privacy')) return '/privacy';
  if (label.includes('Terms')) return '/terms';
  if (label.includes('Contact') || label.includes('Help') || label.includes('FAQs')) return '/contact';
  if (label.includes('About')) return '/about';
  return '/products';
};

const linkSx = {
  display: 'inline-flex',
  width: 'fit-content',
  color: 'rgba(255,255,255,0.68)',
  fontSize: 14
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: '#0B1020',
        borderTop: '1px solid rgba(148,163,184,0.16)',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 12% 18%, rgba(6,182,212,0.18), transparent 28%), radial-gradient(circle at 88% 20%, rgba(59,130,246,0.2), transparent 30%)',
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 5, md: 7 } }}>
        <Divider sx={{ mb: { xs: 4, md: 5 }, borderColor: 'rgba(148,163,184,0.14)' }} />

        <Grid container spacing={{ xs: 4, md: 3 }} alignItems="flex-start">
          <Grid item xs={12} lg={3}>
            <Stack spacing={2.2} sx={{ maxWidth: 390 }}>
              <Stack direction="row" alignItems="center" gap={1.2}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 3,
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                    background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
                    boxShadow: '0 16px 36px rgba(6,182,212,0.28)'
                  }}
                >
                  <ShoppingBag />
                </Box>
                <Typography variant="h5" fontWeight={900}>NovaCart</Typography>
              </Stack>

              <Typography color="rgba(255,255,255,0.72)" sx={{ lineHeight: 1.7 }}>
                NovaCart is a premium modern eCommerce platform delivering high-quality products with fast and secure shopping experiences.
              </Typography>
              <Typography color="secondary" fontWeight={800}>
                Curated products. Secure checkout. Premium service.
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {socialLinks.map(([label, icon]) => (
                  <IconButton
                    key={label}
                    aria-label={label}
                    sx={{
                      color: '#FFFFFF',
                      bgcolor: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)'
                    }}
                  >
                    {icon}
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {footerSections.map((section) => (
            <Grid item xs={6} sm={3} lg={1.45} key={section.title}>
              <Typography fontWeight={900} mb={2} color="#FFFFFF">
                {section.title}
              </Typography>
              <Stack spacing={1.25}>
                {section.links.map((item) => (
                  <Typography key={item} component={Link} to={resolvePath(item)} sx={linkSx}>
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          ))}

        </Grid>

        <Divider sx={{ my: { xs: 4, md: 5 }, borderColor: 'rgba(148,163,184,0.14)' }} />

        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} gap={2}>
          <Typography color="rgba(255,255,255,0.58)" variant="body2">
            Copyright 2026 NovaCart. All rights reserved.
          </Typography>
          <Stack direction="row" gap={{ xs: 2, sm: 3 }} flexWrap="wrap">
            <Typography component={Link} to="/privacy" sx={linkSx}>Privacy Policy</Typography>
            <Typography component={Link} to="/terms" sx={linkSx}>Terms & Conditions</Typography>
            <Typography component={Link} to="/contact" sx={linkSx}>Support</Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
