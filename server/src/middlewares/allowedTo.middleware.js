const MESSAGES = require("../constants/messages.constants.js");
const reqState = require("../constants/reqState.constants.js");
const userRoles = require("../utils/userRoles.utils.js");
module.exports = (...roles) => {
    return (req, res, next) => {
        const user = req.user;

        if (!roles.includes(user.role) && user.role !== userRoles.MANAGER) {
            return res.status(403).json({ status: reqState.UNAUTHORIZED, msg: MESSAGES.AUTH.FORBIDDEN });
        }
        next();
    };
};