import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  Snackbar,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { Email, Lock, Login as LoginIcon, Visibility, VisibilityOff } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { demoLogin, login } from '../../redux/authSlice.js';

const demoAccounts = {
  'admin@novacart.com': {
    password: 'Admin@123',
    user: {
      _id: 'demo-admin',
      name: 'NovaCart Admin',
      email: 'admin@novacart.com',
      role: 'admin'
    },
    token: 'demo.jwt.admin'
  },
  'user@novacart.com': {
    password: 'User@123',
    user: {
      _id: 'demo-user',
      name: 'NovaCart User',
      email: 'user@novacart.com',
      role: 'user'
    },
    token: 'demo.jwt.user'
  }
};

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ open: false, type: 'error', message: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    if (!form.password) nextErrors.password = 'Password is required';
    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const finishLogin = (payload) => {
    dispatch(demoLogin(payload));
    setAlert({ open: true, type: 'success', message: `Welcome ${payload.user.role === 'admin' ? 'admin' : 'back'}` });
    window.setTimeout(() => {
      navigate(payload.user.role === 'admin' ? '/admin' : '/dashboard/profile');
    }, 350);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const normalizedEmail = form.email.trim().toLowerCase();
      const demoAccount = demoAccounts[normalizedEmail];

      if (demoAccount) {
        if (form.password !== demoAccount.password) {
          throw new Error('Invalid email or password');
        }
        finishLogin(demoAccount);
        return;
      }

      const result = await dispatch(login({ ...form, email: normalizedEmail })).unwrap();
      setAlert({ open: true, type: 'success', message: 'Login successful' });
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard/profile');
    } catch (error) {
      setAlert({
        open: true,
        type: 'error',
        message: error.response?.data?.message || error.message || 'Invalid login credentials'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 76px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        py: { xs: 5, md: 8 },
        background:
          'radial-gradient(circle at 20% 12%, rgba(124,77,255,0.24), transparent 30%), radial-gradient(circle at 82% 18%, rgba(37,99,235,0.22), transparent 32%), linear-gradient(180deg, #0B1020 0%, #111827 100%)'
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          alignItems="center"
          justifyContent="center"
          gap={{ xs: 4, md: 7 }}
        >
          <Box sx={{ maxWidth: 500, textAlign: { xs: 'center', md: 'left' }, flex: '0 1 500px' }}>
            <Typography color="secondary" fontWeight={900} sx={{ letterSpacing: 3, mb: 2 }}>
              SECURE ACCESS
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: 'clamp(2.4rem, 11vw, 3.7rem)', md: 'clamp(4rem, 6vw, 5.4rem)' },
                lineHeight: 0.98,
                fontWeight: 900
              }}
            >
              Login to your NovaCart account.
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: { xs: 16, md: 18 }, lineHeight: 1.7 }}>
              Role-based authentication keeps admin tools separate from customer shopping, orders, wishlist, and profile pages.
            </Typography>
          </Box>

          <Card
            component={motion.div}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="glass"
            sx={{
              width: '100%',
              maxWidth: { xs: 420, sm: 440 },
              borderRadius: 2,
              background: 'linear-gradient(145deg, rgba(17,24,39,0.92), rgba(30,41,59,0.82))',
              border: '1px solid rgba(148,163,184,0.18)',
              boxShadow: '0 24px 80px rgba(2,6,23,0.5), 0 0 36px rgba(37,99,235,0.12)'
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
              <Typography variant="h4" fontWeight={900} sx={{ fontSize: { xs: 28, sm: 34 }, lineHeight: 1.12 }}>
                Welcome back
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, mb: 3.2, lineHeight: 1.65 }}>
                Sign in with your admin or customer account.
              </Typography>

              <Stack component="form" gap={2} onSubmit={submit} noValidate>
                <TextField
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="secondary" />
                      </InputAdornment>
                    )
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      minHeight: 54,
                      borderRadius: 1.5,
                      bgcolor: 'rgba(11,16,32,0.58)'
                    }
                  }}
                />
                <TextField
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                  error={Boolean(errors.password)}
                  helperText={errors.password}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="secondary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword((value) => !value)} edge="end" aria-label="toggle password visibility">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      minHeight: 54,
                      borderRadius: 1.5,
                      bgcolor: 'rgba(11,16,32,0.58)'
                    }
                  }}
                />

                <Button
                  type="submit"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress color="inherit" size={18} /> : <LoginIcon />}
                  sx={{
                    mt: 0.5,
                    minHeight: 52,
                    color: '#fff',
                    borderRadius: 1.5,
                    fontSize: 16,
                    fontWeight: 900,
                    background: 'linear-gradient(135deg, #7C4DFF 0%, #2563EB 100%)',
                    boxShadow: '0 18px 42px rgba(37,99,235,0.34)',
                    transition: 'transform 180ms ease, box-shadow 180ms ease, filter 180ms ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      filter: 'brightness(1.08)',
                      boxShadow: '0 22px 52px rgba(37,99,235,0.42)'
                    },
                    '&:disabled': {
                      color: 'rgba(255,255,255,0.72)'
                    }
                  }}
                >
                  {loading ? 'Signing in...' : 'Login'}
                </Button>

                <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={1}>
                  <Typography component={Link} to="/forgot-password" color="secondary" fontWeight={700}>
                    Forgot password?
                  </Typography>
                  <Typography component={Link} to="/register" color="text.secondary">
                    Create account
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>

      <Snackbar open={alert.open} autoHideDuration={3200} onClose={() => setAlert({ ...alert, open: false })}>
        <Alert severity={alert.type} variant="filled" onClose={() => setAlert({ ...alert, open: false })}>
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
