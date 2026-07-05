const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");

const {createReminder, getReminders, getReminderById, updateReminder, deleteReminder, completeReminder, searchReminders} = require("../controller/reminderController");
const validateReminder = require("../middleware/validateReminder");

router.post("/", requireAuth, validateReminder, createReminder);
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
router.get("/:id", requireAuth, getReminderById);
router.put("/:id", requireAuth, validateReminder, updateReminder);
router.delete("/:id", requireAuth, deleteReminder);
router.patch("/:id/complete", requireAuth, completeReminder);

module.exports = router;