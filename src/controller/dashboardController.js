const prisma = require("../config/prisma");
const errorHandler = require("../utils/errorHandler");

exports.getDashboardStats = async (req, res) => {
    try {

        const userId = req.user.id;

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const [
            total,
            pending,
            completed,
            overdue,
            dueToday
        ] = await Promise.all([

            prisma.gstReminder.count({
                where: {
                    userId
                }
            }),

            prisma.gstReminder.count({
                where: {
                    userId,
                    status: "PENDING"
                }
            }),

            prisma.gstReminder.count({
                where: {
                    userId,
                    status: "COMPLETED"
                }
            }),

            prisma.gstReminder.count({
                where: {
                    userId,
                    status: "PENDING",
                    dueDate: {
                        lt: today
                    }
                }
            }),

            prisma.gstReminder.count({
                where: {
                    userId,
                    dueDate: {
                        gte: today,
                        lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
                    }
                }
            })

        ]);

        return res.json({
            success: true,
            data: {
                total,
                pending,
                completed,
                overdue,
                dueToday
            }
        });

    } catch (error) {
        return errorHandler(res, error, req);
    }
};

exports.getMonthlyAnalytics = async (req, res) => {

    try {

        const analytics = await prisma.gstReminder.groupBy({

            by: ["status"],

            _count: {
                status: true
            },

            where: {
                userId: req.user.id
            }

        });

        return res.json({

            success: true,

            data: analytics

        });

    } catch (error) {

        return errorHandler(res, error, req);

    }

};

exports.getUpcomingReminders = async (req, res) => {

    try {

        const reminders = await prisma.gstReminder.findMany({

            select:{
                id: true,
                gstNumber: true,
                businessName: true,
                dueDate: true,
                status: true
            },
            where: {
                userId: req.user.id,
                status: "PENDING",
                dueDate: {
                    gte: new Date()
                }
            },

            orderBy: {
                dueDate: "asc"
            },

            take: 5

        });

        return res.json({

            success: true,

            data: reminders

        });

    } catch (error) {

        return errorHandler(res, error, req);

    }

};