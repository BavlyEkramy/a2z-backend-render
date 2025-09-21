const Joi = require('joi')

const productSchema = Joi.object(
  {
  category: Joi.string().required().messages({
    'any.required': 'Category is required'
  }),
  name: Joi.string().trim().required().messages({
    'any.required': 'Name is required'
  }),
  description: Joi.string().allow('', null),
  imageList: Joi.array().items(Joi.string().uri()).messages({
    'string.uri': 'Invalid image URL'
  }),
  price: Joi.number().positive().required().messages({
    'any.required': 'Price is required',
    'number.positive': 'Price must be positive'
  }),
  stockQty: Joi.number().integer().min(0).default(0).messages({
    'number.min': 'Stock cannot be negative'
  }),
  stockType: Joi.string().valid('unit', 'kg', 'ton').default('unit').messages({
    'any.only': 'Invalid stock type'
  }),
  advProduct: Joi.array().items(Joi.string()).default([]).messages({
    'array.base': 'advProduct must be an array of strings',
    'string.base': 'advProduct items must be strings'
  }),
  weightUnit: Joi.string().valid('kg', 'ton').optional().messages({
    'any.only': 'Invalid weight unit'
  }),
  averageRate: Joi.number()
    .min(0)
    .max(5)
    .default(0)
    .messages({
      'number.min': 'Rating must be at least 0',
      'number.max': 'Rating cannot exceed 5'
    })
}
)

module.exports = { productSchema }
