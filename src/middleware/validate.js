const Joi = require('joi');

const bookSchema = Joi.object({
  title:       Joi.string().min(1).max(255).required(),
  author:      Joi.string().hex().length(24).required(),
  isbn:        Joi.string().optional(),
  genre:       Joi.string().max(100).optional(),
  publishedAt: Joi.date().iso().optional(),
});

const updateBookSchema = Joi.object({
  title:       Joi.string().min(1).max(255),
  author:      Joi.string().hex().length(24),
  isbn:        Joi.string(),
  genre:       Joi.string().max(100),
  publishedAt: Joi.date().iso(),
}).min(1);

const authorSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  bio:  Joi.string().optional(),
});

const updateAuthorSchema = Joi.object({
  name: Joi.string().min(1).max(255),
  bio:  Joi.string(),
}).min(1);

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(422).json({
      error: 'Validation failed',
      details: error.details.map(d => d.message),
    });
  }
  next();
};

module.exports = { validate, bookSchema, updateBookSchema, authorSchema, updateAuthorSchema };
