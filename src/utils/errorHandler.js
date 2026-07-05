const errorHandler = (res, error) =>{
    console.error(error);
    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};
module.exports = errorHandler;