const prisma = require("../config/prisma");
const errorHandler = require("../utils/errorHandler");

exports.createReminder = async(req, res)=> {
    try{
        const{gstNumber, businessName, dueDate, email} = req.body;
        const reminder = await prisma.gstReminder.create({
            data: {gstNumber, businessName, dueDate: new Date(dueDate), email, status: "PENDING", emailSent: false, userId: req.user.id}
        });
        res.status(201).json({
            success: true,
            Message: "GST Reminder created successfully",
            data: reminder
        });
    } catch (error){
        return errorHandler(res, error);
    }
};

exports.getReminders = async (req, res) => {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const status = req.query.status;
        const sort = req.query.sort === "desc" ? "desc" : "asc";

        const where = {
            userId: req.user.id
        };

        if (status) {
            where.status = status.toUpperCase();
        }

        const totalReminders = await prisma.gstReminder.count({
            where
        });

        const reminders = await prisma.gstReminder.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                dueDate: sort
            }
        });

        res.status(200).json({
            success: true,
            message: "Reminders fetched successfully",
            data: {
                currentPage: page,
                totalPages: Math.ceil(totalReminders / limit),
                totalReminders,
                reminders
            }
        });

    } catch (error) {

        return errorHandler(res, error);
    }
};

exports.getReminderById = async(req, res) => {
    try{
        const reminderId = parseInt(req.params.id);
        const reminder = await prisma.gstReminder.findFirst({
            where: {
                id: reminderId,
                userId: req.user.id
            }
        });
        if(!reminder){
            return res.status(404).json({
                success: false,
                message: "Reminder not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Reminder fatched successfully",
            data: reminder
        });

    } catch(error){
        return errorHandler(res, error);
    }
};

exports.updateReminder = async (req, res) => {
    try{
        const reminderId = parseInt(req.params.id);
        const {gstNumber, businessName, dueDate, email, status} = req.body;
        const reminder = await prisma.gstReminder.findFirst({
            where: {
                id: reminderId,
                userId: req.user.id
            }
        });
        if(!reminder){
            return res.status(404).json({
                success: false,
                message: "Reminder not found"
            });
        }
        const updateReminder = await prisma.gstReminder.update({
            where: {
                id: reminderId
            },
            data:{
                gstNumber,
                businessName,
                dueDate: new Date(dueDate),
                email,
                status
            }
        });
        res.status(200).json({
            success: true,
            message: "Reminder update successfully",
            data: updateReminder
        });
    } catch(error){
        return errorHandler(res, error);
    }
};

exports.deleteReminder = async(req, res) => {
    try{
        const reminderId = parseInt(req.params.id);
        const reminder = await prisma.gstReminder.findFirst({
            where: {
                id: reminderId,
                userId: req.user.id
            }
        });
        if(!reminder){
            return res.status(404).json({
                success: false,
                message: "Reminder not found"
            });
        }
        await prisma.gstReminder.delete({
            where: {
                id: reminderId
            }
        });
        res.status(200).json({
            success: true,
            message: "Reminder deleted successfully" 
        });
    } catch (error){
        return errorHandler(res, error);
    }
};

exports.completeReminder = async(req, res) => {
    try{
        const reminderId = parseInt(req.params.id);
        const reminder = await prisma.gstReminder.findFirst({
            where:{
                id: reminderId,
                userId: req.user.id
            }
        });
        if(!reminder){
            res.status(404).json({
                success: false,
                message: "Reminder Not Found"
            });
        }

        const updateReminder = await prisma.gstReminder.update({
            where:{
                id:reminderId
            },
            data:{
                status: "COMPLETED"
            }
        });
        return res.status(200).json({
            success: true,
            message: "Reminder marked as completed"
        });
    } catch(error){
        return errorHandler(res, error);
    }
};

exports.searchReminders = async (req, res) =>{
    try{
        const { keyword } = req.query;
        if(!keyword){
            return res.status(400).json({
                success: false,
                message: "Search keyword is required"
            });
        }
        const reminders = await prisma.gstReminder.findMany({
            where: {
                userId: req.user.id,

                OR: [

                    {
                        businessName: {
                            contains: keyword,
                            mode: "insensitive"
                        }
                    },

                    {
                        gstNumber: {
                            contains: keyword,
                            mode: "insensitive"
                        }
                    }
                ]
            }
        });
        return res.status(200).json({
            success: true,
            count: reminders.length,
            reminders
        });
    } catch(error){
        return errorHandler(res, error);
    }
};