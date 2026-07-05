module.exports = (req, res, next) =>{
    const {
        gstNumber,
        businessName,
        dueDate,
        email
    } = req.body;

    if(!gstNumber || !businessName || !dueDate || !email){
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    if(new Date(dueDate) < new Date()){
        return res.status(400).json({
            success: false,
            message: "Due Date cannot be in the past"
        });
    }
    next();
};