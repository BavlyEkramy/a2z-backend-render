const Joi = require('joi')
const { orderStatus } = require('../types/order.enum')

exports.createOrderSchema = Joi.object({
  address: Joi.object({
    firstName: Joi.string().trim().required(),
    lastName: Joi.string().trim().required(),
    phoneNumber: Joi.string()
      .pattern(/^01[0-2,5]{1}[0-9]{8}$/)
      .required(),
    address: Joi.string().required(),
    city: Joi.string().required(),
    region: Joi.string().required()
  }).required(),
  deliveryPrice: Joi.number().min(0).optional(),
  deliveryDate: Joi.date().optional()
})

exports.updateOrderStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...Object.values(orderStatus))
    .required()
})
