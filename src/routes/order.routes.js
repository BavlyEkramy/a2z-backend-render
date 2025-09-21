const express = require('express')
const router = express.Router()
const {
  createOrderController,
  getUserOrdersController,
  getOrderByIdController,
  updateOrderStatusController
} = require('../controllers/order.controller')

const { protect } = require('../middlewares/protect.middleware')
const { restrictTo } = require('../middlewares/restrictTo.middleware')
const validateBodyMiddleware = require('../middlewares/validateBody.middleware')
const {
  createOrderSchema,
  updateOrderStatusSchema
} = require('../schemas/order.schema')


router.post(
  '/',
  protect,
  restrictTo('user'),
  validateBodyMiddleware(createOrderSchema),
  createOrderController
)

router.get('/', protect, restrictTo('user'), getUserOrdersController)
router.get('/:orderId', protect, restrictTo('user'), getOrderByIdController)


router.patch(
  '/:orderId/status',
  protect,
  restrictTo('operation'),
  validateBodyMiddleware(updateOrderStatusSchema),
  updateOrderStatusController
)

module.exports = router
