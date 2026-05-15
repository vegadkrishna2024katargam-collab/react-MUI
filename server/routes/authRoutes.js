import express from 'express';
import { changePassword, forgotPassword, login, profile, register, updateProfile, verifyOtp } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOtp);
router.get('/profile', protect, profile);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

export default router;
