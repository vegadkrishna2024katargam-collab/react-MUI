import { Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import PageShell from '../../components/PageShell.jsx';
import GradientButton from '../../components/GradientButton.jsx';
import { register } from '../../redux/authSlice.js';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    try {
      await dispatch(register(form)).unwrap();
      toast.success('Account created');
      navigate('/dashboard/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <PageShell maxWidth="sm">
      <Card><CardContent sx={{ p: 4 }}>
        <Typography variant="h4" mb={1}>Create Account</Typography>
        <Typography color="text.secondary" mb={3}>Start shopping with a protected profile.</Typography>
        <Stack component="form" gap={2} onSubmit={submit}>
          <TextField label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <TextField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <TextField label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <GradientButton type="submit">Register</GradientButton>
          <Typography color="text.secondary">Already registered? <Link to="/login">Login</Link></Typography>
        </Stack>
      </CardContent></Card>
    </PageShell>
  );
}
