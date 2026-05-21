const Joi = require("joi")

// Common validation schemas
const schemas = {
  id: Joi.string().uuid().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().min(2).max(100).required(),
  phone: Joi.string()
    .pattern(/^[+]?[1-9][\d\s\-$$$$]{7,15}$/)
    .optional(),
  price: Joi.number().positive().precision(2).required(),
  rating: Joi.number().min(1).max(5).required(),
  pagination: {
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
  },
}

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body)
    if (error) {
      return res.status(400).json({
        error: error.details[0].message,
        field: error.details[0].path[0],
      })
    }
    req.validatedData = value
    next()
  }
}

// Query validation middleware
const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query)
    if (error) {
      return res.status(400).json({
        error: error.details[0].message,
        field: error.details[0].path[0],
      })
    }
    req.validatedQuery = value
    next()
  }
}

module.exports = {
  schemas,
  validate,
  validateQuery,
}
