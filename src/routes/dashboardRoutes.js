const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");

const {

    getDashboardStats,
    getMonthlyAnalytics,
    getUpcomingReminders

} = require("../controller/dashboardController");


/**
 * @swagger
 * /api/dashboard/stats:
 *   get:
 *     summary: Get dashboard statistics
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics
 */
router.get(
    "/stats",
    requireAuth,
    getDashboardStats
);

/**
 * @swagger
 * /api/dashboard/analytics:
 *   get:
 *     summary: Get reminder analytics
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Analytics fetched successfully
 */
router.get(
    "/analytics",
    requireAuth,
    getMonthlyAnalytics
);


/**
 * @swagger
 * /api/dashboard/upcoming:
 *   get:
 *     summary: Get upcoming reminders
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Upcoming reminders
 */
router.get(
    "/upcoming",
    requireAuth,
    getUpcomingReminders
);

module.exports = router;