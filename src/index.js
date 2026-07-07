const prisma = require("./config/prisma");
const config = require("./config");
const express = require("express");
const path = require("path");
const {apiLimiter} = require("./middleware/rateLimiter");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const responseTime = require("./middleware/responseTime");
require("./cron/reminderCron");
require("./jobs/cleanupJob");

const { swaggerUi, specs } = require("./config/swagger");
const healthRoutes = require("./routes/healthRoutes");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const reminderRoutes = require("./routes/reminderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const requestId = require("./middleware/requestId");

const app = express();

app.use(express.json());
app.use(requestId);
app.use("/uploads", 
    express.static(path.join(__dirname, "../uploads"))
);
app.use(morgan("dev"));
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(responseTime);
app.use(apiLimiter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/health", healthRoutes);

// Existing routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Version 1 routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/reminders", reminderRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);

app.use((req, res)=>{
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
if(config.NODE_ENV === "development"){
    console.log("Environment:", config.NODE_ENV);
}

const server = app.listen(config.PORT, () =>{
    console.log(`Server running on port ${config.PORT}`);
});



const shutdown = async () => {

    server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);