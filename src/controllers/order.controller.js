const {
  createOrderService,
  getUserOrdersService,
  getOrderByIdService,
  updateOrderStatusService
} = require('../services/order.services')

exports.createOrderController = async (req, res, next) => {
  try {
    const result = await createOrderService(req)
    res.status(201).json(result)
  } catch (err) {
    next(err)
  }
}

exports.getUserOrdersController = async (req, res, next) => {
  try {
    const result = await getUserOrdersService(req)
    res.status(200).json(result)
  } catch (err) {
    next(err)
  }
}

exports.getOrderByIdController = async (req, res, next) => {
  try {
    const result = await getOrderByIdService(req)
    res.status(200).json(result)
  } catch (err) {
    next(err)
  }
}

exports.updateOrderStatusController = async (req, res, next) => {
  try {
    const result = await updateOrderStatusService(req)
    res.status(200).json(result)
  } catch (err) {
    next(err)
  }
}
