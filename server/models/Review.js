import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Avaliação é obrigatória'],
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    maxlength: 500
  },
  images: [String]
}, {
  timestamps: true
})

// Prevent duplicate reviews
reviewSchema.index({ user: 1, product: 1, order: 1 }, { unique: true })

// Update product rating after review
reviewSchema.post('save', async function() {
  const Product = mongoose.model('Product')
  const reviews = await mongoose.model('Review').find({ product: this.product })
  
  const avgRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
  
  await Product.findByIdAndUpdate(this.product, {
    rating: avgRating,
    reviewCount: reviews.length
  })
})

export default mongoose.model('Review', reviewSchema)
