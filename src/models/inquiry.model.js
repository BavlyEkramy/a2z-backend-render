const mongoose = require('mongoose')
const validator = require('validator')

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Inquiry.Inquiry name is required'],
      trim: true,
      minlength: [2, 'Inquiry.Name must be at least 2 characters long'],
      maxlength: [100, 'Inquiry.Name cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Inquiry.Inquiry description is required'],
      trim: true,
      minlength: [10, 'Inquiry.escription must be at least 10 characters long'],
      maxlength: [1000, 'Inquiry.Description cannot exceed 1000 characters']
    },
    phoneNumber: {
      type: String,
      required: [true, 'Inquiry.Phone number is required'],
      validate: {
        validator: function (val) {
          return /^01[0-2,5]{1}[0-9]{8}$/.test(val)
        },
        message: 'Inquiry.Please provide a valid phone number'
      }
    },
    email: {
      type: String,
      required: [true, 'Inquiry.Email is required'],
      lowercase: true,
      trim: true,
      validate: [
        validator.isEmail,
        'Inquiry.Please provide a valid email address'
      ]
    },
    reply: {
      type: String,
      default: null,
      trim: true
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)

inquirySchema.index({ email: 1, createdAt: -1 })
inquirySchema.index({ status: 1, createdAt: -1 })

const Inquiry = mongoose.model('Inquiry', inquirySchema)

module.exports = Inquiry
