import express from 'express';
import { allOrders, createOrder, myOrders, updateOrderStatus } from '../controllers/orderController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/mine', protect, myOrders);
router.get('/', protect, authorize('admin'), allOrders);
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);

export default router;
