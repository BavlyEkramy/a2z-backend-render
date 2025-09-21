// controllers/review.controller.js
const {
  addReviewService,
  getReviewsService,
  deleteReviewService,
  updateReviewService
} = require('../services/review.services')
const CreateError = require('http-errors')

exports.addReview = async (req, res, next) => {
  try {
    const result = await addReviewService(req)
    res.status(201).json(result)
  } catch (error) {
    if ((error && error.code === 11000) || error?.message?.includes('E11000')) {
      throw CreateError(409, req.__('wish_item.already_exists'))
    }
    next(error)
  }
}

exports.getReviews = async (req, res, next) => {
  try {
    const result = await getReviewsService(req)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

exports.deleteReview = async (req, res, next) => {
  try {
    const result = await deleteReviewService(req)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

exports.updateReview = async (req, res, next) => {
  try {
    const result = await updateReviewService(req)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}
