import { Grid, Skeleton } from '@mui/material';

export default function LoadingGrid({ count = 8 }) {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Skeleton variant="rounded" height={310} sx={{ bgcolor: 'rgba(148,163,184,0.12)' }} />
        </Grid>
      ))}
    </Grid>
  );
}
