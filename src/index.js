const config = require("./config");
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
require("./cron/reminderCron");

const { swaggerUi, specs } = require("./config/swagger");
const healthRoutes = require("./routes/healthRoutes");
const authRoutes = require("./routes/authRoutes");
const reminderRoutes = require("./routes/reminderRoutes");

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(helmet());
app.use(cors());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/reminders",reminderRoutes);

app.use((req, res)=>{
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
console.log("DATABSE_URL:", process.env.DATABASE_URL);

app.listen(config.PORT, () =>{
    console.log(`Server running on port ${config.PORT}`);
});