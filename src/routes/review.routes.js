const express = require('express')
const router = express.Router()

const reviewController = require('../controllers/review.controller')
const { protect } = require('../middlewares/protect.middleware')
const { restrictTo } = require('../middlewares/restrictTo.middleware')
const validateBodyMiddleware = require('../middlewares/validateBody.middleware')
const { reviewSchema } = require('../schemas/review.schemas') 


router.post(
  '/',
  protect, 
  restrictTo('user', 'admin'), 
  validateBodyMiddleware(reviewSchema), 
  reviewController.addReview
)


router.get('/:productId', reviewController.getReviews)


router.put(
  '/:productId',
  protect,
  restrictTo('user', 'admin'),
  validateBodyMiddleware(reviewSchema),
  reviewController.updateReview
)


router.delete(
  '/:productId',
  protect,
  restrictTo('user', 'admin'),
  reviewController.deleteReview
)

module.exports = router
