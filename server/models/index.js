import { sequelize } from '../config/database.js'
import User from './User.js'
import Product from './Product.js'
import Order from './Order.js'
import OrderItem from './OrderItem.js'
import Address from './Address.js'
import PaymentMethod from './PaymentMethod.js'
import Review from './Review.js'
import Favorite from './Favorite.js'
import Coupon from './Coupon.js'
import Notification from './Notification.js'
import RefreshToken from './RefreshToken.js'

// Definir relacionamentos
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' })
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' })

User.hasMany(Address, { foreignKey: 'userId', as: 'addresses' })
Address.belongsTo(User, { foreignKey: 'userId', as: 'user' })

User.hasMany(PaymentMethod, { foreignKey: 'userId', as: 'paymentMethods' })
PaymentMethod.belongsTo(User, { foreignKey: 'userId', as: 'user' })

User.hasMany(Review, { foreignKey: 'userId', as: 'reviews' })
Review.belongsTo(User, { foreignKey: 'userId', as: 'user' })

User.hasMany(Favorite, { foreignKey: 'userId', as: 'favorites' })
Favorite.belongsTo(User, { foreignKey: 'userId', as: 'user' })

User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' })
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' })

User.hasMany(RefreshToken, { foreignKey: 'userId', as: 'refreshTokens' })
RefreshToken.belongsTo(User, { foreignKey: 'userId', as: 'user' })

Product.hasMany(Review, { foreignKey: 'productId', as: 'reviews' })
Review.belongsTo(Product, { foreignKey: 'productId', as: 'product' })

Product.hasMany(Favorite, { foreignKey: 'productId', as: 'favorites' })
Favorite.belongsTo(Product, { foreignKey: 'productId', as: 'product' })

Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' })
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' })

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' })
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' })

Order.belongsTo(Address, { foreignKey: 'addressId', as: 'address' })
Order.belongsTo(PaymentMethod, { foreignKey: 'paymentMethodId', as: 'paymentMethod' })
Order.belongsTo(Coupon, { foreignKey: 'couponId', as: 'coupon' })

export {
  sequelize,
  User,
  Product,
  Order,
  OrderItem,
  Address,
  PaymentMethod,
  Review,
  Favorite,
  Coupon,
  Notification,
  RefreshToken
}
