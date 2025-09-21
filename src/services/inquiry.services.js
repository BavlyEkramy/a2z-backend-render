const logger = require('../utils/logger')
const Inquiry = require('../models/inquiry.model')
const CreateError = require('http-errors')
const APIFeatures = require('../utils/apiFeatures')

exports.createInquiryServices = async (req) => {
  logger.info('Creating new inquiry', {
    email: req.body.email,
    lang: req.getLocale()
  })

  const inquiry = await Inquiry.create(req.body)

  return {
    status: 'success',
    message: req.__('inquiry.created_successfully'),
    inquiry
  }
}

exports.getAllInquiriesServices = async (req) => {
  logger.info('Getting all inquiries', {
    lang: req.getLocale()
  })

  const features = new APIFeatures(Inquiry.find(), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate()
  const inquiries = await features.query
  return {
    status: 'success',
    message: req.__('inquiry.inquiries_retrieved_successfully'),
    length: inquiries.length,
    inquiries
  }
}

exports.updateInquiryServices = async (req) => {
  logger.info('Updating inquiry', {
    inquiryId: req.params.id,
    lang: req.getLocale()
  })
  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  if (!inquiry) {
    throw CreateError(404, req.__('inquiry.inquiry_not_found'))
  }

  return {
    status: 'success',
    message: req.__('inquiry.inquiry_updated_successfully'),
    data: inquiry
  }
}
