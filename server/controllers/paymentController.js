import PaymentMethod from '../models/PaymentMethod.js'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const getPaymentMethods = async (req, res) => {
  try {
    const methods = await PaymentMethod.find({ user: req.user._id }).sort({ isDefault: -1 })
    res.json({ success: true, data: methods })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const addPaymentMethod = async (req, res) => {
  try {
    const { cardNumber, cardHolderName, expiryDate, cvv } = req.body
    
    const last4Digits = cardNumber.slice(-4)
    
    const method = await PaymentMethod.create({
      user: req.user._id,
      cardNumber,
      cardHolderName,
      expiryDate,
      last4Digits
    })

    res.status(201).json({ success: true, data: method })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const deletePaymentMethod = async (req, res) => {
  try {
    const method = await PaymentMethod.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    })
    
    if (!method) {
      return res.status(404).json({ success: false, error: 'Método de pagamento não encontrado' })
    }

    res.json({ success: true, message: 'Método removido' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const processPayment = async (req, res) => {
  try {
    const { amount, paymentMethodId } = req.body

    // Create payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'brl',
      payment_method: paymentMethodId,
      confirm: true
    })

    res.json({
      success: true,
      data: {
        transactionId: paymentIntent.id,
        status: paymentIntent.status
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
