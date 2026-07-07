const config = require("../config");
const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const errorHandler = require("../utils/errorHandler");
const MESSAGES = require("../constants/messages");
const {
    generateAccessToken,
    generateRefreshToken,
    hashRefreshToken,
    generateResetToken,
    hashResetToken,
    REFRESH_TOKEN_EXPIRES_IN
} = require("../services/tokenService");

const {
    sendResetPasswordEmail
} = require("../services/emailService");

const resetPasswordTemplate =
require("../helpers/resetPasswordTemplate");


exports.register = async (req, res) =>{
    try{
        const {name, email, password} = req.body;
        const existingUSer = await prisma.user.findUnique({
            where : { email }
        });
        
        if(existingUSer){
            return res.status(400).json({
                message: "Email already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data:{name, email, password: hashedPassword}
        });

        res.status(201).json({
            success: true,
            message: MESSAGES.REGISTER_SUCCESS
        });

    } catch(error){
        return errorHandler(res, error, req);
    }
};

exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: MESSAGES.USER_NOT_FOUND
            });
        }

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {
            return res.status(401).json({
                success: false,
                message: MESSAGES.INVALID_PASSWORD
            });
        }

        const accessToken =
            generateAccessToken(user);

        const refreshToken =
            generateRefreshToken();

        const tokenHash =
            hashRefreshToken(refreshToken);

        await prisma.refreshToken.create({
            data: {
                tokenHash,
                userId: user.id,
                expiresAt: new Date(
                    Date.now() +
                    REFRESH_TOKEN_EXPIRES_IN
                )
            }
        });

        return res.status(200).json({
            success: true,
            message: MESSAGES.LOGIN_SUCCESS,
            accessToken,
            refreshToken
        });

    } catch (error) {

        return errorHandler(
            res,
            error,
            req
        );

    }
};

exports.changePassword = async(req, res) => {
    try{

        const { currentPassword, newPassword } = req.body;
        const user = await prisma.user.findUnique({
            where: {
                id: req.user.id
            }
        });

        if(!user){
            return res.status(404).json({
                success: false,
                message: MESSAGES.USER_NOT_FOUND
            });
        }

        const match = await bcrypt.compare(currentPassword, user.password);

        if(!match){
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await prisma.user.update({
            where: {
                id: user.id
            },
            data:{
                password: hashedPassword
            }
        });

        return res.json({
            success: true,
            message: "Password changed successfully"
        });
    } catch(error) {
        return errorHandler(res, error, req);
    }
};

exports.logout = async (req, res) => {

    try {

        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                success: false,
                message: "Refresh token is required"
            });
        }

        const tokenHash = hashRefreshToken(refreshToken);

        await prisma.refreshToken.deleteMany({
            where: {
                tokenHash
            }
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        return errorHandler(
            res,
            error,
            req
        );
    }
};

exports.forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const resetToken =
            generateResetToken();

        const hashedToken =
            hashResetToken(resetToken);

        const expiresAt = new Date(
            Date.now() + 15 * 60 * 1000
        );

        await prisma.user.update({
            where: {
                id: user.id
            },
            data: {
                resetPasswordToken: hashedToken,
                resetPasswordExpiresAt: expiresAt
            }
        });

        const resetLink =
`http://localhost:5000/api/auth/reset-password?token=${resetToken}`;

        await sendResetPasswordEmail(
            user.email,
            resetPasswordTemplate(
                user.name,
                resetLink
            )
        );

        return res.status(200).json({
            success: true,
            message:
                "Password reset email sent successfully"
        });

    } catch (error) {

        return errorHandler(
            res,
            error,
            req
        );

    }

};

exports.refresh = async (req, res) => {

    try {

        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                success: false,
                message: "Refresh token is required"
            });
        }

        const tokenHash = hashRefreshToken(refreshToken);

        const storedToken = await prisma.refreshToken.findUnique({
            where: {
                tokenHash
            },
            include: {
                user: true
            }
        });

        if (!storedToken) {
            return res.status(401).json({
                success: false,
                message: "Invalid refresh token"
            });
        }

        if (storedToken.expiresAt < new Date()) {

            await prisma.refreshToken.delete({
                where: {
                    id: storedToken.id
                }
            });

            return res.status(401).json({
                success: false,
                message: "Refresh token expired"
            });
        }

        // Generate NEW tokens
        const newAccessToken =
            generateAccessToken(storedToken.user);

        const newRefreshToken =
            generateRefreshToken();

        const newTokenHash =
            hashRefreshToken(newRefreshToken);

        // Rotation: remove old refresh token
        await prisma.refreshToken.delete({
            where: {
                id: storedToken.id
            }
        });

        // Store new hashed refresh token
        await prisma.refreshToken.create({
            data: {
                tokenHash: newTokenHash,
                userId: storedToken.user.id,
                expiresAt: new Date(
                    Date.now() + REFRESH_TOKEN_EXPIRES_IN
                )
            }
        });

        return res.status(200).json({
            success: true,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        });

    } catch (error) {

        return errorHandler(
            res,
            error,
            req
        );

    }

};