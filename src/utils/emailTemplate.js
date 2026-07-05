const reminderEmailTemplate = (businessName, dueDate) => {
    return `
    <h2> GST Due Date Reminder</h2>

    <p>Hello,</p>

    <p>this is a reminder that the GST return for <strong>${businessName}</strong> is due on <strong>${dueDate}</strong>. </p>
    
    <p>Please file your GST return before the due date to avoid penalties</p>
    <br>
    <p>Regards,</p>
    <h3>GST Reminder System</h3>
    `;
};

module.exports = reminderEmailTemplate;