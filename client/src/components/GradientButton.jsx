import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { gradients } from '../utils/theme.js';

export default function GradientButton({ children, sx, ...props }) {
  return (
    <Button
      component={motion.button}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      sx={{
        background: gradients.primary,
        boxShadow: '0 14px 35px rgba(37, 99, 235, 0.32)',
        color: '#fff',
        '&:hover': { background: gradients.accent },
        ...sx
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
