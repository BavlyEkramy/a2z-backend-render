const {
  createProductService,
  getAllProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService,
  filterProductsService
} = require('../services/product.services')

const createProductController = async (req, res, next) => {
  try {
    const result = await createProductService(req, res)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

const getAllProductsController = async (req, res, next) => {
  try {
    const result = await getAllProductsService(req, res)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

const getProductByIdController = async (req, res, next) => {
  try {
    const result = await getProductByIdService(req, res)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

const updateProductController = async (req, res, next) => {
  try {
    const result = await updateProductService(req, res)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

const deleteProductController = async (req, res, next) => {
  try {
    const result = await deleteProductService(req, res)
    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

const filterProducts = async (req, res, next) => {
  try {
    const result = await filterProductsService(req.query)

    return res.status(200).json({
      status: 'success',
      message: req.__('product.filtered_successfully'),
      ...result
    })
  } catch (err) {
    next(err)
  }
}


module.exports = {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
  filterProducts
}
