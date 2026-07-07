const { Resend } = require("resend");
const config = require("../config");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async(to, subject, html) => {
    try{
        const response = await resend.emails.send({
            from: "GST Reminder <onboarding@resend.dev>",
            to,
            subject,
            html
        });
        if(response.error){
            console.error("Email failed:", response.error);
        } else {
            console.log("Email ID:", response.data.id);
        }
    } catch (error){
        console.error("Email error:", error);
    }
};

const sendResetPasswordEmail = async(email, html) =>{
    await resend.emails.send({
        from: "GST Reminder <onboarding@resend.dev>",
        to: email,
        subject: "Reset Your Password",
        html
    });
};
module.exports = {
    sendEmail,
    sendResetPasswordEmail
};