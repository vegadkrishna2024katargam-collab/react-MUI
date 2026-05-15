import { Box, Button, Container, FormControl, Grid, MenuItem, Select, Stack, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../../components/ProductCard.jsx';
import { featuredProducts } from '../../utils/data.js';

export default function Shop() {
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState('newest');

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const sortedProducts = useMemo(() => {
    const items = [...featuredProducts];
    if (sortOrder === 'price-asc') return items.sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-desc') return items.sort((a, b) => b.price - a.price);
    return items;
  }, [sortOrder]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        overflowX: 'hidden',
        background:
          'radial-gradient(circle at 12% 8%, rgba(6,182,212,0.18), transparent 28%), radial-gradient(circle at 88% 4%, rgba(59,130,246,0.2), transparent 30%), linear-gradient(180deg, #0B1020 0%, #111827 46%, #0B1020 100%)'
      }}
    >
      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          py: { xs: 7, md: 10 },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(120deg, rgba(6,182,212,0.18), transparent 34%, rgba(59,130,246,0.2)), radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08), transparent 34%)',
            animation: 'shopGradientFlow 12s ease-in-out infinite alternate'
          }
        }}
      >
        <Container maxWidth="xl" sx={{ position: 'relative' }}>
          <Stack spacing={2} sx={{ maxWidth: 760 }}>
            <Typography color="secondary" fontWeight={900} sx={{ letterSpacing: 3 }}>
              SHOP
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: 'clamp(2.4rem, 12vw, 4rem)', md: 'clamp(4.5rem, 7vw, 6.25rem)' },
                lineHeight: 0.95,
                fontWeight: 900,
                letterSpacing: 0
              }}
            >
              Product Listing
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 620, fontSize: { xs: 16, md: 18 }, lineHeight: 1.7 }}>
              Explore the same premium product cards featured on the home page.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ mt: { xs: -3, md: -5 }, pb: { xs: 6, md: 9 } }}>
        {loading ? (
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {Array.from({ length: 4 }).map((_, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box sx={{ height: 420, borderRadius: 0, bgcolor: 'rgba(148,163,184,0.12)' }} />
              </Grid>
            ))}
          </Grid>
        ) : sortedProducts.length ? (
          <>
            <Stack
              direction="row"
              justifyContent="flex-end"
              sx={{ mb: { xs: 2.5, md: 3 }, px: { xs: 0, sm: 0.5 } }}
            >
              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 220 }, maxWidth: 260 }}>
                <Select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  displayEmpty
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        borderRadius: 0,
                        mt: 0.75,
                        bgcolor: '#111827',
                        border: '1px solid rgba(148,163,184,0.16)',
                        boxShadow: '0 18px 42px rgba(2,6,23,0.55)'
                      }
                    },
                    MenuListProps: {
                      sx: {
                        py: 0.5
                      }
                    }
                  }}
                  sx={{
                    borderRadius: 0,
                    bgcolor: 'rgba(17,24,39,0.72)',
                    color: '#fff',
                    width: '100%',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(148,163,184,0.22)'
                    },
                    '& .MuiSelect-select': {
                      py: 1.05
                    }
                  }}
                >
                  <MenuItem value="newest">Newest</MenuItem>
                  <MenuItem value="price-asc">Price: Low to High</MenuItem>
                  <MenuItem value="price-desc">Price: High to Low</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            <Grid container spacing={3}>
              {sortedProducts.map((product) => (
                <Grid item xs={12} sm={6} md={3} key={product._id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
            <Stack direction="row" justifyContent="center" sx={{ mt: 4 }}>
              <Button component="a" href="/" sx={{ color: 'rgba(255,255,255,0.72)' }}>
                Back Home
              </Button>
            </Stack>
          </>
        ) : (
          <Box sx={{ mt: 5, textAlign: 'center' }}>
            <Typography variant="h4">No products found</Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}
