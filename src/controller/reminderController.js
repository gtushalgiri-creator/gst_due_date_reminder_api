const prisma = require("../config/prisma");
const errorHandler = require("../utils/errorHandler");
const MESSAGES = require("../constants/messages");
const { Parser } = require("json2csv");

exports.createReminder = async(req, res)=> {
    try{
        const{gstNumber, businessName, dueDate, email} = req.body;
        const reminder = await prisma.gstReminder.create({
            data: {gstNumber, businessName, dueDate: new Date(dueDate), email, status: "PENDING", emailSent: false, userId: req.user.id}
        });
        res.status(201).json({
            success: true,
            Message: MESSAGES.REMINDER_CREATED,
            data: reminder
        });
    } catch (error){
        return errorHandler(res, error, req);
    }
};

exports.getReminders = async (req, res) => {
    try {

        const {
            page = 1,
            limit = 10,
            status,
            search,
            sort = "asc"
        } = req.query;

        const skip = (Number(page) - 1) * Number(limit);

        const where = {
            userId: req.user.id
        };

        if (status) {
            where.status = status.toUpperCase();
        }

        if (search) {
            where.OR = [
                {
                    gstNumber: {
                        contains: search,
                        mode: "insensitive"
                    }
                },
                {
                    businessName: {
                        contains: search,
                        mode: "insensitive"
                    }
                }
            ];
        }

        const reminders = await prisma.gstReminder.findMany({

            select:{
                id: true,
                gstNumber: true,
                businessName: true,
                dueDate: true,
                email: true,
                status: true
            },

            where,
            skip,
            take: Number(limit),
            orderBy: {
                dueDate: sort
            }

        });

        const total = await prisma.gstReminder.count({
            where
        });

        return res.json({

            success: true,
            page: Number(page),
            totalPages: Math.ceil(total / Number(limit)),
            total,
            data: reminders

        });

    } catch (error) {

        return errorHandler(res, error, req);

    }
};

exports.exportCSV = async (req, res) => {

    try {

        const reminders = await prisma.gstReminder.findMany({
            where: {
                userId: req.user.id
            }
        });

        const parser = new Parser();

        const csv = parser.parse(reminders);

        res.header("Content-Type", "text/csv");

        res.attachment("gst-reminders.csv");

        return res.send(csv);

    } catch (error) {

        return errorHandler(res, error, req);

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
                message: MESSAGES.REMINDER_NOT_FOUND
            });
        }
        res.status(200).json({
            success: true,
            message: MESSAGES.REMINDER_FATCHED,
            data: reminder
        });

    } catch(error){
        return errorHandler(res, error, req);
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
                message: MESSAGES.REMINDER_NOT_FOUND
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
            message: MESSAGES.REMINDER_UPDATED,
            data: updateReminder
        });
    } catch(error){
        return errorHandler(res, error, req);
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
                message: MESSAGES.REMINDER_NOT_FOUND
            });
        }
        await prisma.gstReminder.delete({
            where: {
                id: reminderId
            }
        });
        res.status(200).json({
            success: true,
            message: MESSAGES.REMINDER_DELETED 
        });
    } catch (error){
        return errorHandler(res, error, req);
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
                message: MESSAGES.REMINDER_NOT_FOUND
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
        return errorHandler(res, error, req);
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
        return errorHandler(res, error, req);
    }
};