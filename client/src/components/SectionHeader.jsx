import { Box, Typography } from '@mui/material';

export default function SectionHeader({ eyebrow, title, action }) {
  return (
    <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', gap: 2, mb: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
      <Box>
        {eyebrow && <Typography color="secondary" fontWeight={700} letterSpacing={1}>{eyebrow}</Typography>}
        <Typography variant="h4">{title}</Typography>
      </Box>
      {action}
    </Box>
  );
}
