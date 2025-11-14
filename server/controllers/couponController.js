import Coupon from '../models/Coupon.js'

export const validateCoupon = async (req, res) => {
  try {
    const { code, orderValue } = req.body
    const coupon = await Coupon.findOne({ code: code.toUpperCase() })

    if (!coupon) {
      return res.status(404).json({ success: false, error: 'Cupom não encontrado' })
    }

    const validation = coupon.isValid(req.user._id, orderValue)
    
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.message })
    }

    const discount = coupon.calculateDiscount(orderValue)

    res.json({
      success: true,
      data: {
        coupon,
        discount,
        finalValue: orderValue - discount
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const applyCoupon = async (req, res) => {
  try {
    const { code } = req.body
    const coupon = await Coupon.findOne({ code: code.toUpperCase() })

    if (!coupon) {
      return res.status(404).json({ success: false, error: 'Cupom não encontrado' })
    }

    coupon.usageCount += 1
    coupon.usersUsed.push(req.user._id)
    await coupon.save()

    res.json({ success: true, message: 'Cupom aplicado' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
