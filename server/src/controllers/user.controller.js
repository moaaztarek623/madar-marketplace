const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model.js");
const asyncWrapper = require("../middlewares/asyncWrapper.middleware.js");
const MESSAGES = require("../constants/messages.constants");
const reqState = require("../constants/reqState.constants");
const validateUpdateApiUtils = require("../utils/validateUpdateApi.utils.js");
const validateUserId = require("../middlewares/validateUserId.middlewares.js");
const cookieOptions = require("../config/cookie.js");
const sendToken = require("../utils/sendToken.utils.js");

const saltRounds = 10;

const register = asyncWrapper(async (req, res, next) => {
    const { firstName, lastName, email, password, avatar, role, phone, isVerified } = req.body;

    const isUserExists = await User.findOne({ email: email });

    if (isUserExists) 
        return res.status(409).json({ status: reqState.ALREADY_EXISTS, msg: MESSAGES.USER.ALREADY_EXISTS });

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await new User({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role,
        phone,
        isVerified,
        address: req.body.address
    });

    await newUser.save();

    await sendToken(newUser, res);

    res.status(201).json({ status: reqState.CREATED, msg: MESSAGES.AUTH.REGISTER_SUCCESS, data: newUser });
});

const login = asyncWrapper (
    async (req, res, next) => {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });
        }

        const matched = await bcrypt.compare(password, user.password);

        if (!matched) {
            return res.status(401).json({ status: reqState.INVALID_DATA, msg: MESSAGES.USER.INVALID_INFO })
        }else {
            await sendToken(user, res);
            res.status(200).json({ status: reqState.SUCCESS, user: { email: user.email, role: user.role } });
        }
    }
);

const logout = asyncWrapper (
    async (req, res, next) => {
        res.clearCookie("token", cookieOptions);

        res.status(200).json({ status: reqState.SUCCESS, msg: MESSAGES.AUTH.LOGOUT_SUCCESS });
    }
);

const getProfile = asyncWrapper (
    async (req, res, next) => {
        const userId = req.params.id;
        
        const profile = await User.findById(userId).select("-email -role -isActive -updatedAt");
        
        if (!profile) {
            return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });
        }
        
        res.status(200).json({ status: reqState.SUCCESS, data: profile });
    }
);

const updateProfile = asyncWrapper(async (req, res, next) => {
    const userId = req.user.id;
    const updates = req.body;
  
    const currentProfile = await User.findById(userId);

    if (!currentProfile) 
        return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });

    const h = validateUpdateApiUtils(currentProfile, updates);
    
    if (!h) 
        return res.status(400).json({ status: reqState.ALREADY_EXISTS, msg: "Try to change the info" });
    
    await User.updateOne({ _id: userId }, { $set: { ...req.body } });

    res.status(201).json({ status: reqState.UPDATED });
});

const changePassword = asyncWrapper( 
    async (req, res, next) => {
        const userId = validateUserId(req, res);

        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) 
            return res.status(400).json({ status: reqState.INVALID_DATA, msg: MESSAGES.AUTH.INVALID_INFO });
        
        if (oldPassword === newPassword) 
            return res.status(400).json({ status: reqState.FAIL, msg: "Same password" });

        const user = await User.findById(userId).select("+password");
        const matched = await bcrypt.compare(oldPassword, user.password);

        if (!user) 
            return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });

        if (!matched) 
            return res.status(401).json({ status: reqState.INVALID_DATA, msg: MESSAGES.AUTH.INVALID_INFO });

        const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
        await User.updateOne({ _id: userId }, { $set: { password: hashedPassword } });

        res.status(200).json({ status: reqState.SUCCESS, msg: MESSAGES.USER.PASSWORD_CHANGED });
    }
);

const deleteAccount = asyncWrapper(async (req, res, next) => {
    const userId = req.user.id;

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) 
        return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });

    res.status(200).json({ status: reqState.SUCCESS, msg: MESSAGES.USER.ACCOUNT_DELETED });
});

const uploadAvatar = asyncWrapper(async (req, res, next) => {
    const userId = req.params.id;
    const file = req.file;
});

const getAllUsers = asyncWrapper(async (req, res, next) => {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });

    res.status(200).json({ status: reqState.SUCCESS, data: users });
});

const banUser = asyncWrapper(async (req, res, next) => {
    const userId = validateUserId(req, res);

    const user = await User.findById(userId);

    if (!user) 
        return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });
    
    user.isActive = false;
    await user.save();

    res.status(200).json({ status: reqState.SUCCESS, msg: MESSAGES.USER.BANNED, data: user });
});

const unbanUser = asyncWrapper(async (req, res, next) => {
    const userId = validateUserId(req, res);

    const user = await User.findById(userId);

    if (!user) 
        return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });

    user.isActive = true;
    await user.save();

    res.status(200).json({ status: reqState.SUCCESS, msg: MESSAGES.USER.UNBANNED, data: user });
});

const getUserById = asyncWrapper(async (req, res, next) => {
    const userId = validateUserId(req, res);

    const user = await User.findById(userId).select("+password");

    if (!user) 
        return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });

    res.status(200).json({ status: reqState.SUCCESS, data: {user} });
});

module.exports = {
    register,
    login,
    logout,
    getProfile,
    updateProfile,
    changePassword,
    deleteAccount,
    uploadAvatar,
    getAllUsers,
    banUser,
    unbanUser,
    getUserById
};