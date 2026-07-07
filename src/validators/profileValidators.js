const Joi = require("joi");

exports.updateProfileSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(50),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .messages({
            "string.pattern.base": "Phone number must contain exactly 10 digits."
        }),

    bio: Joi.string()
        .trim()
        .max(250)
}).min(1);