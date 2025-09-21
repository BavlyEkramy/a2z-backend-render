const express = require('express')
const router = express.Router()

const {
  createInquiryController,
  getAllInquiriesController,
  updateInquiryController
} = require('../controllers/inquiry.controller')

const {
  createInquirySchema,
  replyInquirySchema
} = require('../schemas/inquiry.schema')

const validateBodyMiddleware = require('../middlewares/validateBody.middleware')
const { protect } = require('../middlewares/protect.middleware')
const { restrictTo } = require('../middlewares/restrictTo.middleware')
const { roles } = require('../types/user.enum')

// Public routes (no authentication required)
router.post(
  '/',
  validateBodyMiddleware(createInquirySchema),
  createInquiryController
)

// Protected routes (admin only)
router.use(protect)
// router.use(restrictTo(roles.Operation, roles.Admin))

router.get('/', getAllInquiriesController)

router.patch(
  '/:id',
  restrictTo(roles.Operation, roles.Admin),
  validateBodyMiddleware(replyInquirySchema),
  updateInquiryController
)

module.exports = router
