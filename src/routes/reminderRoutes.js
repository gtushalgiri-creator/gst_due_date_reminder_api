const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");
const validate = require("../middleware/validate");

const {createReminder, getReminders, getReminderById, updateReminder, deleteReminder, completeReminder, searchReminders, exportCSV} = require("../controller/reminderController");
const {createReminderSchema, updateReminderSchema} = require("../validators/reminderValidator");

router.post("/", requireAuth, validate(createReminderSchema), createReminder);
router.get("/search", requireAuth, searchReminders);

/**
 * @swagger
 * /api/reminders:
 *   get:
 *     summary: Get all reminders
 *     tags:
 *       - Reminders
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of reminders
 */
router.get("/", requireAuth, getReminders);

/**
 * @swagger
 * /api/reminders/export/csv:
 *   get:
 *     summary: Export reminders as CSV
 *     tags:
 *       - Reminders
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: CSV file downloaded
 */
router.get("/export/csv", requireAuth, exportCSV);
router.get("/:id", requireAuth, getReminderById);
router.put("/:id", requireAuth, validate(updateReminderSchema), updateReminder);
router.delete("/:id", requireAuth, deleteReminder);
router.patch("/:id/complete", requireAuth, completeReminder);

module.exports = router;