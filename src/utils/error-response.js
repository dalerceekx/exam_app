export const errorRes = (res, error) => {
    const statusCode = error.statusCode ? error.statusCode : 500;
    const message = error.message ? error.message : "Internal server error";
    const errorCode = error.errorCode ? error.errorCode : "INTERNAL_ERROR";

    return res.status(statusCode).json({
        statusCode,
        errorCode,
        message
    });
};
