import Product from '../models/Product.js';
import Review from '../models/Review.js';

export const getProductReviews = async (req, res, next) => {
  try {
    res.json(await Review.find({ product: req.params.productId }).populate('user', 'name avatar').sort({ createdAt: -1 }));
  } catch (error) {
    next(error);
  }
};

export const createReview = async (req, res, next) => {
  try {
    const review = await Review.create({ ...req.body, product: req.params.productId, user: req.user._id });
    const reviews = await Review.find({ product: req.params.productId });
    const rating = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
    await Product.findByIdAndUpdate(req.params.productId, { rating, numReviews: reviews.length });
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};
