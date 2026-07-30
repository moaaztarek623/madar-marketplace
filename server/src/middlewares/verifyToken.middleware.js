const jwt = require("jsonwebtoken");
const reqState = require("../constants/reqState.constants.js");
const MESSAGES = require("../constants/messages.constants.js");

const verifyToken = async (req, res, next) => {    
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({status: reqState.UNAUTHORIZED, msg: MESSAGES.AUTH.TOKEN_REQUIRED});
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err){
            return res.status(401).json({status: reqState.FAIL, msg: "invalid token"});
        }
        req.user = decoded; 
        next();
    });
}

module.exports = verifyToken;