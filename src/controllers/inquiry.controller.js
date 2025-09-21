const {
  createInquiryServices,
  getAllInquiriesServices,
  updateInquiryServices
} = require('../services/inquiry.services')

const createInquiryController = async (req, res, next) => {
  try {
    const result = await createInquiryServices(req)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

const getAllInquiriesController = async (req, res, next) => {
  try {
    const result = await getAllInquiriesServices(req)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

// const getInquiryByIdController = async (req, res, next) => {
//   try {
//     const result = await getInquiryByIdServices(req)
//     res.status(200).json(result)
//   } catch (error) {
//     next(error)
//   }
// }

const updateInquiryController = async (req, res, next) => {
  try {
    const result = await updateInquiryServices(req)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  createInquiryController,
  getAllInquiriesController,
  updateInquiryController
}
