const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const verifyToken = require("../middlewares/verifyToken.middleware");
const allowedTo = require("../middlewares/allowedTo.middleware");
const userRoles = require("../utils/userRoles.utils");

router.route("/")
    .get(verifyToken, allowedTo(), userController.getAllUsers);

router.get("/me", verifyToken, (req, res) => {
    res.json({ user: req.user });
});

router.route("/register")
    .post(userController.register);

router.route('/login')
    .post(userController.login);

router.route('/logout')
    .post(verifyToken, userController.logout);
    
router.route('/update-profile')
    .put(verifyToken, userController.updateProfile);

router.route('/change-password')
    .patch(verifyToken, userController.changePassword);

router.route('/delete-account')
    .delete(verifyToken, userController.deleteAccount);

router.route('/:id/ban')
    .patch(allowedTo(userRoles.ADMIN), userController.banUser);

router.route('/:id/unban')
    .patch(allowedTo(userRoles.ADMIN), userController.unbanUser);

router.route('/:id/get-user-by-id')
    .get(verifyToken, allowedTo(userRoles.ADMIN), userController.getUserById);

router.route('/:id')
    .get(userController.getProfile)

module.exports = router;