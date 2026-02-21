import Student from "../schema/student.schema.js";
import Payment from "../schema/payment.schema.js";
import Group from "../schema/group.schema.js";
import { createError, ERRORS } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class StudentController extends BaseController {
    constructor() {
        super(Student, [{ path: "group", populate: ["course", "teacher"] }, "payments"]);
    }

    createStudent = async (req, res) => {
        try {
            const existsPhone = await Student.findOne({ phone: req.body?.phone });
            if (existsPhone) {
                throw createError(ERRORS.STUDENT_PHONE_EXISTS);
            }

            const existsGroup = await Group.findById(req.body?.group);
            if (!existsGroup) {
                throw createError(ERRORS.STUDENT_GROUP_NOT_FOUND);
            }

            const student = await Student.create(req.body);

            const data = await Student.findById(student._id)
                .populate({ path: "group", populate: ["course", "teacher"] })
                .populate("payments");

            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updateStudent = async (req, res) => {
        try {
            const id = req.params.id;
            await this.checkById(id);

            const { phone, group } = req.body;

            if (phone) {
                const exists = await Student.findOne({ phone });
                if (exists && String(exists._id) !== id) {
                    throw createError(ERRORS.STUDENT_PHONE_EXISTS);
                }
            }

            if (group) {
                const existsGroup = await Group.findById(group);
                if (!existsGroup) {
                    throw createError(ERRORS.STUDENT_GROUP_NOT_FOUND);
                }
            }

            const data = await Student.findByIdAndUpdate(id, req.body, { new: true })
                .populate({ path: "group", populate: ["course", "teacher"] })
                .populate("payments");

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    deleteStudent = async (req, res) => {
        try {
            const id = req.params?.id;
            await this.checkById(id);

            await Payment.deleteMany({ student: id });
            await Student.findByIdAndDelete(id);

            return successRes(res, {});
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new StudentController();