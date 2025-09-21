const CreateError = require('http-errors')
const Review = require('../models/review.model')
const logger = require('../utils/logger')

exports.addReviewService = async (req) => {
  logger.info(`POST /app/v1/review endpoint called`, {
    lang: req.getLocale(),
    user: req.user.id,
    productId: req.body.productId
  })
  try {
    const { productId, description, rateNum } = req.body

    const review = await Review.create({
      userId: req.user.id,
      productId,
      description,
      rateNum,
      date: new Date()
    })

    return {
      status: 'success',
      message: req.__('review.added_successfully'),
      data: {review}
    }
  } catch (error) {
    if ((error && error.code === 11000) || error?.message?.includes('E11000')) {
      throw CreateError(409, req.__('wish_item.already_exists'))
    }
    throw error
  }
}

exports.getReviewsService = async (req) => {
  logger.info(`GET /app/v1/review/${req.params.productId} endpoint called`, {
    lang: req.getLocale()
  })

  const reviews = await Review.find({ productId: req.params.productId })
    .populate('userId', 'firstName lastName email')
    .sort({ date: -1 })

  return {
    status: 'success',
    results: reviews.length,
    data: {reviews}
  }
}

exports.deleteReviewService = async (req) => {
  logger.info(`DELETE /app/v1/review/${req.params.productId} endpoint called`, {
    lang: req.getLocale(),
    user: req.user.id
  })

  const review = await Review.findOneAndDelete({
    userId: req.user.id,
    productId: req.params.productId
  })

  if (!review) {
    throw CreateError(404, req.__('review.not_found'))
  }

  return {
    status: 'success',
    message: req.__('review.deleted_successfully')
  }
}

exports.updateReviewService = async (req) => {
  logger.info(`PUT /app/v1/review/${req.params.productId} endpoint called`, {
    lang: req.getLocale(),
    user: req.user.id
  })

  const { description, rateNum } = req.body

  const review = await Review.findOneAndUpdate(
    { userId: req.user.id, productId: req.params.productId },
    { description, rateNum, date: new Date() },
    { new: true }
  )

  if (!review) {
    throw CreateError(404, req.__('review.not_found'))
  }

  return {
    status: 'success',
    message: req.__('review.updated_successfully'),
    data: {review}
  }
}
