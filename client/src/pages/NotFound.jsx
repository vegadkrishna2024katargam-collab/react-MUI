import { Card, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell.jsx';
import GradientButton from '../components/GradientButton.jsx';

export default function NotFound() {
  return <PageShell maxWidth="sm"><Card><CardContent sx={{ textAlign: 'center', p: 5 }}><Typography variant="h1">404</Typography><Typography color="text.secondary" mb={3}>The page you requested does not exist.</Typography><GradientButton component={Link} to="/">Back Home</GradientButton></CardContent></Card></PageShell>;
}
