const Joi = require('joi')

// Schema for creating notification
const createNotificationSchema = Joi.object({
  userID: Joi.string().required().messages({
    'string.empty': 'Notification.معرف المستخدم مطلوب',
    'any.required': 'Notification.معرف المستخدم مطلوب'
  }),
  title: Joi.string().required().messages({
    'string.empty': 'Notification.عنوان الإشعار مطلوب',
    'any.required': 'Notification.عنوان الإشعار مطلوب'
  }),
  message: Joi.string().min(5).max(500).required().messages({
    'string.empty': 'Notification.رسالة الإشعار مطلوبة',
    'string.min': 'Notification.رسالة الإشعار يجب أن تكون 5 أحرف على الأقل',
    'string.max': 'Notification.رسالة الإشعار يجب أن تكون 500 حرف على الأكثر',
    'any.required': 'Notification.رسالة الإشعار مطلوبة'
  }),
  type: Joi.string()
    .valid('info', 'success', 'warning', 'error')
    .default('info')
    .messages({
      'any.only':
        'Notification.نوع الإشعار يجب أن يكون: info, success, warning, أو error'
    }),
  actionUrl: Joi.string().uri().allow('').optional().messages({
    'string.uri': 'Notification.رابط الإجراء يجب أن يكون رابط صحيح'
  })
})

// Schema for updating notification
const updateNotificationSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional().messages({
    'string.min': 'عنوان الإشعار يجب أن يكون 3 أحرف على الأقل',
    'string.max': 'عنوان الإشعار يجب أن يكون 100 حرف على الأكثر'
  }),
  message: Joi.string().min(5).max(500).optional().messages({
    'string.min': 'رسالة الإشعار يجب أن تكون 5 أحرف على الأقل',
    'string.max': 'رسالة الإشعار يجب أن تكون 500 حرف على الأكثر'
  }),
  type: Joi.string()
    .valid('info', 'success', 'warning', 'error')
    .optional()
    .messages({
      'any.only': 'نوع الإشعار يجب أن يكون: info, success, warning, أو error'
    }),
  isRead: Joi.boolean().optional(),
  actionUrl: Joi.string().uri().allow('').optional().messages({
    'string.uri': 'رابط الإجراء يجب أن يكون رابط صحيح'
  })
})

module.exports = {
  createNotificationSchema,
  updateNotificationSchema
}
