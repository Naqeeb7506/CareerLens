const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")

const isProduction = process.env.NODE_ENV === "production"
const authCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000
}
const clearAuthCookieOptions = {
    httpOnly: authCookieOptions.httpOnly,
    secure: authCookieOptions.secure,
    sameSite: authCookieOptions.sameSite
}

async function registerUser(req, res) {
    const {username, email, password} = req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{username}, {email}]
    })

    if(isUserAlreadyExists){
        if(isUserAlreadyExists.username === username){
            return res.status(400).json({
            message: "Account already with the username"
            })
        }
        else if(isUserAlreadyExists.email === email){
            return res.status(400).json({
            message: "Account already with the email"
            })
        }
    }

    const hash = await bcrypt.hash(password, 10)

    const newUser = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign({id: newUser._id, username: newUser.username}, process.env.JWT_SECRET_KEY, {expiresIn: "1d"})

    res.cookie("token", token, authCookieOptions)

    res.status(201).json({
        message: "User registered successfully",
        newUser:{
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
    })
}

async function loginUser(req, res) {
    const {email, password} = req.body

    const user = await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({id: user._id, username: user.username}, process.env.JWT_SECRET_KEY, {expiresIn: "1d"})

    res.cookie("token", token, authCookieOptions)

    res.status(200).json({
        message: "User loggedIn successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

async function logoutUser(req, res) {
    const token = req.cookies.token

    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token", clearAuthCookieOptions)

    res.status(200).json({
        message: "User logged out successfully"
    })
}

async function getMeController(req, res) {
    const user =  await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully ",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {registerUser, loginUser, logoutUser,getMeController }
