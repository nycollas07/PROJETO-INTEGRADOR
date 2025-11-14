import mongoose from 'mongoose'

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Código do cupom é obrigatório'],
    unique: true,
    uppercase: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  discountType: {
    type: String,
    enum: ['percentage', 'fixed'],
    required: true
  },
  discountValue: {
    type: Number,
    required: true,
    min: 0
  },
  minOrderValue: {
    type: Number,
    default: 0
  },
  maxDiscount: {
    type: Number // Para cupons de porcentagem
  },
  usageLimit: {
    type: Number,
    default: null // null = ilimitado
  },
  usageCount: {
    type: Number,
    default: 0
  },
  usersUsed: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  validFrom: {
    type: Date,
    default: Date.now
  },
  validUntil: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// Check if coupon is valid
couponSchema.methods.isValid = function(userId, orderValue) {
  const now = new Date()
  
  if (!this.isActive) return { valid: false, message: 'Cupom inativo' }
  if (now < this.validFrom) return { valid: false, message: 'Cupom ainda não válido' }
  if (now > this.validUntil) return { valid: false, message: 'Cupom expirado' }
  if (this.usageLimit && this.usageCount >= this.usageLimit) {
    return { valid: false, message: 'Cupom esgotado' }
  }
  if (this.usersUsed.includes(userId)) {
    return { valid: false, message: 'Você já usou este cupom' }
  }
  if (orderValue < this.minOrderValue) {
    return { valid: false, message: `Valor mínimo do pedido: R$ ${this.minOrderValue.toFixed(2)}` }
  }
  
  return { valid: true }
}

// Calculate discount
couponSchema.methods.calculateDiscount = function(orderValue) {
  if (this.discountType === 'percentage') {
    const discount = (orderValue * this.discountValue) / 100
    return this.maxDiscount ? Math.min(discount, this.maxDiscount) : discount
  } else {
    return this.discountValue
  }
}

export default mongoose.model('Coupon', couponSchema)
