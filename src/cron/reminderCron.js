const cron = require("node-cron");
const prisma = require("../config/prisma");
const sendEmail = require("../services/emailService");
const reminderEmailTemplate = require("../utils/emailTemplate");
const {formDate} = require("../helpers/dateHelper");

cron.schedule("* * * * *", async () =>{
    try{
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const reminders = await prisma.gstReminder.findMany({
            where:{
                dueDate:{
                    gte: today,
                    lt:tomorrow
                },
                emailSent: false
            }
        });
        console.log(`Found ${reminders.length} reminders`);
        for(const reminder of reminders){
            const html = reminderEmailTemplate(reminder.businessName, formDate(reminder.dueDate));

            await sendEmail(reminder.email, "GST Due Date Reminder", html);
            await prisma.gstReminder.update({
                where:{
                    id: reminder.id,
                },
                data:{
                    emailSent: true,
                    status: "SENT"
                }
            });
            console.log(`Reminder ${reminder.id} marked as SENT`);
        }
    } catch (error){
        console.error(error);

    }
});
module.exports = cron;