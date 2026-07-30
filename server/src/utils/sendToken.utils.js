const jwt = require("jsonwebtoken");
const cookieOptions = require("../config/cookie.js");

const sendToken = (user, res) => {
    const token = jwt.sign(
        { id: user._id, role: user.role },
         process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.cookie("token", token, cookieOptions);
};

module.exports = sendToken;