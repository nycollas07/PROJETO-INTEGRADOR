import Favorite from '../models/Favorite.js'

export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate('product')
    res.json({ success: true, data: favorites })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const addFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.create({
      user: req.user._id,
      product: req.params.productId
    })
    await favorite.populate('product')
    res.status(201).json({ success: true, data: favorite })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, error: 'Produto já está nos favoritos' })
    }
    res.status(500).json({ success: false, error: error.message })
  }
}

export const removeFavorite = async (req, res) => {
  try {
    await Favorite.findOneAndDelete({
      user: req.user._id,
      product: req.params.productId
    })
    res.json({ success: true, message: 'Removido dos favoritos' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
