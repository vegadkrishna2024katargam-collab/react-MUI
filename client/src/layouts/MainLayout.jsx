import { Box, Container, IconButton, Stack, Typography, Badge, Button } from '@mui/material';
import { FavoriteBorder, Menu, ShoppingCart } from '@mui/icons-material';
import { Link, Outlet, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaBolt } from 'react-icons/fa6';
import Footer from '../components/Footer.jsx';
import NewsletterSection from '../components/NewsletterSection.jsx';

const navItems = [
  ['Home', '/'],
  ['Shop', '/products'],
  ['About', '/about'],
  ['FAQ', '/faq'],
  ['Contact', '/contact']
];

export default function MainLayout() {
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <Box>
      <Box component="header" className="glass" sx={{ position: 'sticky', top: 0, zIndex: 20 }}>
        <Container maxWidth="xl">
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ minHeight: 76 }}>
            <Stack component={Link} to="/" direction="row" alignItems="center" gap={1}>
              <FaBolt color="#38BDF8" />
              <Typography variant="h5" fontWeight={800}>NovaCart</Typography>
            </Stack>
            <Stack direction="row" gap={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navItems.map(([label, path]) => (
                <Typography key={path} component={NavLink} to={path} sx={{ color: 'text.secondary', '&.active': { color: '#fff' } }}>
                  {label}
                </Typography>
              ))}
            </Stack>
            <Stack direction="row" alignItems="center" gap={1}>
              <IconButton component={Link} to="/wishlist" aria-label="wishlist"><FavoriteBorder /></IconButton>
              <IconButton component={Link} to="/cart" aria-label="cart">
                <Badge badgeContent={cartCount} color="secondary"><ShoppingCart /></Badge>
              </IconButton>
              <Button component={Link} to="/login"  sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Account</Button>
              <IconButton sx={{ display: { md: 'none' } }} aria-label="menu"><Menu /></IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>
      <Outlet />
      <NewsletterSection />
      <Footer />
    </Box>
  );
}
