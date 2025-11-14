import mongoose from 'mongoose'
import crypto from 'crypto'

const paymentMethodSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cardNumber: {
    type: String,
    required: [true, 'Número do cartão é obrigatório'],
    set: function(value) {
      // Encrypt card number
      const algorithm = 'aes-256-cbc'
      const key = Buffer.from(process.env.ENCRYPTION_KEY || 'your-32-char-secret-key-change', 'utf8')
      const iv = crypto.randomBytes(16)
      const cipher = crypto.createCipheriv(algorithm, key, iv)
      let encrypted = cipher.update(value, 'utf8', 'hex')
      encrypted += cipher.final('hex')
      return iv.toString('hex') + ':' + encrypted
    }
  },
  cardHolderName: {
    type: String,
    required: [true, 'Nome do titular é obrigatório']
  },
  expiryDate: {
    type: String,
    required: [true, 'Data de validade é obrigatória'],
    match: [/^(0[1-9]|1[0-2])\/\d{2}$/, 'Data inválida (MM/AA)']
  },
  last4Digits: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    enum: ['visa', 'mastercard', 'amex', 'elo', 'other'],
    default: 'other'
  },
  isDefault: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

// Ensure only one default payment method per user
paymentMethodSchema.pre('save', async function(next) {
  if (this.isDefault) {
    await mongoose.model('PaymentMethod').updateMany(
      { user: this.user, _id: { $ne: this._id } },
      { isDefault: false }
    )
  }
  next()
})

export default mongoose.model('PaymentMethod', paymentMethodSchema)
