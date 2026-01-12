const joi = require("joi");

const productSchema = joi.object({
  name: joi.string().required(),
  description: joi.string().required().min(10).max(30),
  price: joi.number().required().default(500).max(10000),
  image: joi.string().uri().optional().allow(""),
  imageHover: joi.string().uri().optional().allow(""),
});

module.exports = { productSchema };
