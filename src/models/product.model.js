const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String
    },
    imageList: {
      type: [String]
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    stockQty: {
      type: Number,
      default: 0,
      min: 0
    },
    stockType: {
      type: String,
      enum: ['unit', 'kg', 'ton'],
      default: 'unit'
    },
    advProduct: {
      type: [String],
      default: []
    },
    weightUnit: {
      type: String,
      enum: ['kg', 'ton']
    },
    averageRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)
productSchema.virtual('productReview', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'productId'
})

// Method to get review summary
productSchema.methods.getReviewSummary = async function () {
  const Review = mongoose.model('Review')

  const summary = await Review.aggregate([
    { $match: { productId: this._id } },
    {
      $group: {
        _id: null,
        averageRate: { $avg: '$rateNum' },
        totalReviews: { $sum: 1 },
        rateDistribution: {
          $push: '$rateNum'
        }
      }
    },
    {
      $project: {
        _id: 0,
        averageRate: { $round: ['$averageRate', 2] },
        totalReviews: 1,
        rateDistribution: {
          5: {
            $size: {
              $filter: {
                input: '$rateDistribution',
                cond: { $eq: ['$$this', 5] }
              }
            }
          },
          4: {
            $size: {
              $filter: {
                input: '$rateDistribution',
                cond: { $eq: ['$$this', 4] }
              }
            }
          },
          3: {
            $size: {
              $filter: {
                input: '$rateDistribution',
                cond: { $eq: ['$$this', 3] }
              }
            }
          },
          2: {
            $size: {
              $filter: {
                input: '$rateDistribution',
                cond: { $eq: ['$$this', 2] }
              }
            }
          },
          1: {
            $size: {
              $filter: {
                input: '$rateDistribution',
                cond: { $eq: ['$$this', 1] }
              }
            }
          }
        }
      }
    }
  ])

  summary[0].rateDistribution = summary[0].rateDistribution[0]
  return (
    summary[0] || {
      averageRate: 0,
      totalReviews: 0,
      rateDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    }
  )
}

const Product = mongoose.model('Product', productSchema)
module.exports = Product
