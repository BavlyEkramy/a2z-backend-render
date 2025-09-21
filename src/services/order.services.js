const CreateError = require('http-errors')
const Order = require('../models/order.model')
const Cart = require('../models/cart.model')
const CartItem = require('../models/cartItem.model')

exports.createOrderService = async (req) => {
  const { address, deliveryPrice, deliveryDate } = req.body
  const userId = req.user.id


  const cart = await Cart.findOne({userId})
  if (!cart || cart.totalQty === 0) {
    throw CreateError(400, 'Cart is empty or not found')
  }


  const totalAmount = cart.totalPrice + (deliveryPrice || 0)

  const order = await Order.create({
    cartId: cart._id,
    userId,
    address,
    deliveryPrice,
    deliveryDate
  })



  return {
    status: 'success',
    message: 'Order created successfully',
    data: {
      order,
      totalAmount
    }
  }
}


exports.getUserOrdersService = async (req) => {
  const userId = req.user._id
  const orders = await Order.find({ userId })
    .populate('cartId')
    .sort({ createdAt: -1 })

  return {
    status: 'success',
    results: orders.length,
    data: orders
  }
}

exports.getOrderByIdService = async (req) => {
  const { orderId } = req.params

  const order = await Order.findOne({ orderId }).populate({
    path: 'cartId',
    populate: { path: 'userId' }
  })

  if (!order) {
    throw CreateError(404, 'Order not found')
  }

  return {
    status: 'success',
    data: order
  }
}

exports.updateOrderStatusService = async (req) => {
  const { orderId } = req.params
  const { status } = req.body

  const order = await Order.findOneAndUpdate(
    { orderId },
    { status },
    { new: true }
  )

  if (!order) {
    throw CreateError(404, 'Order not found')
  }

  return {
    status: 'success',
    message: 'Order status updated successfully',
    data: order
  }
}
