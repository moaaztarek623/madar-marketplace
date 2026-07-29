const bcrypt = require("bcrypt");
const User = require("../models/user.model.js");
const asyncWrapper = require("../middlewares/asyncWrapper.middleware.js");
const MESSAGES = require("../constants/messages.constants");
const reqState = require("../constants/reqState.constants");
const validateUpdateApiUtils = require("../utils/validateUpdateApi.utils.js");

const saltRounds = 10;

const register = asyncWrapper(async (req, res, next) => {
    const { firstName, lastName, email, password, avatar, role, phone, isVerified } = req.body;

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
            res.status(200).json({ status: reqState.SUCCESS, user: { email: user.email, role: user.role } });
        }
    }
);

const logout = asyncWrapper(async (req, res, next) => {
    const userId = req.params.id;
});

const getProfile = asyncWrapper(async (req, res, next) => {
    const userId = req.params.id;
    
    const profile = await User.findById(userId).select("-email -role -isActive -updatedAt");
    
    if (!profile) {
        return res.status(404).json({ status: reqState.NOT_FOUND, msg: MESSAGES.USER.NOT_FOUND });
    }
    
    res.status(200).json({ status: reqState.SUCCESS, data: profile });
});

const updateProfile = asyncWrapper(async (req, res, next) => {
    const userId = req.params.id;
    const updates = req.body;
  
    const currentProfile = await User.findById(userId);

    const h = validateUpdateApiUtils(currentProfile, updates);
    
    if (!h) {
        return res.status(400).json({ status: reqState.ALREADY_EXISTS });
    }

    await User.updateOne({ _id: userId }, { $set: { ...req.body } });

    const updatedProfile = await User.findById(userId);

    res.status(201).json({ status: reqState.UPDATED, data: updatedProfile });
});

const changePassword = asyncWrapper(async (req, res, next) => {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;
});

const deleteAccount = asyncWrapper(async (req, res, next) => {
    const userId = req.user.id;
});

const uploadAvatar = asyncWrapper(async (req, res, next) => {
    const userId = req.user.id;
    const file = req.file;
});

const deleteAvatar = asyncWrapper(async (req, res, next) => {
    const userId = req.user.id;
});

const getAllUsers = asyncWrapper(async (req, res, next) => {
});

const banUser = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;
});

const unbanUser = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;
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
    deleteAvatar,
    getAllUsers,
    banUser,
    unbanUser,
};