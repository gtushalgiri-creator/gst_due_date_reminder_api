const logger = require("./logger");

module.exports = (
    res,
    error,
    req
) => {

    logger.error({

        requestId: req?.requestId,
        method: req?.method,
        url: req?.originalUrl,
        message: error.message,
        stack: error.stack

    });

    return res.status(500).json({

        success: false,
        requestId: req?.requestId,

        message:
            process.env.NODE_ENV === "production"
                ? "Internal Server Error"
                : error.message

    });

};