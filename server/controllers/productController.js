import Product from '../models/Product.js'

export const getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query
    const products = await Product.find({ isAvailable: true })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })

    const count = await Product.countDocuments({ isAvailable: true })

    res.json({
      success: true,
      data: products,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).json({ success: false, error: 'Produto não encontrado' })
    }
    res.json({ success: true, data: product })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query
    const products = await Product.find({
      $text: { $search: q },
      isAvailable: true
    })
    res.json({ success: true, data: products })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const getByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category,
      isAvailable: true
    })
    res.json({ success: true, data: products })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
