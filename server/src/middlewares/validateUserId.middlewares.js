const validateUserId = (req, res) => {
    const userId = req.params.id;

    if (!userId) {
        res.status(400).json({ status: reqState.INVALID_DATA, msg: MESSAGES.USER.NOT_FOUND });
        return false;
    }

    return userId;
};

module.exports = validateUserId;