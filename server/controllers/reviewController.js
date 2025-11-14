import Review from '../models/Review.js'

export const createReview = async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, user: req.user._id })
    await review.populate('user product')
    res.status(201).json({ success: true, data: review })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Você já avaliou este produto' })
    }
    res.status(500).json({ success: false, error: error.message })
  }
}

export const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name photo')
      .sort({ createdAt: -1 })
    res.json({ success: true, data: reviews })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user._id })
      .populate('product')
      .sort({ createdAt: -1 })
    res.json({ success: true, data: reviews })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
