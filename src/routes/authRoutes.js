const express = require("express");
const {authLimiter} = require("../middleware/rateLimiter");
const router = express.Router();
const { register, login, refresh, changePassword, logout, forgotPassword } = require("../controller/authController");
const validate = require("../middleware/validate");
const requireAuth = require("../middleware/requireAuth");

const {registerSchema, loginSchema, changePasswordSchema,} = require("../validators/authValidators");

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - Authentication
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post("/register",
    authLimiter, 
    validate(registerSchema), 
    register
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login",
    authLimiter,
    validate(loginSchema),
    login
);

router.post("/refresh",
    refresh
);

router.post("/forgot-password",
    forgotPassword
);

router.put("/change-password", 
    requireAuth, 
    validate(changePasswordSchema), 
    changePassword
);

router.post("/logout",
    requireAuth,
    logout
);

module.exports = router;
