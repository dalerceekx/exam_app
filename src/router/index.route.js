import { Router } from "express";
import teacherRouter from "./teacher.route.js";
import courseRouter from "./course.route.js";
import groupRouter from "./group.route.js";
import studentRouter from "./student.route.js";
import paymentRouter from "./payment.route.js";

const router = Router();

router
    .use("/teachers", teacherRouter)
    .use("/courses", courseRouter)
    .use("/groups", groupRouter)
    .use("/students", studentRouter)
    .use("/payments", paymentRouter);

export default router;
