const config = require("../config");
const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const errorHandler = require("../utils/errorHandler");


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
            message: "User Registered successfully"
        });

    } catch(error){
        return errorHandler(res, error);
    }
};

exports.login = async (req, res) =>{
    try{
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({
            where: {email}
        });
        if(!user){
            return res.status(404).json({
                message: "User not found"
            });
        }
        const match = await bcrypt.compare(password, user.password);

        if(!match){
            return res.status(401).json({
                message: "Wrong Password"
            });
        }

        const token = jwt.sign({id: user.id}, config.JWT_SECRET, {expiresIn: "7D"});
        res.json({token});

    } catch (error){
        return errorHandler(res, error);
    }
};