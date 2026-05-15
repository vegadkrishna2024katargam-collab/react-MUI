import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import { Outlet, NavLink } from 'react-router-dom';
import { Favorite, Home, Lock, LocationOn, Receipt, Settings, ShoppingBag, SpaceDashboard, People, Category } from '@mui/icons-material';

const width = 264;

const userItems = [
  ['Profile', '/dashboard/profile', <Home />],
  ['Orders', '/dashboard/orders', <Receipt />],
  ['Wishlist', '/dashboard/wishlist', <Favorite />],
  ['Addresses', '/dashboard/addresses', <LocationOn />],
  ['Password', '/dashboard/password', <Lock />]
];

const adminItems = [
  ['Dashboard', '/admin', <SpaceDashboard />],
  ['Products', '/admin/products', <ShoppingBag />],
  ['Categories', '/admin/categories', <Category />],
  ['Users', '/admin/users', <People />],
  ['Orders', '/admin/orders', <Receipt />],
  ['Settings', '/admin/settings', <Settings />]
];

export default function DashboardLayout({ admin = false }) {
  const items = admin ? adminItems : userItems;
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Drawer variant="permanent" sx={{ width, flexShrink: 0, '& .MuiDrawer-paper': { width, bgcolor: '#111827', borderRight: '1px solid rgba(148,163,184,0.16)' } }}>
        <Toolbar>
          <Typography variant="h5" fontWeight={800}>{admin ? 'Admin Panel' : 'My Account'}</Typography>
        </Toolbar>
        <List sx={{ px: 2 }}>
          {items.map(([label, path, icon]) => (
            <ListItemButton key={path} component={NavLink} to={path} end={path === '/admin'} sx={{ borderRadius: 3, mb: 1, '&.active': { bgcolor: 'rgba(139,92,246,0.22)' } }}>
              <ListItemIcon sx={{ color: 'inherit' }}>{icon}</ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, overflow: 'hidden' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
