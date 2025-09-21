const express = require('express')
const router = express.Router()

const {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
  filterProducts
} = require('../controllers/product.controller.js')

const { productSchema } = require('../schemas/product.schemas.js')
const validateBodyMiddleware = require('../middlewares/validateBody.middleware')
const { protect } = require('../middlewares/protect.middleware.js')
const { restrictTo } = require('../middlewares/restrictTo.middleware.js')
const uploadMiddleware = require('../middlewares/uploadFiles.js')
const { roles } = require('../types/user.enum.js')

// router.get('/filter', filterProducts)

router.post(
  '/',
  protect,
  restrictTo(roles.Operation, roles.Admin),
  uploadMiddleware.array('image', 5),
  validateBodyMiddleware(productSchema),
  createProductController
)
router.get('/', getAllProductsController)

router.get('/:id', getProductByIdController)
router.put(
  '/:id',
  protect,
  restrictTo(roles.Admin, roles.Operation),
  validateBodyMiddleware(productSchema),
  updateProductController
)

router.delete(
  '/:id',
  protect,
  restrictTo(roles.Admin, roles.Operation),
  deleteProductController
)
module.exports = router
