const Product = require('../models/product.model')
const Review = require('../models/review.model')
const APIFeatures = require('../utils/apiFeatures')
const logger = require('../utils/logger')
const CreateError = require('http-errors')

exports.createProductService = async (req, res) => {
  logger.info('POST /app/v1/product endpoint called', {
    lang: req.getLocale()
  })

  let createProduct = req.body
  createProduct.imageList = []
  req.files.map((file) => {
    // console.log('file.path ', file.path)
    createProduct.imageList.push(file.path)
  })
  // createProduct.imageList = imageList
  const product = await Product.create(createProduct)

  return {
    status: 'success',
    message: req.__('product.created_successfully'),
    product
  }
}

exports.getAllProductsService = async (req, res) => {
  logger.info('GET /app/v1/product endpoint called', {
    lang: req.getLocale()
  })
  const features = new APIFeatures(Product.find(), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate()

  const products = await features.query.populate({
    path: 'productReview',
    options: { limit: 10 }
  })
  return {
    status: 'success',
    length: products.length,
    data: products
  }
}

exports.getProductByIdService = async (req, res) => {
  logger.info(`GET /app/v1/product/${req.params.id} endpoint called`, {
    lang: req.getLocale()
  })

  const product = await Product.findById(req.params.id).populate({
    path: 'productReview',
    options: { limit: 10 }
  })
  if (!product) {
    throw CreateError(404, req.__('product.not_found'))
  }

  const summary = await product.getReviewSummary()
  return {
    status: 'success',
    product: {
      ...product.toObject(),
      reviewSummary: summary
    }
  }
}

exports.updateProductService = async (req, res) => {
  logger.info(`PUT /app/v1/product/${req.params.id} endpoint called`, {
    lang: req.getLocale()
  })

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  if (!product) {
    throw CreateError(404, req.__('product.not_found'))
  }

  return {
    status: 'success',
    message: req.__('product.updated_successfully'),
    product
  }
}

exports.deleteProductService = async (req, res) => {
  logger.info(`DELETE /app/v1/product/${req.params.id} endpoint called`, {
    lang: req.getLocale()
  })

  const product = await Product.findByIdAndDelete(req.params.id)

  if (!product) {
    throw CreateError(404, req.__('product.not_found'))
  }

  return {
    status: 'success',
    message: req.__('product.deleted_successfully')
  }
}

// exports.filterProductsService = async (req) => {
//   logger.info(`GET /app/v1/products/filter endpoint called`, {
//     // lang: req.getLocale()
//   })

//   const { q, letter, category, minPrice, maxPrice } = req.query

//   let filter = { $and: [] }

//   if (q) {
//     filter.$and.push({
//       $or: [
//         { name: { $regex: q, $options: 'i' } },
//         { description: { $regex: q, $options: 'i' } }
//       ]
//     })
//   }

//   if (letter) {
//     const regex = new RegExp('^' + letter, 'i')
//     filter.$and.push({ name: regex })
//   }

//   if (category) {
//     filter.$and.push({ category })
//   }

//   if (minPrice || maxPrice) {
//     let priceFilter = {}
//     if (minPrice) priceFilter.$gte = Number(minPrice)
//     if (maxPrice) priceFilter.$lte = Number(maxPrice)
//     filter.$and.push({ price: priceFilter })
//   }

//   if (filter.$and.length === 0) {
//     filter = {}
//   }

//   const products = await Product.find(filter)

//   return {
//     status: 'success',
//     message: req.__('product.filtered_successfully'),
//     count: products.length,
//     products
//   }
// }
