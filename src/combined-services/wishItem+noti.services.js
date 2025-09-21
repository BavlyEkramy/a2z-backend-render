const { default: mongoose } = require('mongoose')
const {
  createNotificationServices
} = require('../services/notification.services')
const { createWishItemService } = require('../services/wishItem.services')

exports.createWishWithNoti = async (req, res) => {
  req.noti = {
    userID: req.user._id,
    title: 'create noti with wish item',
    message: 'hello'
  }
  const session = await mongoose.startSession()
  session.startTransaction()
  try {
    await createNotificationServices(req, res, session)
    const result = await createWishItemService(req, res, session)

    return result
  } catch (err) {
    await session.abortTransaction()
    throw err
  } finally {
    session.endSession()
  }
}
