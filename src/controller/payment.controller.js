import Payment from "../schema/payment.schema.js";
import Student from "../schema/student.schema.js";
import { createError, ERRORS } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class PaymentController extends BaseController {
    constructor() {
        super(Payment, [{ path: "student", populate: { path: "group", populate: "course" } }]);
    }

    createPayment = async (req, res) => {
        try {
            const existsStudent = await Student.findById(req.body?.student);
            if (!existsStudent) {
                throw createError(ERRORS.PAYMENT_STUDENT_NOT_FOUND);
            }

            const payment = await Payment.create(req.body);

            const data = await Payment.findById(payment._id)
                .populate({ path: "student", populate: { path: "group", populate: "course" } });

            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updatePayment = async (req, res) => {
        try {
            const id = req.params?.id;
            await this.checkById(id);

            const { student } = req.body;
            if (student) {
                const existsStudent = await Student.findById(student);
                if (!existsStudent) {
                    throw createError(ERRORS.PAYMENT_STUDENT_NOT_FOUND);
                }
            }

            const data = await Payment.findByIdAndUpdate(id, req.body, { new: true })
                .populate({ path: "student", populate: { path: "group", populate: "course" } });

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new PaymentController();