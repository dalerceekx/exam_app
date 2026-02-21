import Course from "../schema/course.schema.js";
import { createError, ERRORS } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class CourseController extends BaseController {
    constructor() {
        super(Course, ["groups"]);
    }

    createCourse = async (req, res) => {
        try {
            const exists = await Course.findOne({ title: req.body?.title });
            if (exists) {
                throw createError(ERRORS.COURSE_TITLE_EXISTS);
            }
            const data = await Course.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updateCourse = async (req, res) => {
        try {
            const id = req.params.id;
            await this.checkById(id);
            const { title } = req.body;
            if (title) {
                const exists = await Course.findOne({ title });
                if (exists && String(exists._id) !== id) {
                    throw createError(ERRORS.COURSE_TITLE_EXISTS);
                }
            }
            const data = await Course.findByIdAndUpdate(id, req.body, { new: true });
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new CourseController();