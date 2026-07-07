const cron = require("node-cron");
const prisma = require("../config/prisma");

cron.schedule("0 * * * *", async () => {
    try {

        const refreshDeleted = await prisma.refreshToken.deleteMany({
            where: {
                expiresAt: {
                    lt: new Date()
                }
            }
        });

        const resetUpdated = await prisma.user.updateMany({
            where:{
                resetPasswordExpiresAt: {
                    lt: new Date()
                }
            },
            data:{
                resetPasswordToken: null,
                resetPasswordExpiresAt: null
            }
        });

        console.log(
            `Cleanup completed. Refresh Tokens: ${refreshDeleted.count}, Reset Tokens: ${resetUpdated.count}`
        );

    } catch (error) {
        console.error("Cleanup Job Error:", error);
    }
});