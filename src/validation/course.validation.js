import Joi from "joi";

class CourseValidation {
    create() {
        return Joi.object({
            title: Joi.string().required(),
            price: Joi.number().positive().required(),
            duration: Joi.number().positive().integer().required()
        });
    }

    update() {
        return Joi.object({
            title: Joi.string().optional(),
            price: Joi.number().positive().optional(),
            duration: Joi.number().positive().integer().optional()
        });
    }
}

export default new CourseValidation();
