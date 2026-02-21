import Group from "../schema/group.schema.js";
import Teacher from "../schema/teacher.schema.js";
import Course from "../schema/course.schema.js";
import { createError, ERRORS } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class GroupController extends BaseController {
    constructor() {
        super(Group, ["course", "teacher", "students"]);
    }

    createGroup = async (req, res) => {
        try {
            const existsName = await Group.findOne({ name: req.body?.name });
            if (existsName) {
                throw createError(ERRORS.GROUP_NAME_EXISTS);
            }

            const existsTeacher = await Teacher.findById(req.body?.teacher);
            if (!existsTeacher) {
                throw createError(ERRORS.GROUP_TEACHER_NOT_FOUND);
            }

            const existsCourse = await Course.findById(req.body?.course);
            if (!existsCourse) {
                throw createError(ERRORS.GROUP_COURSE_NOT_FOUND);
            }

            const data = await Group.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updateGroup = async (req, res) => {
        try {
            const id = req.params.id;
            await this.checkById(id);

            const { name, teacher, course } = req.body;

            if (name) {
                const existsName = await Group.findOne({ name });
                if (existsName && String(existsName._id) !== id) {
                    throw createError(ERRORS.GROUP_NAME_EXISTS);
                }
            }

            if (teacher) {
                const existsTeacher = await Teacher.findById(teacher);
                if (!existsTeacher) {
                    throw createError(ERRORS.GROUP_TEACHER_NOT_FOUND);
                }
            }

            if (course) {
                const existsCourse = await Course.findById(course);
                if (!existsCourse) {
                    throw createError(ERRORS.GROUP_COURSE_NOT_FOUND);
                }
            }

            const data = await Group.findByIdAndUpdate(id, req.body, { new: true });
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new GroupController();