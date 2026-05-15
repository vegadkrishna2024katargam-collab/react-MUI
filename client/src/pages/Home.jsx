import { Box, Card, CardContent, Container, Grid, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LocalShipping, Security, WorkspacePremium } from '@mui/icons-material';
import GradientButton from '../components/GradientButton.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import HeroSection from '../components/HeroSection.jsx';
import { categories, featuredProducts, testimonials } from '../utils/data.js';

export default function Home() {
  return (
    <Box>
      <HeroSection />

      <Container maxWidth="xl" sx={{ pt: { xs: 6, sm: 8, md: 10, lg: 14 }, pb: 7 }}>
        <Grid container spacing={2}>
          {[[WorkspacePremium, 'Premium products'], [Security, 'Secure payments'], [LocalShipping, 'Fast delivery']].map(([Icon, label]) => (
            <Grid item xs={12} md={4} key={label}>
              <Card><CardContent><Stack direction="row" gap={2} alignItems="center"><Icon color="secondary" /><Typography fontWeight={700}>{label}</Typography></Stack></CardContent></Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container maxWidth="xl" sx={{ pb: 7 }}>
        <SectionHeader eyebrow="FEATURED" title="Curated Products" action={<GradientButton component={Link} to="/products">View All</GradientButton>} />
        <Grid container spacing={3}>
          {featuredProducts.map((product) => <Grid item xs={12} sm={6} md={3} key={product._id}><ProductCard product={product} /></Grid>)}
        </Grid>
      </Container>

      <Container maxWidth="xl" sx={{ pb: 7 }}>
        <SectionHeader eyebrow="CATEGORIES" title="Shop By Collection" />
        <Grid container spacing={2}>
          {categories.map((category) => (
            <Grid item xs={6} md={2} key={category}>
              <Card component={motion.div} whileHover={{ y: -6 }}><CardContent><Typography fontWeight={800}>{category}</Typography><Typography color="text.secondary" variant="body2">Explore now</Typography></CardContent></Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container maxWidth="xl" sx={{ pb: 7 }}>
        <SectionHeader eyebrow="TRENDING" title="What Customers Love" />
        <Grid container spacing={3}>
          {featuredProducts.slice().reverse().map((product) => <Grid item xs={12} sm={6} md={3} key={product._id}><ProductCard product={product} /></Grid>)}
        </Grid>
      </Container>

      <Container maxWidth="xl" sx={{ pb: 7 }}>
        <SectionHeader eyebrow="TESTIMONIALS" title="Trusted By Modern Teams" />
        <Grid container spacing={3}>
          {testimonials.map((item) => (
            <Grid item xs={12} md={4} key={item.name}>
              <Card><CardContent><Typography color="text.secondary">"{item.text}"</Typography><Typography mt={3} fontWeight={800}>{item.name}</Typography><Typography color="secondary">{item.role}</Typography></CardContent></Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Card><CardContent sx={{ p: { xs: 3, md: 5 } }}><Stack direction={{ xs: 'column', md: 'row' }} gap={3} justifyContent="space-between" alignItems="center"><Box><Typography variant="h4">Join the drop list</Typography><Typography color="text.secondary">Get launch alerts, member pricing, and product stories.</Typography></Box><Stack direction={{ xs: 'column', sm: 'row' }} gap={2} sx={{ width: { xs: '100%', md: 460 } }}><TextField fullWidth placeholder="Email address" /><GradientButton>Subscribe</GradientButton></Stack></Stack></CardContent></Card>
      </Container>
    </Box>
  );
}
