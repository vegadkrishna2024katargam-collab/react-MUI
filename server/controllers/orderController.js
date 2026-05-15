import Order from '../models/Order.js';

export const createOrder = async (req, res, next) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user._id });
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const myOrders = async (req, res, next) => {
  try {
    res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
};

export const allOrders = async (_req, res, next) => {
  try {
    res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.orderStatus = req.body.orderStatus ?? order.orderStatus;
    order.paymentStatus = req.body.paymentStatus ?? order.paymentStatus;
    if (order.orderStatus === 'Delivered') order.deliveredAt = new Date();
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};
