import Cart from '../models/Cart.js';

export const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate({ user: req.user._id }, { $setOnInsert: { items: [] } }, { upsert: true, new: true }).populate('items.product');
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

export const updateCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate({ user: req.user._id }, { items: req.body.items || [] }, { upsert: true, new: true }).populate('items.product');
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] }, { upsert: true, new: true });
    res.json(cart);
  } catch (error) {
    next(error);
  }
};
