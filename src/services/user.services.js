const logger = require('../utils/logger')
const User = require('../models/user.model')
const CreateError = require('http-errors')
const {
  createPassword,
  showPassword
} = require('../utils/manageOperationPassword')
const { roles } = require('../types/user.enum')

exports.UpdatePasswordServices = async (req) => {
  const user = await User.findOne({ email: req.user.email }).select('+password')
  if (!user || user.length === 0) {
    throw CreateError(401, req.__('user.user not found'))
  }
  logger.info('update password OTP', {
    lang: req.getLocale()
  })
  if (!(await user.checkPassword(req.body.OldPassword))) {
    throw CreateError(401, req.__('user.Incorrect password'))
  }
  user.password = req.body.NewPassword
  await user.save()

  return {
    status: 'success',
    message: req.__('user.Your password updated successfully.')
  }
}

exports.getUserServices = async (req) => {
  logger.info('get user details', {
    lang: req.getLocale()
  })

  return {
    status: 'success',
    message: req.__('user.Your password updated successfully.'),
    user: req.user
  }
}

exports.updateUserServices = async (req) => {
  logger.info('update user ', {
    lang: req.getLocale()
  })
  const editedUser = req.body
  if (req.files?.image) {
    editedUser.image = req.files.image[0].path
  }
  const updatedUser = await User.findByIdAndUpdate(req.user.id, editedUser, {
    new: true,
    runValidators: true
  })
  return {
    status: 'success',
    message: req.__('user.Your profile updated successfully.'),
    user: updatedUser
  }
}

exports.addAddressServices = async (req) => {
  logger.info('Add address', {
    lang: req.getLocale()
  })

  const user = req.user
  if (!user) {
    throw CreateError(404, req.__('user.user not found'))
  }

  // Create new address object with all required fields
  const newAddress = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    phoneNumber: req.body.phoneNumber,
    address: req.body.address,
    city: req.body.city,
    region: req.body.region
  }

  user.address.push(newAddress)
  await user.save()

  return {
    status: 'success',
    message: req.__('user.address added successfully'),
    address: user.address
  }
}

exports.updateAddressServices = async (req) => {
  logger.info('Update address', {
    lang: req.getLocale()
  })

  const user = req.user
  if (!user) {
    throw CreateError(404, req.__('user.user not found'))
  }

  const addressIndex = user.address.findIndex(
    (addr) => addr._id.toString() === req.body.addressId
  )
  if (addressIndex === -1) {
    throw CreateError(404, req.__('user.address not found'))
  }

  if (req.body.firstName)
    user.address[addressIndex].firstName = req.body.firstName
  if (req.body.lastName) user.address[addressIndex].lastName = req.body.lastName
  if (req.body.phoneNumber)
    user.address[addressIndex].phoneNumber = req.body.phoneNumber
  if (req.body.address) user.address[addressIndex].address = req.body.address
  if (req.body.region) user.address[addressIndex].region = req.body.region
  await user.save()

  return {
    status: 'success',
    message: req.__('user.address updated successfully'),
    address: user.address
  }
}

exports.deleteAddressServices = async (req) => {
  logger.info('Delete address', {
    lang: req.getLocale()
  })

  const user = req.user
  if (!user) {
    throw CreateError(404, req.__('user.user not found'))
  }

  const addressIndex = user.address.findIndex(
    (addr) => addr._id.toString() === req.body.addressId
  )
  if (addressIndex === -1) {
    throw CreateError(404, req.__('user.address not found'))
  }

  user.address.splice(addressIndex, 1)
  await user.save()

  return {
    status: 'success',
    message: req.__('user.address deleted successfully'),
    address: user.address
  }
}

exports.createoperationServices = async (req) => {
  logger.info('POST users/create operation endpoint called', req.body, {
    lang: req.getLocale()
  })

  const password = createPassword()
  const user = await User.create({
    ...req.body,
    role: roles.Operation,
    password,
    isVerified: true
  })
  user._doc.password = password

  return {
    status: 'success',
    message: req.__('user.Operation created successfully.'),
    user
  }
}

exports.showPasswordServices = async (req) => {
  logger.info('POST users/show password endpoint called', req.body, {
    lang: req.getLocale()
  })
  const { password, email } = req.query
  const currentUser = await User.findById(req.user.id).select('+password')
  if (!currentUser || !(await currentUser.checkPassword(password))) {
    throw CreateError(401, req.__('user.Incorrect password'))
  }
  const operation = await User.findOne({ email }).select('+password')
  if (!operation) {
    throw CreateError(401, req.__('user.Incorrect operation'))
  }
  const pass = await showPassword(operation.password)
  return {
    status: 'success',
    data: { password: pass }
  }
}

exports.getAllOperationServices = async (req) => {
  logger.info('get All operation details', {
    lang: req.getLocale()
  })

  const operations = await User.find({ role: roles.Operation })

  return {
    status: 'success',
    message: req.__('user.Your password updated successfully.'),
    length: operations.length,
    operations
  }
}
