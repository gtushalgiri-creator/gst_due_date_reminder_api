const prisma = require("../config/prisma");
const errorHandler = require("../utils/errorHandler");
const fs = require("fs");
const path = require("path");

exports.getProfile = async (req, res) => {

    try {

        const user = await prisma.user.findUnique({

            where: {
                id: req.user.id
            },

            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                bio: true,
                avatar: true,
                createdAt: true
            }

        });

        return res.json({
            success: true,
            data: user
        });

    } catch (error) {

        return errorHandler(
            res,
            error,
            req
        );

    }

};

exports.updateProfile = async (req, res) => {

    try {

        const { name, phone, bio } = req.body || {};
        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (phone !== undefined) updateData.phone = phone;
        if (bio !== undefined) updateData.bio = bio;

        if(!name && !phone && !bio){
            return res.status(400).json({
                success: false,
                message: "At least one field is required."
            });
        }

        const updatedUser =
            await prisma.user.update({

                where: {
                    id: req.user.id
                },
                data: updateData

            });

        return res.json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {

        return errorHandler(
            res,
            error,
            req
        );

    }

};

exports.uploadAvatar = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({

                success: false,
                message: "Please upload an image"

            });

        }

        const avatarPath =
            `/uploads/${req.file.filename}`;

        if (user.avatar){
            const oldPath = path.join(__dirname, "../../", user.avatar);

            if(fs.existsSync(oldPath)){
                fs.unlinkSync(oldPath);
            }
        }

        await prisma.user.update({

            where: {
                id: req.user.id
            },
            data: {
                avatar: avatarPath
            }

        });

        return res.json({

            success: true,
            message: "Avatar uploaded successfully",
            avatar: avatarPath

        });

    } catch (error) {

        return errorHandler(
            res,
            error,
            req
        );

    }

};