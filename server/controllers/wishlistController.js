import Wishlist from '../models/Wishlist.js';

export const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOneAndUpdate({ user: req.user._id }, { $setOnInsert: { products: [] } }, { upsert: true, new: true }).populate('products');
    res.json(wishlist);
  } catch (error) {
    next(error);
  }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOneAndUpdate({ user: req.user._id }, { $setOnInsert: { products: [] } }, { upsert: true, new: true });
    const productId = req.params.productId;
    const exists = wishlist.products.some((id) => id.toString() === productId);
    wishlist.products = exists ? wishlist.products.filter((id) => id.toString() !== productId) : [...wishlist.products, productId];
    await wishlist.save();
    res.json(await wishlist.populate('products'));
  } catch (error) {
    next(error);
  }
};
