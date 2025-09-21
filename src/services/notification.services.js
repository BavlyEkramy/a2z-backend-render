const Notification = require('../models/notification.model')
const ApiFeatures = require('../utils/apiFeatures')
const logger = require('../utils/logger')

exports.createNotificationServices = async (req, res) => {
  const notification = await Notification.create(req.noti)

  return {
    status: 'success',
    message: req.__('notification.created_successfully'),
    notification
  }
}

exports.getNotificationsForUserServices = async (req, res) => {
  try {
    const features = new ApiFeatures(
      Notification.find({ userID: req.user._id }),
      req.query
    )
      .filter()
      .sort()
      .limitFields()
      .paginate()

    const notifications = await features.query
    // const total = await Notification.countDocuments({ user: req.user._id })

    return {
      success: true,
      length: notifications.length,
      data: notifications
    }
  } catch (error) {
    logger.error('Error getting notifications for user:', error)
    throw new Error('Notification.Error getting notifications')
  }
}

exports.getUnreadCount = async (req, res) => {
  const unreadCount = await Notification.countDocuments({
    userID: req.user._id,
    isRead: false
  })
  return {
    success: true,
    data: { unreadCount }
  }
}

exports.markAsRead = async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, userID: req.user._id },
    { isRead: true },
    { new: true }
  )

  if (!notification) {
    throw new Error('Notification.Notification not found')
  }

  return {
    success: true,
    data: notification,
    message: 'Notification.Notification updated successfully'
  }
}

exports.markAllAsRead = async (req, res) => {
  const result = await Notification.updateMany(
    { userID: req.user._id, isRead: false },
    { isRead: true }
  )
  return {
    success: true,
    message: `Notification.Notification updated successfully`,
    data: { updatedCount: result.modifiedCount }
  }
}

exports.deleteNotification = async (req, res) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    userID: req.user._id
  })

  if (!notification) {
    throw new Error('Notification.Notification not found')
  }

  return {
    success: true,
    message: 'Notification.Notification deleted successfully'
  }
}

exports.deleteAllNotifications = async (req, res) => {
  const result = await Notification.deleteMany({ userID: req.user._id })
  if (result.deletedCount == 0) {
    return {
      success: true,
      message: `Notification.Nothing exists to delete.`
    }
  } else
    return {
      success: true,
      message: `Notification.Notification deleted successfully`,
      deletedCount: result.deletedCount
    }
}
