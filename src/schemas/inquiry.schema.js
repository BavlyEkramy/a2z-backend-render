const Joi = require('joi')

const createInquirySchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required().messages({
    'string.empty': 'inquiry.name_empty',
    'string.min': 'inquiry.name_min_length',
    'string.max': 'inquiry.name_max_length',
    'any.required': 'inquiry.name_required'
  }),
  description: Joi.string().trim().min(10).max(1000).required().messages({
    'string.empty': 'inquiry.description_empty',
    'string.min': 'inquiry.description_min_length',
    'string.max': 'inquiry.description_max_length',
    'any.required': 'inquiry.description_required'
  }),
  phoneNumber: Joi.string()
    .pattern(/^01[0-2,5]{1}[0-9]{8}$/)
    .required()
    .messages({
      'string.pattern.base': 'user.validation.invalid_phone',
      'any.required': 'user.phoneNumber is required'
    }),
  email: Joi.string().email().lowercase().trim().required().messages({
    'string.email': 'inquiry.email_invalid',
    'string.empty': 'inquiry.email_empty',
    'any.required': 'inquiry.email_required'
  })
})

const replyInquirySchema = Joi.object({
  reply: Joi.string().trim().min(1).max(2000).required().messages({
    'string.empty': 'inquiry.reply_empty',
    'string.min': 'inquiry.reply_min_length',
    'string.max': 'inquiry.reply_max_length',
    'any.required': 'inquiry.reply_required'
  })
})

module.exports = {
  createInquirySchema,
  replyInquirySchema
}
