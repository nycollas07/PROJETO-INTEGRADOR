import Notification from '../models/Notification.js'

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
    
    const unreadCount = await Notification.countDocuments({
      user: req.user._id,
      isRead: false
    })

    res.json({
      success: true,
      data: notifications,
      unreadCount
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { isRead: true, readAt: new Date() },
      { new: true }
    )

    if (!notification) {
      return res.status(404).json({ success: false, error: 'Notificação não encontrada' })
    }

    res.json({ success: true, data: notification })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { user: req.user._id, isRead: false },
      { isRead: true, readAt: new Date() }
    )

    res.json({ success: true, message: 'Todas as notificações marcadas como lidas' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}
