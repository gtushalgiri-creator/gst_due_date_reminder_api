const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");
const upload = require("../middleware/upload");
const validate = require("../middleware/validate");
const {
    getProfile,
    updateProfile,
    uploadAvatar
} = require("../controller/profileController");
const { updateProfileSchema } = require("../validators/profileValidators");


/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Get logged-in user's profile
 *     tags:
 *       - Profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 */
router.get(
    "/",
    requireAuth,
    getProfile
);

/**
 * @swagger
 * /api/profile:
 *   put:
 *     summary: Update user profile
 *     tags:
 *       - Profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */
router.put(
    "/",
    requireAuth,
    validate(updateProfileSchema),
    updateProfile
);

/**
 * @swagger
 * /api/profile/avatar:
 *   patch:
 *     summary: Upload profile avatar
 *     tags:
 *       - Profile
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Avatar uploaded successfully
 */
router.patch(
    "/avatar",
    requireAuth,
    upload.single("avatar"),
    uploadAvatar
);

module.exports = router;