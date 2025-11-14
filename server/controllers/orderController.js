import Order from '../models/Order.js'
import Notification from '../models/Notification.js'

export const createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      ...req.body,
      user: req.user._id
    })

    await order.populate('items.product address')

    // Create notification
    await Notification.create({
      user: req.user._id,
      type: 'order',
      title: 'Pedido criado',
      message: `Seu pedido #${order._id} foi criado com sucesso`,
      data: { orderId: order._id }
    })

    // Emit socket event
    const io = req.app.get('io')
    io.to(`order-${order._id}`).emit('order-created', order)

    res.status(201).json({ success: true, data: order })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const getOrders = async (req, res) => {
  try {
    const { status } = req.query
    const query = { user: req.user._id }
    if (status) query.status = status

    const orders = await Order.find(query)
      .populate('items.product address')
      .sort({ createdAt: -1 })

    res.json({ success: true, data: orders })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const getOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('items.product address')

    if (!order) {
      return res.status(404).json({ success: false, error: 'Pedido não encontrado' })
    }

    res.json({ success: true, data: order })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ success: false, error: 'Pedido não encontrado' })
    }

    order.status = status
    order.statusHistory.push({ status, note })

    if (status === 'delivered') {
      order.deliveredAt = new Date()
    }

    await order.save()

    // Create notification
    await Notification.create({
      user: order.user,
      type: 'order',
      title: 'Status do pedido atualizado',
      message: `Seu pedido está ${status}`,
      data: { orderId: order._id }
    })

    // Emit socket event
    const io = req.app.get('io')
    io.to(`order-${order._id}`).emit('order-status-updated', { status, order })

    res.json({ success: true, data: order })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const cancelOrder = async (req, res) => {
  try {
    const { reason } = req.body
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    })

    if (!order) {
      return res.status(404).json({ success: false, error: 'Pedido não encontrado' })
    }

    if (!['pending', 'confirmed'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        error: 'Pedido não pode ser cancelado neste status'
      })
    }

    order.status = 'cancelled'
    order.cancelledAt = new Date()
    order.cancellationReason = reason
    await order.save()

    res.json({ success: true, data: order })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
