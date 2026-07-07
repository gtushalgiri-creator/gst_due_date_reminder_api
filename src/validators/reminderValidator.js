const Joi = require("joi");

exports.createReminderSchema = Joi.object({
    gstNumber: Joi.string().required(),

    businessName: Joi.string()
        .min(2)
        .max(100)
        .required(),

    dueDate: Joi.date()
        .greater("now")
        .required()
        .messages({
            "date.greater": "Due Date cannot be in the past"
        }),

    email: Joi.string()
        .email()
        .required(),

    status: Joi.string()
        .valid("Pending", "Completed")
        .optional()
});

exports.updateReminderSchema = Joi.object({
    gstNumber: Joi.string(),

    businessName: Joi.string()
        .min(2)
        .max(100),

    dueDate: Joi.date()
        .greater("now")
        .messages({
            "date.greater": "Due Date cannot be in the past"
        }),

    email: Joi.string()
        .email(),

    status: Joi.string()
        .valid("Pending", "Completed")
}).min(1);