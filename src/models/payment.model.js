const mongoose = require('mongoose')
const {
  paymentStatus,
  paymentWay,
  paymentWith
} = require('../types/payment.enum')
const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    orderId: {
      type: String,
      ref: 'Order',
      unique: true,
      required: true
    },
    paymentStatus: {
      type: String,
      enum: Object.values(paymentStatus),
      required: true
    },
    paymentWay: {
      type: String,
      enum: Object.values(paymentWay),
      required: true
    },
    paymentWith: {
      type: String,
      enum: Object.values(paymentWith),
      required: true
    },
    NumOperation: {
      type: String,
      required: true
    },
    image: {
      type: String,
      default: null
    },
    totalPrice: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)
const Payment = mongoose.model('Payment', paymentSchema)
module.exports = Payment
