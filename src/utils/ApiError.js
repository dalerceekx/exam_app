export class ApiError extends Error {
    constructor(message, statusCode, errorCode) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode;
    }
}

export const ERRORS = {

    INVALID_ID: {
        message: "Noto'g'ri ID format",
        statusCode: 400,
        errorCode: "INVALID_ID"
    },
    NOT_FOUND: {
        message: "Ma'lumot topilmadi",
        statusCode: 404,
        errorCode: "NOT_FOUND"
    },

    TEACHER_NOT_FOUND: {
        message: "O'qituvchi topilmadi",
        statusCode: 404,
        errorCode: "TEACHER_NOT_FOUND"
    },
    TEACHER_PHONE_EXISTS: {
        message: "Bu telefon raqamli o'qituvchi allaqachon mavjud",
        statusCode: 409,
        errorCode: "TEACHER_PHONE_EXISTS"
    },

    COURSE_NOT_FOUND: {
        message: "Kurs topilmadi",
        statusCode: 404,
        errorCode: "COURSE_NOT_FOUND"
    },
    COURSE_TITLE_EXISTS: {
        message: "Bu nomdagi kurs allaqachon mavjud",
        statusCode: 409,
        errorCode: "COURSE_TITLE_EXISTS"
    },

    GROUP_NOT_FOUND: {
        message: "Guruh topilmadi",
        statusCode: 404,
        errorCode: "GROUP_NOT_FOUND"
    },
    GROUP_NAME_EXISTS: {
        message: "Bu nomdagi guruh allaqachon mavjud",
        statusCode: 409,
        errorCode: "GROUP_NAME_EXISTS"
    },
    GROUP_TEACHER_NOT_FOUND: {
        message: "Guruh uchun ko'rsatilgan o'qituvchi mavjud emas",
        statusCode: 404,
        errorCode: "GROUP_TEACHER_NOT_FOUND"
    },
    GROUP_COURSE_NOT_FOUND: {
        message: "Guruh uchun ko'rsatilgan kurs mavjud emas",
        statusCode: 404,
        errorCode: "GROUP_COURSE_NOT_FOUND"
    },

    STUDENT_NOT_FOUND: {
        message: "Talaba topilmadi",
        statusCode: 404,
        errorCode: "STUDENT_NOT_FOUND"
    },
    STUDENT_PHONE_EXISTS: {
        message: "Bu telefon raqamli talaba allaqachon mavjud",
        statusCode: 409,
        errorCode: "STUDENT_PHONE_EXISTS"
    },
    STUDENT_GROUP_NOT_FOUND: {
        message: "Talaba uchun ko'rsatilgan guruh mavjud emas",
        statusCode: 404,
        errorCode: "STUDENT_GROUP_NOT_FOUND"
    },

    PAYMENT_NOT_FOUND: {
        message: "To'lov topilmadi",
        statusCode: 404,
        errorCode: "PAYMENT_NOT_FOUND"
    },
    PAYMENT_STUDENT_NOT_FOUND: {
        message: "To'lov uchun ko'rsatilgan talaba mavjud emas",
        statusCode: 404,
        errorCode: "PAYMENT_STUDENT_NOT_FOUND"
    },
    PAYMENT_INVALID_AMOUNT: {
        message: "To'lov miqdori 0 dan katta bo'lishi kerak",
        statusCode: 400,
        errorCode: "PAYMENT_INVALID_AMOUNT"
    },

    VALIDATION_ERROR: {
        message: "Ma'lumotlar noto'g'ri kiritilgan",
        statusCode: 422,
        errorCode: "VALIDATION_ERROR"
    },
};

export const createError = (error) => {
    return new ApiError(error.message, error.statusCode, error.errorCode);
};