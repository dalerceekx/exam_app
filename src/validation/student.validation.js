import Joi from "joi";

class StudentValidation {
    create() {
        return Joi.object({
            fullName: Joi.string().required(),
            phone: Joi.string().optional(),
            age: Joi.number().integer().min(5).max(100).required(),
            group: Joi.string().required()        
        });
    }

    update() {
        return Joi.object({
            fullName: Joi.string().optional(),
            phone: Joi.string().optional(),
            age: Joi.number().integer().min(5).max(100).optional(),
            group: Joi.string().optional()
        });
    }
}

export default new StudentValidation();
